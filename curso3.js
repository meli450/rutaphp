/* Retos de HTML generado: se corrigen analizando la estructura de la salida.
   Variantes inventadas de Ajedrez, Tabla de multiplicar, Provincias y rayos y Paleta de colores (Aules). */
(() => {
const P = String.raw;
const mod = id => window.CURSO.modulos.find(m => m.id === id);

/* utilidades para las comprobaciones */
const filas = d => [...d.querySelectorAll('tr')];
const celdas = tr => [...tr.children].filter(c => /^(TD|TH)$/.test(c.tagName));
const fondo = el => {
  const st = (el.getAttribute('style') || '').toLowerCase().replace(/\s/g, '');
  return [(st.match(/background(-color)?:[^;]+/) || [''])[0], (el.getAttribute('bgcolor') || '').toLowerCase(), el.className.trim()].join('|');
};
const tablero = d => filas(d).map(tr => celdas(tr));
const texto = el => el.textContent.replace(/\s+/g, ' ').trim();

mod('m2').retos.push(
  { id: 'm2r5', t: 'Tablero de damas', dif: 2, nuevo: true, modo: 'html', origen: 'Ajedrez (Aules)',
    enun: 'Genera con bucles una tabla de 8 × 8 casillas de 40 px de ancho y de alto, con dos colores alternos (indica el color en línea con <code>style</code>, con <code>bgcolor</code> o con una clase) y la casilla de arriba a la izquierda clara. Coloca las fichas en las casillas oscuras: <code>●</code> en las tres primeras filas y <code>○</code> en las tres últimas. El resto de casillas, vacías.',
    starter: P`<?php
// Pinta aquí el tablero con dos bucles for anidados
`,
    checks: [
      { msg: 'Hay exactamente una tabla', fn: d => d.querySelectorAll('table').length === 1 },
      { msg: '8 filas de 8 casillas', fn: d => { const t = tablero(d); return t.length === 8 && t.every(f => f.length === 8); } },
      { msg: 'Las casillas miden 40 px', fn: (d, out) => /(width|height)\s*[:=]\s*["']?40(px)?/i.test(out) },
      { msg: 'Los colores se alternan como en un tablero', fn: d => { const t = tablero(d); const a = fondo(t[0][0]), b = fondo(t[0][1]); return a !== b && t.every((f, i) => f.every((c, j) => fondo(c) === ((i + j) % 2 ? b : a))); } },
      { msg: 'Fichas ● en las casillas oscuras de las filas 1 a 3', fn: d => { const t = tablero(d); return [0, 1, 2].every(i => t[i].every((c, j) => texto(c) === ((i + j) % 2 ? '●' : ''))); } },
      { msg: 'Fichas ○ en las casillas oscuras de las filas 6 a 8', fn: d => { const t = tablero(d); return [5, 6, 7].every(i => t[i].every((c, j) => texto(c) === ((i + j) % 2 ? '○' : ''))); } },
      { msg: 'Las filas 4 y 5 están vacías', fn: d => { const t = tablero(d); return [3, 4].every(i => t[i].every(c => texto(c) === '')); } }
    ],
    pista: 'La casilla de la fila <code>$i</code> y columna <code>$j</code> es oscura si <code>($i + $j) % 2 === 1</code>. Decide primero el color y después si lleva ficha según la fila.',
    sol: P`<?php
echo '<table style="border-collapse: collapse">';
for ($i = 0; $i < 8; $i++) {
    echo "<tr>";
    for ($j = 0; $j < 8; $j++) {
        $oscura = ($i + $j) % 2 === 1;
        $color = $oscura ? "#7a4b2a" : "#f0d9b5";
        $ficha = "";
        if ($oscura && $i < 3) $ficha = "●";
        if ($oscura && $i > 4) $ficha = "○";
        echo "<td style=\"width: 40px; height: 40px; background: $color; text-align: center; color: #fff\">$ficha</td>";
    }
    echo "</tr>";
}
echo "</table>";
` },
  { id: 'm2r6', t: 'Tabla de sumar', dif: 1, nuevo: true, modo: 'html', origen: 'Tabla de multiplicar (Aules)',
    enun: 'Genera la tabla de sumar del 1 al 10: la primera fila son encabezados <code>&lt;th&gt;</code> con <code>+</code> y los números del 1 al 10; cada fila empieza con un <code>&lt;th&gt;</code> con su número y sigue con 10 celdas <code>&lt;td&gt;</code> con la suma de fila y columna.',
    starter: P`<?php
// Tabla de sumar del 1 al 10
`,
    checks: [
      { msg: '11 filas', fn: d => filas(d).length === 11 },
      { msg: 'Primera fila: +, 1, 2, ..., 10 como encabezados', fn: d => { const c = celdas(filas(d)[0]); return c.length === 11 && c.every(x => x.tagName === 'TH') && c.map(texto).join(',') === '+,1,2,3,4,5,6,7,8,9,10'; } },
      { msg: 'Cada fila empieza con su número como encabezado', fn: d => filas(d).slice(1).every((tr, i) => { const c = celdas(tr)[0]; return c && c.tagName === 'TH' && texto(c) === String(i + 1); }) },
      { msg: '100 celdas td con las sumas correctas', fn: d => d.querySelectorAll('td').length === 100 && filas(d).slice(1).every((tr, i) => celdas(tr).slice(1).every((c, j) => c.tagName === 'TD' && texto(c) === String(i + 1 + j + 1))) }
    ],
    pista: 'Primero un bucle que pinte la fila de encabezados. Después dos bucles anidados: el de fuera abre <code>&lt;tr&gt;&lt;th&gt;$i&lt;/th&gt;</code> y el de dentro pinta <code>$i + $j</code>.',
    sol: P`<?php
echo "<table border='1'><tr><th>+</th>";
for ($j = 1; $j <= 10; $j++) {
    echo "<th>$j</th>";
}
echo "</tr>";
for ($i = 1; $i <= 10; $i++) {
    echo "<tr><th>$i</th>";
    for ($j = 1; $j <= 10; $j++) {
        echo "<td>" . ($i + $j) . "</td>";
    }
    echo "</tr>";
}
echo "</table>";
` }
);

const TEMPS = P`$temperaturas = ["Valencia" => 24, "Burgos" => 4, "Sevilla" => 36, "Bilbao" => 15, "Teruel" => -2];`;
const ORDEN = ['Sevilla', 'Valencia', 'Bilbao', 'Burgos', 'Teruel'];
const CLASE = { Sevilla: 'calor', Valencia: 'templado', Bilbao: 'templado', Burgos: 'frio', Teruel: 'frio' };
const filaDe = (d, ciudad) => filas(d).find(tr => { const c = celdas(tr)[0]; return c && texto(c) === ciudad; });
const claseDe = tr => (tr.className + ' ' + celdas(tr).map(c => c.className).join(' ')).split(/\s+/);

mod('m3').retos.push(
  { id: 'm3r8', t: 'Semáforo de temperaturas', dif: 2, nuevo: true, modo: 'html', origen: 'Provincias y rayos (Aules)',
    enun: 'Muestra las ciudades en una tabla de dos columnas (ciudad y temperatura), ordenadas de más calor a más frío. Cada fila lleva la clase <code>calor</code> (más de 30), <code>frio</code> (menos de 10) o <code>templado</code>, en el <code>&lt;tr&gt;</code> o en sus celdas, y añade un <code>&lt;style&gt;</code> que dé color a cada clase. La última fila es <code>Media</code> con la media con un decimal.',
    starter: P`<?php
` + TEMPS + P`

// Ordena, clasifica y pinta la tabla
`,
    checks: [
      { msg: 'Están las 5 ciudades', fn: d => ORDEN.every(c => filaDe(d, c)) },
      { msg: 'Ordenadas de más calor a más frío', fn: d => { const nombres = filas(d).map(tr => celdas(tr)[0] && texto(celdas(tr)[0])).filter(n => ORDEN.includes(n)); return nombres.join() === ORDEN.join(); } },
      { msg: 'La temperatura aparece en la segunda columna', fn: d => ORDEN.every(c => { const tr = filaDe(d, c); return tr && /-?\d+/.test(texto(celdas(tr)[1] || tr)); }) && texto(celdas(filaDe(d, 'Teruel'))[1]).includes('-2') },
      { msg: 'Cada fila tiene su clase: calor, templado o frio', fn: d => ORDEN.every(c => claseDe(filaDe(d, c)).includes(CLASE[c])) },
      { msg: 'Hay un <style> que colorea las clases', fn: d => { const css = [...d.querySelectorAll('style')].map(s => s.textContent).join(' '); return /\.calor/.test(css) && /\.frio/.test(css) && /\.templado/.test(css); } },
      { msg: 'Última fila: Media 15.4', fn: d => { const f = filas(d); const u = f[f.length - 1]; return u && texto(celdas(u)[0]) === 'Media' && /15[.,]4\b/.test(texto(u)); } }
    ],
    pista: '<code>arsort($temperaturas)</code> ordena de mayor a menor conservando las ciudades. La clase sale de un <code>match (true)</code>, y la media de <code>array_sum / count</code> con <code>round(..., 1)</code>.',
    sol: P`<?php
` + TEMPS + P`

arsort($temperaturas);
echo "<style>.calor { background: #ffd2cc } .templado { background: #d9f2df } .frio { background: #d2e3ff }</style>";
echo "<table><tr><th>Ciudad</th><th>Temperatura</th></tr>";
foreach ($temperaturas as $ciudad => $grados) {
    $clase = match (true) {
        $grados > 30 => "calor",
        $grados < 10 => "frio",
        default => "templado",
    };
    echo "<tr class=\"$clase\"><td>$ciudad</td><td>$grados ºC</td></tr>";
}
$media = round(array_sum($temperaturas) / count($temperaturas), 1);
echo "<tr><td>Media</td><td>$media ºC</td></tr></table>";
` },
  { id: 'm3r9', t: 'Muestrario de colores', dif: 2, nuevo: true, modo: 'html', origen: 'Paleta de colores (Aules)',
    enun: 'Genera las 16 combinaciones de rojo y azul con los valores 0, 85, 170 y 255 (verde siempre a 0), con el rojo en el bucle de fuera. Cada una es un <code>&lt;div class="muestra"&gt;</code> con ese color de fondo en su <code>style</code> y, como texto, su código en minúsculas: <code>#000000</code>, <code>#000055</code>... hasta <code>#ff00ff</code>.',
    starter: P`<?php
$valores = [0, 85, 170, 255];

// Dos foreach anidados, dechex() y str_pad()
`,
    checks: [
      { msg: '16 elementos con la clase muestra', fn: d => d.querySelectorAll('.muestra').length === 16 },
      { msg: 'Los códigos van de #000000 a #ff00ff en orden', fn: d => { const v = ['00', '55', 'aa', 'ff']; const esp = v.flatMap(r => v.map(b => '#' + r + '00' + b)); return [...d.querySelectorAll('.muestra')].map(texto).join() === esp.join(); } },
      { msg: 'Cada muestra tiene su propio color de fondo', fn: d => [...d.querySelectorAll('.muestra')].every(el => (el.getAttribute('style') || '').toLowerCase().includes(texto(el))) }
    ],
    pista: '<code>str_pad(dechex($r), 2, "0", STR_PAD_LEFT)</code> da <code>"00"</code>, <code>"55"</code>, <code>"aa"</code> o <code>"ff"</code>. Pon los div en <code>display: inline-block</code> para verlos en fila.',
    sol: P`<?php
$valores = [0, 85, 170, 255];

foreach ($valores as $r) {
    foreach ($valores as $b) {
        $hex = "#" . str_pad(dechex($r), 2, "0", STR_PAD_LEFT) . "00" . str_pad(dechex($b), 2, "0", STR_PAD_LEFT);
        $tinta = ($r + $b > 255) ? "#000" : "#fff";
        echo "<div class=\"muestra\" style=\"background: $hex; color: $tinta; display: inline-block; width: 90px; padding: 20px 0; text-align: center\">$hex</div>";
    }
    echo "<br>";
}
` }
);
})();
