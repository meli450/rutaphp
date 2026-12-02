/* Motor: ejecuta PHP 8.4 (php-wasm) en un Worker y corrige retos */
window.Motor = (() => {
  const WASM = 'php/6733ae879e026f8b36961884052b87de4def4e15.wasm';
  const TOTAL = 12868946;
  let ready = null, bin = null, cola = Promise.resolve();
  const oyentes = new Set();
  let estado = { fase: 'parado' };
  const avisar = s => { estado = s; oyentes.forEach(f => { try { f(s); } catch (e) {} }); };

  async function descargar() {
    if (bin) return bin;
    const res = await fetch(WASM);
    if (!res.ok) throw new Error('No se pudo descargar el motor (' + res.status + ')');
    const total = +res.headers.get('Content-Length') || TOTAL;
    if (!res.body || !res.body.getReader) { bin = new Uint8Array(await res.arrayBuffer()); return bin; }
    const reader = res.body.getReader(); const trozos = []; let got = 0;
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      trozos.push(value); got += value.length;
      avisar({ fase: 'descarga', got, total });
    }
    const u = new Uint8Array(got); let o = 0;
    for (const t of trozos) { u.set(t, o); o += t.length; }
    bin = u; return bin;
  }

  let php = null, buf = '';
  function arrancar() {
    ready = (async () => {
      avisar({ fase: 'descarga', got: 0, total: TOTAL });
      const b = await descargar();
      avisar({ fase: 'arranque' });
      const { PhpWeb } = await import('./php/PhpWeb.mjs');
      php = new PhpWeb({ persist: false, wasmBinary: b });
      php.addEventListener('output', e => { buf += e.detail.join(''); });
      php.addEventListener('error', e => { buf += e.detail.join(''); });
      await php.binary;
      avisar({ fase: 'listo' });
    })();
    ready.catch(e => { avisar({ fase: 'error', msg: String(e.message || e) }); ready = null; php = null; });
    return ready;
  }

  const cargar = () => ready || arrancar();

  /* Emulación de las funciones mb_ básicas (este PHP no trae mbstring) */
  const POLY = String.raw`if (!function_exists('mb_strtolower')) { function mb_str_split($s, $l = 1, $e = null) { $c = preg_split('//u', $s, -1, PREG_SPLIT_NO_EMPTY); return $l > 1 ? array_map('implode', array_chunk($c, $l)) : $c; } function mb_strlen($s, $e = null) { return count(mb_str_split($s)); } function mb_substr($s, $i, $n = null, $e = null) { return implode('', array_slice(mb_str_split($s), $i, $n)); } function mb_strtolower($s, $e = null) { return strtolower(strtr($s, ['Á'=>'á','É'=>'é','Í'=>'í','Ó'=>'ó','Ú'=>'ú','Ü'=>'ü','Ñ'=>'ñ','Ç'=>'ç','À'=>'à','È'=>'è','Ò'=>'ò','Ï'=>'ï'])); } function mb_strtoupper($s, $e = null) { return strtoupper(strtr($s, ['á'=>'Á','é'=>'É','í'=>'Í','ó'=>'Ó','ú'=>'Ú','ü'=>'Ü','ñ'=>'Ñ','ç'=>'Ç','à'=>'À','è'=>'È','ò'=>'Ò','ï'=>'Ï'])); } } `;

  /* Guardia: corta bucles infinitos a los 4 s mediante ticks de PHP */
  function proteger(code) {
    const strict = /^\s*<\?php\s+declare\s*\(\s*strict_types\s*=\s*1\s*\)\s*;/i;
    let cab = '<?php ';
    if (strict.test(code)) { cab += 'declare(strict_types=1); '; code = code.replace(strict, '<?php '); }
    cab += POLY;
    cab += 'declare(ticks=1); $__t0 = hrtime(true); register_tick_function(function () use ($__t0) { if (hrtime(true) - $__t0 > 4e9) { throw new \Error("Tiempo agotado: ¿hay un bucle infinito?"); } }); ?>';
    return cab + code;
  }

  function ejecutar(code) {
    const job = cola.then(async () => {
      await cargar();
      buf = '';
      let rc = 0;
      try { await php.refresh(); rc = await php.run(proteger(code)); }
      catch (e) { buf += '\n' + String(e && e.message || e); rc = -1; }
      /* cerrar la petición aquí: así los __destruct del final del script salen en esta salida */
      try { await php.refresh(); php.flush(); }
      catch (e) { buf += '\n' + String(e && e.message || e); rc = -1; }
      await new Promise(r => setTimeout(r, 0));
      return { out: buf, rc };
    });
    cola = job.catch(() => {});
    return job;
  }

  const limpiar = s => String(s).replace(/php-wasm run script/g, 'tu código').replace(/#\d+ \[internal function\]: \{closure\}\(\)\n?/g, '');
  const norm = s => String(s).replace(/\r/g, '').split('\n').map(l => l.trimEnd()).join('\n').trim();
  const plano = s => String(s).replace(/\s+/g, ' ').trim();

  function enModoPhp(code) {
    const a = code.lastIndexOf('<?php'), b = code.lastIndexOf('?>');
    return a > b;
  }

  function guion(user, tests) {
    let s = user.replace(/\s+$/, '');
    s += enModoPhp(s) ? '\n;\n' : '\n<?php\n';
    tests.forEach((t, i) => {
      s += 'echo "\\n@@T' + i + '@@\\n"; try { ' + t.c + ' } catch (\\Throwable $e) { echo get_class($e) . ": " . $e->getMessage(); }\n';
    });
    s += 'echo "\\n@@FIN@@\\n";';
    return s;
  }

  async function comprobar(user, tests) {
    const r = await ejecutar(guion(user, tests));
    if (r.timeout) return { timeout: true, previo: '', res: tests.map(() => ({ ok: false, got: '' })), todo: false };
    const out = limpiar(r.out);
    const marcas = [...out.matchAll(/\n?@@T(\d+)@@\n/g)];
    const previo = norm(marcas.length ? out.slice(0, marcas[0].index) : out.replace(/\n?@@FIN@@\n?/, ''));
    const res = tests.map((t, i) => {
      const m = marcas.find(x => +x[1] === i);
      if (!m) return { ok: false, got: '', noEjecutado: true };
      const ini = m.index + m[0].length;
      const sig = marcas.find(x => +x[1] === i + 1);
      let fin = sig ? sig.index : out.indexOf('@@FIN@@', ini);
      let parado = false;
      if (fin < 0) { fin = out.length; parado = true; }
      const got = norm(out.slice(ini, fin).replace(/\n?@@FIN@@\n?/, ''));
      return { ok: !parado && got === norm(t.e), got, parado };
    });
    const ultimoFatal = /Fatal error|Parse error/.test(out) ? (out.match(/(PHP )?(Fatal|Parse) error:[^\n]*/) || [''])[0] : '';
    return { previo, res, todo: res.every(x => x.ok), fatal: ultimoFatal };
  }

  function patrones(code, checks) {
    const sinComentarios = code.replace(/\/\*[\s\S]*?\*\//g, '').replace(/(^|[^:])\/\/[^\n]*/g, '$1').replace(/#[^\n\[]*/g, '');
    const res = checks.map(k => {
      const hit = new RegExp(k.re, k.f || 'i').test(sinComentarios);
      return { ok: k.no ? !hit : hit };
    });
    return { res, todo: res.every(x => x.ok) };
  }

  /* Corrige un reto sea del tipo que sea: casos PHP, revisión de patrones o HTML generado */
  async function evaluar(r, code) {
    const extras = (r.requerido || []).map(k => ({ ok: new RegExp(k.re, 'i').test(code) }))
      .concat((r.prohibido || []).map(k => ({ ok: !new RegExp(k.re, 'i').test(code) })));
    if (r.modo === 'patron') { const p = patrones(code, r.checks); return { ...p, tipo: 'patron' }; }
    if (r.modo === 'html') {
      const escs = r.escenarios || [{ pre: '', checks: r.checks }];
      let res = [], salida = null;
      for (const e of escs) {
        const full = e.pre ? '<?php ' + e.pre + ' ?>' + code : code;
        const x = await ejecutar(full);
        const out = limpiar(x.out);
        const doc = new DOMParser().parseFromString(out, 'text/html');
        res = res.concat(e.checks.map(k => { try { return { ok: !!k.fn(doc, out, code) }; } catch (err) { return { ok: false }; } }));
        if (salida === null) salida = out;
      }
      res = res.concat(extras);
      return { res, todo: res.every(y => y.ok), salida: salida || '', tipo: 'html' };
    }
    const c = await comprobar(code, r.tests);
    c.res = c.res.concat(extras);
    c.todo = c.res.every(y => y.ok);
    return { ...c, tipo: 'php' };
  }

  return {
    evaluar,
    cargar, ejecutar, comprobar, patrones, limpiar, norm, plano,
    estado: () => estado,
    escuchar: f => { oyentes.add(f); f(estado); }
  };
})();
