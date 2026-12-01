/* Ampliación: variantes inventadas a partir de los ejercicios del curso de DWES en Aules
   (sintaxis, cadenas, formularios, funciones, POO I y POO II). Ninguno es copia del original. */
(() => {
const P = String.raw;
const mod = id => window.CURSO.modulos.find(m => m.id === id);
const add = (id, extra) => {
  const m = mod(id);
  for (const k of ['teoria', 'quiz', 'retos', 'proyectos']) if (extra[k]) m[k].push(...extra[k]);
  if (extra.horas) m.horas = extra.horas;
};

const LLUVIA = P`$d = [
    ["comunidad" => "Aragón", "provincias" => ["Huesca" => 410, "Teruel" => 230, "Zaragoza" => 310]],
    ["comunidad" => "Galicia", "provincias" => ["A Coruña" => 1010, "Lugo" => 1150, "Ourense" => 820, "Pontevedra" => 1600]],
    ["comunidad" => "Murcia", "provincias" => ["Murcia" => 300]],
];`;

/* ── M2 y M3: sintaxis y arrays ── */
add('m2', {
  retos: [
    { id: 'm2r4', t: 'Escala de grises en hexadecimal', dif: 2, nuevo: true, origen: 'Paleta de colores (Aules)',
      enun: 'Genera los grises desde 0 hasta 255 con el incremento <code>$paso</code> y devuélvelos separados por espacios en formato <code>#rrggbb</code> (los tres canales iguales, dos cifras hexadecimales en minúscula cada uno).',
      starter: P`<?php
function grises(int $paso): string {
    // dechex() y str_pad() son tus amigas
}
`,
      tests: [ { c: P`echo grises(50);`, e: '#000000 #323232 #646464 #969696 #c8c8c8 #fafafa' }, { c: P`echo grises(128);`, e: '#000000 #808080' }, { c: P`echo grises(255);`, e: '#000000 #ffffff' } ],
      pista: '<code>dechex(5)</code> devuelve <code>"5"</code>, con una sola cifra: <code>str_pad($hex, 2, "0", STR_PAD_LEFT)</code>.',
      sol: P`<?php
function grises(int $paso): string {
    $colores = [];
    for ($v = 0; $v <= 255; $v += $paso) {
        $hex = str_pad(dechex($v), 2, "0", STR_PAD_LEFT);
        $colores[] = "#" . $hex . $hex . $hex;
    }
    return implode(" ", $colores);
}
` }
  ]
});

add('m3', {
  retos: [
    { id: 'm3r5', t: 'Palabra más corta y más larga', dif: 1, nuevo: true, origen: 'Corta y larga (Aules)',
      enun: 'Sin usar <code>sort</code>, <code>min</code> ni <code>max</code>, devuelve <code>"corta: sol (3) | larga: estrella (8)"</code>. Si hay empate, gana la que aparece primero. Con el array vacío, <code>"sin palabras"</code>.',
      starter: P`<?php
function extremos(array $palabras): string {
    // ...
}
`,
      tests: [ { c: P`echo extremos(["sol", "luna", "estrella", "mar"]);`, e: 'corta: sol (3) | larga: estrella (8)' }, { c: P`echo extremos(["ana_92", "jo", "maria.lopez", "pepe", "li"]);`, e: 'corta: jo (2) | larga: maria.lopez (11)' }, { c: P`echo extremos([]);`, e: 'sin palabras' } ],
      pista: 'Empieza suponiendo que la primera es a la vez la más corta y la más larga, y compara con <code>&lt;</code> y <code>&gt;</code> estrictos.',
      sol: P`<?php
function extremos(array $palabras): string {
    if (count($palabras) === 0) {
        return "sin palabras";
    }
    $corta = $larga = $palabras[0];
    foreach ($palabras as $p) {
        if (strlen($p) < strlen($corta)) $corta = $p;
        if (strlen($p) > strlen($larga)) $larga = $p;
    }
    return "corta: $corta (" . strlen($corta) . ") | larga: $larga (" . strlen($larga) . ")";
}
` },
    { id: 'm3r6', t: 'Recuento de una encuesta', dif: 1, nuevo: true, origen: 'Mujeres y hombres (Aules)',
      enun: 'Los votos llegan en una cadena: <code>S</code> (sí), <code>N</code> (no) y <code>A</code> (abstención), en mayúsculas o minúsculas. Devuelve <code>["S" =&gt; .., "N" =&gt; .., "A" =&gt; ..]</code> en ese orden, con 0 en las opciones sin votos e ignorando caracteres raros. Sin variables contador: apóyate en <code>array_count_values</code>.',
      starter: P`<?php
function recuento(string $votos): array {
    // ...
}
`,
      tests: [ { c: P`echo json_encode(recuento("SNSSA"));`, e: '{"S":3,"N":1,"A":1}' }, { c: P`echo json_encode(recuento("nnx"));`, e: '{"S":0,"N":2,"A":0}' }, { c: P`echo json_encode(recuento(""));`, e: '{"S":0,"N":0,"A":0}' } ],
      pista: 'Parte de <code>["S" =&gt; 0, "N" =&gt; 0, "A" =&gt; 0]</code> y rellénalo con el resultado de <code>array_count_values(str_split(strtoupper($votos)))</code>.',
      sol: P`<?php
function recuento(string $votos): array {
    $cuenta = ["S" => 0, "N" => 0, "A" => 0];
    foreach (array_count_values(str_split(strtoupper($votos))) as $voto => $n) {
        if (isset($cuenta[$voto])) {
            $cuenta[$voto] = $n;
        }
    }
    return $cuenta;
}
` },
    { id: 'm3r7', t: 'Lluvia por comunidades', dif: 2, nuevo: true, origen: 'Provincias y rayos (Aules)',
      enun: 'Con un array de comunidades, cada una con sus provincias y los litros recogidos, escribe <code>totalesPorComunidad()</code>, que devuelve <code>comunidad =&gt; total</code> de mayor a menor, y <code>provinciasPorEncima()</code>, que devuelve en orden alfabético las provincias que superan el límite, separadas por <code>", "</code>, o <code>"ninguna"</code>.',
      starter: P`<?php
// Cada comunidad: ["comunidad" => "Aragón", "provincias" => ["Huesca" => 410, ...]]

function totalesPorComunidad(array $comunidades): array {
    // ...
}

function provinciasPorEncima(array $comunidades, int $limite): string {
    // ...
}
`,
      tests: [ { c: LLUVIA + P` foreach (totalesPorComunidad($d) as $c => $t) echo "$c=$t;";`, e: 'Galicia=4580;Aragón=950;Murcia=300;' },
               { c: LLUVIA + P` echo provinciasPorEncima($d, 1000);`, e: 'A Coruña, Lugo, Pontevedra' },
               { c: LLUVIA + P` echo provinciasPorEncima($d, 300);`, e: 'A Coruña, Huesca, Lugo, Ourense, Pontevedra, Zaragoza' },
               { c: LLUVIA + P` echo provinciasPorEncima($d, 2000);`, e: 'ninguna' } ],
      pista: 'Dos foreach anidados: el de fuera recorre comunidades y el de dentro <code>$c["provincias"] as $provincia =&gt; $litros</code>. Para los totales, <code>array_sum</code> y <code>arsort</code>.',
      sol: P`<?php
function totalesPorComunidad(array $comunidades): array {
    $totales = [];
    foreach ($comunidades as $c) {
        $totales[$c["comunidad"]] = array_sum($c["provincias"]);
    }
    arsort($totales);
    return $totales;
}

function provinciasPorEncima(array $comunidades, int $limite): string {
    $lista = [];
    foreach ($comunidades as $c) {
        foreach ($c["provincias"] as $provincia => $litros) {
            if ($litros > $limite) {
                $lista[] = $provincia;
            }
        }
    }
    sort($lista);
    return count($lista) > 0 ? implode(", ", $lista) : "ninguna";
}
` }
  ],
  proyectos: [
    { id: 'p3a', t: 'Mapa de calor de lluvias', origen: 'Nuevo, propuesto (inspirado en Provincias y rayos y Paleta de colores)', propuesto: true,
      enun: 'Pinta una tabla HTML con todas las provincias del array de lluvias y colorea cada celda según los litros: de blanco a azul intenso en 5 tramos. Añade una fila de total por comunidad y el total general al pie.',
      pasos: [ 'Calcula el máximo de todas las provincias para repartir los 5 tramos.', 'Genera el color de cada tramo con <code>dechex</code>, como en el reto de grises.', 'Usa <code>totalesPorComunidad()</code> para las filas de total.', 'Ordena las comunidades de mayor a menor lluvia.' ] }
  ]
});

/* ── M4: cadenas ── */
add('m4', {
  teoria: [
    { h: 'Carácter a carácter', p: 'Muchos problemas de cadenas se resuelven recorriendo letra a letra: <code>str_split</code> convierte la cadena en un array de caracteres, <code>ord</code> da el código de un carácter y <code>chr</code> hace lo contrario. <code>ctype_alpha</code>, <code>ctype_digit</code>, <code>ctype_lower</code> y <code>ctype_upper</code> clasifican caracteres sin expresiones regulares. <code>strrev</code> y <code>str_pad</code> completan la caja de herramientas.',
      code: P`<?php
echo ord("A"), " ", chr(68), "\n";
echo chr(ord("x") + 1), "\n";
foreach (str_split("a1B_") as $c) {
    echo $c, ": ", ctype_alpha($c) ? "letra" : (ctype_digit($c) ? "número" : "otro"), "\n";
}
echo str_pad("7", 3, "0", STR_PAD_LEFT), " ", strrev("roma");` }
  ],
  quiz: [
    { q: '¿Qué imprime?', code: P`<?php
echo chr(ord("A") + 2), strtoupper(strrev("ab"));`, o: ['CBA', 'Cba', 'CAB'], a: 0, chk: true, why: 'ord("A") es 65; 67 es la C. strrev("ab") da "ba" y en mayúsculas "BA".' }
  ],
  retos: [
    { id: 'm4r4', t: 'Texto en modo burla', dif: 1, nuevo: true, origen: 'Escritura Kani (Aules)',
      enun: 'Alterna minúscula y mayúscula a lo largo de toda la frase, empezando en minúscula y contando solo las letras (los espacios, números y signos se copian tal cual y no cuentan): <code>"hola que tal"</code> pasa a <code>"hOlA qUe TaL"</code>.',
      starter: P`<?php
function burla(string $frase): string {
    // ...
}
`,
      tests: [ { c: P`echo burla("hola que tal");`, e: 'hOlA qUe TaL' }, { c: P`echo burla("PHP 8 mola");`, e: 'pHp 8 MoLa' }, { c: P`echo "[" . burla("") . "]";`, e: '[]' } ],
      pista: 'Lleva un contador aparte que solo avanza cuando <code>ctype_alpha($c)</code> es true.',
      sol: P`<?php
function burla(string $frase): string {
    $resultado = "";
    $letras = 0;
    for ($i = 0; $i < strlen($frase); $i++) {
        $c = $frase[$i];
        if (ctype_alpha($c)) {
            $resultado .= $letras % 2 === 0 ? strtolower($c) : strtoupper($c);
            $letras++;
        } else {
            $resultado .= $c;
        }
    }
    return $resultado;
}
` },
    { id: 'm4r5', t: 'Importe en formato español', dif: 2, nuevo: true, origen: 'Separar en millares (Aules)',
      enun: 'Sin <code>number_format</code>, convierte una cifra escrita con punto decimal en un importe: <code>"1234567.5"</code> pasa a <code>"1.234.567,50 €"</code>. Los decimales siempre son dos (se rellenan con ceros o se cortan).',
      starter: P`<?php
function formatoEuros(string $cifra): string {
    // ...
}
`,
      tests: [ { c: P`echo formatoEuros("1234567.5");`, e: '1.234.567,50 €' }, { c: P`echo formatoEuros("999");`, e: '999,00 €' }, { c: P`echo formatoEuros("1000");`, e: '1.000,00 €' }, { c: P`echo formatoEuros("12.345");`, e: '12,34 €' } ],
      pista: 'Truco: da la vuelta a la parte entera con <code>strrev</code>, trocéala de 3 en 3 con <code>str_split</code>, únela con puntos y vuelve a darle la vuelta.',
      sol: P`<?php
function formatoEuros(string $cifra): string {
    $partes = explode(".", $cifra);
    $decimales = str_pad(substr($partes[1] ?? "", 0, 2), 2, "0");
    $entera = strrev(implode(".", str_split(strrev($partes[0]), 3)));
    return "$entera,$decimales €";
}
` },
    { id: 'm4r6', t: 'Nombre de usuario válido', dif: 2, nuevo: true, origen: 'Contraseña segura (Aules)',
      enun: 'Comprueba las reglas en este orden y devuelve el mensaje de la primera que falle, o <code>"Válido"</code>: entre 4 y 12 caracteres (<code>"Debe tener entre 4 y 12 caracteres"</code>); empieza por letra (<code>"Debe empezar por una letra"</code>); solo minúsculas, números y guion bajo (<code>"Solo minúsculas, números y _"</code>); sin dos guiones bajos seguidos (<code>"No puede tener dos _ seguidos"</code>); al menos un número (<code>"Debe incluir al menos un número"</code>).',
      starter: P`<?php
function validarUsuario(string $usuario): string {
    // ...
}
`,
      tests: [ { c: P`echo validarUsuario("ana");`, e: 'Debe tener entre 4 y 12 caracteres' }, { c: P`echo validarUsuario("unnombremuylargo1");`, e: 'Debe tener entre 4 y 12 caracteres' },
               { c: P`echo validarUsuario("9ana1");`, e: 'Debe empezar por una letra' }, { c: P`echo validarUsuario("Ana_92");`, e: 'Solo minúsculas, números y _' },
               { c: P`echo validarUsuario("ana__9");`, e: 'No puede tener dos _ seguidos' }, { c: P`echo validarUsuario("ana_pz");`, e: 'Debe incluir al menos un número' }, { c: P`echo validarUsuario("ana_92");`, e: 'Válido' } ],
      pista: 'Recorre los caracteres y usa <code>ctype_lower</code>, <code>ctype_digit</code> o <code>$c === "_"</code>. Para el número, <code>strpbrk($usuario, "0123456789")</code>.',
      sol: P`<?php
function validarUsuario(string $usuario): string {
    $largo = strlen($usuario);
    if ($largo < 4 || $largo > 12) {
        return "Debe tener entre 4 y 12 caracteres";
    }
    if (!ctype_alpha($usuario[0])) {
        return "Debe empezar por una letra";
    }
    foreach (str_split($usuario) as $c) {
        if (!ctype_lower($c) && !ctype_digit($c) && $c !== "_") {
            return "Solo minúsculas, números y _";
        }
    }
    if (str_contains($usuario, "__")) {
        return "No puede tener dos _ seguidos";
    }
    if (strpbrk($usuario, "0123456789") === false) {
        return "Debe incluir al menos un número";
    }
    return "Válido";
}
` },
    { id: 'm4r7', t: 'Cifrado por rotación', dif: 3, nuevo: true, origen: 'Cifrado César (Aules)',
      enun: 'Cifra con un código de rotación sobre las 26 letras inglesas: pasa el texto a mayúsculas, desplaza cada letra <code>$clave</code> posiciones (dando la vuelta al llegar a la Z) y deja igual todo lo demás. Una clave negativa descifra y una clave mayor que 26 equivale a su resto. No puedes usar un alfabeto cifrado auxiliar: trabaja con <code>ord</code> y <code>chr</code>.',
      starter: P`<?php
function rotar(string $texto, int $clave): string {
    // ...
}
`,
      tests: [ { c: P`echo rotar("hola mundo", 3);`, e: 'KROD PXQGR' }, { c: P`echo rotar("KROD PXQGR", -3);`, e: 'HOLA MUNDO' }, { c: P`echo rotar("xyz!", 3);`, e: 'ABC!' }, { c: P`echo rotar("abc", 29);`, e: 'DEF' } ],
      pista: 'Normaliza la clave con <code>(($clave % 26) + 26) % 26</code> y calcula <code>chr((ord($c) - 65 + $clave) % 26 + 65)</code>.',
      sol: P`<?php
function rotar(string $texto, int $clave): string {
    $clave = (($clave % 26) + 26) % 26;
    $resultado = "";
    foreach (str_split(strtoupper($texto)) as $c) {
        if ($c >= "A" && $c <= "Z") {
            $resultado .= chr((ord($c) - 65 + $clave) % 26 + 65);
        } else {
            $resultado .= $c;
        }
    }
    return $resultado;
}
` }
  ]
});

/* ── M5: funciones ── */
add('m5', {
  teoria: [
    { h: 'Argumentos sin declarar', p: 'Antes de existir <code>...$args</code>, una función podía recibir argumentos que no aparecían en su firma y leerlos con <code>func_get_args()</code> (todos en un array), <code>func_num_args()</code> (cuántos) y <code>func_get_arg($i)</code>. Hoy es preferible el operador variádico, porque deja claro en la firma que la función acepta varios valores y permite tiparlos.',
      code: P`<?php
function contar() {
    return func_num_args() . " argumentos: " . implode(", ", func_get_args());
}
function contarModerno(int ...$numeros): string {
    return count($numeros) . " argumentos: " . implode(", ", $numeros);
}
echo contar(4, 8, 15), "\n";
echo contarModerno(16, 23, 42);` }
  ],
  quiz: [
    { q: '¿Qué imprime?', code: P`<?php
function f() {
    return count(func_get_args());
}
echo f(1, "a", [2, 3]);`, o: ['3', '4', '0'], a: 0, chk: true, why: 'Recibe tres argumentos; el array cuenta como uno solo.' }
  ],
  retos: [
    { id: 'm5r5', t: 'Rango sin min ni max', dif: 1, nuevo: true, origen: 'Función mayor() (Aules)',
      enun: 'Declara <code>rango()</code> sin parámetros en la firma. Con <code>func_get_args()</code> y sin usar <code>min</code> ni <code>max</code>, devuelve <code>"menor..mayor"</code>. Sin argumentos, <code>"vacío"</code>.',
      starter: P`<?php
function rango(): string {
    // ...
}
`,
      tests: [ { c: P`echo rango(4, -2, 9, 0);`, e: '-2..9' }, { c: P`echo rango(7);`, e: '7..7' }, { c: P`echo rango();`, e: 'vacío' } ],
      pista: '<code>$nums = func_get_args();</code> y recorre comparando con el primero.',
      sol: P`<?php
function rango(): string {
    $nums = func_get_args();
    if (count($nums) === 0) {
        return "vacío";
    }
    $menor = $mayor = $nums[0];
    foreach ($nums as $n) {
        if ($n < $menor) $menor = $n;
        if ($n > $mayor) $mayor = $n;
    }
    return "$menor..$mayor";
}
` },
    { id: 'm5r6', t: 'Juegos con dígitos', dif: 2, nuevo: true, origen: 'digitos(), digitoN()... (Aules)',
      enun: 'Solo con operaciones matemáticas (<code>%</code> e <code>intdiv</code>, sin pasar a string): <code>sumaDigitos(9875)</code> da 29, <code>invertir(1230)</code> da 321 y <code>esCapicua()</code> dice si un número se lee igual al revés. Los números son enteros no negativos.',
      starter: P`<?php
function sumaDigitos(int $n): int {
    // ...
}

function invertir(int $n): int {
    // ...
}

function esCapicua(int $n): bool {
    // reutiliza invertir()
}
`,
      tests: [ { c: P`echo sumaDigitos(9875);`, e: '29' }, { c: P`echo sumaDigitos(0);`, e: '0' }, { c: P`echo invertir(1230);`, e: '321' }, { c: P`echo invertir(7);`, e: '7' },
               { c: P`var_export(esCapicua(12321));`, e: 'true' }, { c: P`var_export(esCapicua(1231));`, e: 'false' } ],
      pista: 'El último dígito es <code>$n % 10</code> y <code>intdiv($n, 10)</code> lo quita. Para invertir: <code>$r = $r * 10 + $n % 10</code>.',
      sol: P`<?php
function sumaDigitos(int $n): int {
    $suma = 0;
    while ($n > 0) {
        $suma += $n % 10;
        $n = intdiv($n, 10);
    }
    return $suma;
}

function invertir(int $n): int {
    $r = 0;
    while ($n > 0) {
        $r = $r * 10 + $n % 10;
        $n = intdiv($n, 10);
    }
    return $r;
}

function esCapicua(int $n): bool {
    return $n === invertir($n);
}
` },
    { id: 'm5r7', t: 'Limpiar impares por referencia', dif: 1, nuevo: true, origen: 'arrayPares() (Aules)',
      enun: '<code>quitarImpares()</code> modifica el array original dejando solo los pares (reindexados desde 0) y devuelve cuántos ha quitado.',
      starter: P`<?php
function quitarImpares(array &$numeros): int {
    // ...
}
`,
      tests: [ { c: P`$a = [1, 2, 3, 4, 6, 7]; echo quitarImpares($a) . "|" . implode(",", $a);`, e: '3|2,4,6' }, { c: P`$a = []; echo quitarImpares($a) . "|" . implode(",", $a);`, e: '0|' }, { c: P`$a = [-3, -2]; echo quitarImpares($a) . "|" . implode(",", $a);`, e: '1|-2' } ],
      pista: 'Ojo: <code>-3 % 2</code> es <code>-1</code>, no 1. Comprueba <code>$n % 2 === 0</code>. <code>array_filter</code> conserva las claves: usa <code>array_values</code>.',
      sol: P`<?php
function quitarImpares(array &$numeros): int {
    $antes = count($numeros);
    $numeros = array_values(array_filter($numeros, fn($n) => $n % 2 === 0));
    return $antes - count($numeros);
}
` }
  ]
});

/* ── M6: formularios ── */
add('m6', {
  teoria: [
    { h: 'Listar y borrar ficheros subidos', p: '<code>scandir($carpeta)</code> devuelve los nombres de una carpeta, incluidos <code>.</code> y <code>..</code>, que tienes que filtrar. <code>unlink($ruta)</code> borra un fichero. Antes de borrar algo que llega del formulario, quédate solo con el nombre (<code>basename</code>) y comprueba que existe en tu carpeta, o alguien podría pedirte borrar <code>../index.php</code>.',
      code: P`<?php
@mkdir("/tmp/subida");
file_put_contents("/tmp/subida/gato.png", "x");
file_put_contents("/tmp/subida/perro.jpg", "x");
$ficheros = array_diff(scandir("/tmp/subida"), [".", ".."]);
print_r(array_values($ficheros));

$pedido = "../../index.php";              // lo que llegaría por POST
$nombre = basename($pedido);              // "index.php"
$ruta = "/tmp/subida/" . $nombre;
echo file_exists($ruta) ? "Borrado" : "No existe: no se borra nada";` }
  ],
  retos: [
    { id: 'm6r5', t: 'Notas desde un vector de inputs', dif: 2, nuevo: true, origen: 'Formulario y vectores (Aules)',
      enun: 'El formulario tiene varios <code>&lt;input name="nota[]"&gt;</code>. Ignora los vacíos; si alguno no es un número entre 0 y 10, devuelve <code>"Error: la nota N no es válida"</code> (N empieza en 1). Si todo va bien, <code>"Media: 7.17 de 3 notas"</code> (2 decimales). Si no hay ninguna, <code>"No has escrito ninguna nota"</code>.',
      starter: P`<?php
function procesarNotas(array $post): string {
    // ...
}
`,
      tests: [ { c: P`echo procesarNotas(["nota" => ["7", "", "9", "5.5"]]);`, e: 'Media: 7.17 de 3 notas' }, { c: P`echo procesarNotas(["nota" => ["7", "", "x", "9"]]);`, e: 'Error: la nota 3 no es válida' },
               { c: P`echo procesarNotas(["nota" => ["11"]]);`, e: 'Error: la nota 1 no es válida' }, { c: P`echo procesarNotas(["nota" => ["", "  "]]);`, e: 'No has escrito ninguna nota' }, { c: P`echo procesarNotas([]);`, e: 'No has escrito ninguna nota' } ],
      pista: '<code>foreach ($post["nota"] ?? [] as $i =&gt; $valor)</code>: la posición humana es <code>$i + 1</code>.',
      sol: P`<?php
function procesarNotas(array $post): string {
    $notas = [];
    foreach ($post["nota"] ?? [] as $i => $valor) {
        $valor = trim($valor);
        if ($valor === "") {
            continue;
        }
        if (!is_numeric($valor) || $valor < 0 || $valor > 10) {
            return "Error: la nota " . ($i + 1) . " no es válida";
        }
        $notas[] = (float)$valor;
    }
    if (count($notas) === 0) {
        return "No has escrito ninguna nota";
    }
    return "Media: " . round(array_sum($notas) / count($notas), 2) . " de " . count($notas) . " notas";
}
` },
    { id: 'm6r6', t: 'Nombre seguro para una subida', dif: 3, nuevo: true, origen: 'Subida de ficheros (Aules)',
      enun: 'Recibes una entrada de <code>$_FILES</code> (<code>name</code>, <code>size</code>, <code>error</code>). Devuelve <code>"Error al subir"</code> si error no es 0, <code>"Demasiado grande"</code> si pasa de 2 MB, <code>"Formato no permitido"</code> si la extensión no es jpg, jpeg, png o webp (sin importar mayúsculas). Si es válida, devuelve un nombre seguro: solo el nombre del fichero (sin carpetas), en minúsculas, espacios cambiados por guiones y sin ningún carácter que no sea letra, número o guion.',
      starter: P`<?php
function nombreSeguro(array $fichero): string {
    // pathinfo($nombre, PATHINFO_EXTENSION) y PATHINFO_FILENAME
}
`,
      tests: [ { c: P`echo nombreSeguro(["name" => "Foto Playa 2026!.JPG", "size" => 50000, "error" => 0]);`, e: 'foto-playa-2026.jpg' },
               { c: P`echo nombreSeguro(["name" => "../../trucos/Mi Gato.png", "size" => 100, "error" => 0]);`, e: 'mi-gato.png' },
               { c: P`echo nombreSeguro(["name" => "script.php", "size" => 10, "error" => 0]);`, e: 'Formato no permitido' },
               { c: P`echo nombreSeguro(["name" => "a.png", "size" => 3000000, "error" => 0]);`, e: 'Demasiado grande' },
               { c: P`echo nombreSeguro(["name" => "a.png", "size" => 0, "error" => 4]);`, e: 'Error al subir' } ],
      pista: 'Para limpiar: <code>preg_replace("/[^a-z0-9-]/", "", $base)</code> después de pasar a minúsculas y cambiar espacios.',
      sol: P`<?php
function nombreSeguro(array $fichero): string {
    if (($fichero["error"] ?? 1) !== 0) {
        return "Error al subir";
    }
    if ($fichero["size"] > 2 * 1024 * 1024) {
        return "Demasiado grande";
    }
    $ext = strtolower(pathinfo($fichero["name"], PATHINFO_EXTENSION));
    if (!in_array($ext, ["jpg", "jpeg", "png", "webp"])) {
        return "Formato no permitido";
    }
    $base = strtolower(pathinfo($fichero["name"], PATHINFO_FILENAME));
    $base = preg_replace("/[^a-z0-9-]/", "", str_replace(" ", "-", $base));
    return $base . "." . $ext;
}
` }
  ],
  proyectos: [
    { id: 'p6b', t: 'Inscripción a un torneo de videojuegos', origen: 'Nuevo, propuesto (inspirado en Formulario persona)', propuesto: true,
      enun: 'Formulario con nick (text), contraseña (password), plataforma (select), juegos en los que participa (al menos 4 checkboxes, mínimo uno marcado), modalidad individual o por equipos (radio), edad entre 16 y 99 (number), comentarios (textarea), color del equipo (color) y un campo oculto con el torneo. Al enviar, valida todo en el servidor y muestra un resumen escapado y la página desde la que se envió (<code>HTTP_REFERER</code>, que puede no venir).',
      pasos: [ 'Reutiliza el patrón de errores acumulados del reto de registro.', 'Nunca muestres la contraseña en el resumen.', 'Comprueba que la plataforma y los juegos recibidos están en tus listas permitidas.', 'Conserva lo escrito si hay errores, también en checkboxes, radios y select.' ] },
    { id: 'p6c', t: 'Gestor de documentos con subida y borrado', origen: 'Nuevo, propuesto (inspirado en Subida de ficheros)', propuesto: true,
      enun: 'Una página que sube imágenes a <code>subida/</code> con <code>nombreSeguro()</code>, lista lo que hay con <code>scandir</code> mostrando miniaturas de 100 px, el tamaño en KB y la fecha (<code>filesize</code>, <code>filemtime</code>), y un botón de borrar al lado de cada una.',
      pasos: [ 'Si el nombre ya existe, añade un sufijo <code>-1</code>, <code>-2</code>... en lugar de sobrescribir.', 'El borrado va por POST y usa <code>basename</code> y <code>file_exists</code> antes de <code>unlink</code>.', 'Muestra un mensaje con el resultado de cada acción.', 'Ordena el listado del más reciente al más antiguo.' ] }
  ]
});

/* ── M9: POO ── */
const BIBLIO = P`$b = new Biblioteca(); $b->anadir(new Libro("Dune", "Herbert", 600)); $b->anadir(new Libro("Hijos de Dune", "Herbert", 480)); $b->anadir(new Libro("Kindred", "Butler", 290));`;
const PEDIDO = P`$p = new Pedido(); $p->anadir(new Plato("Taco", 3.5, true)); $p->anadir(new Plato("Nachos", 4, false)); $p->anadir(new Plato("Burrito", 6.25, true));`;

add('m9', {
  horas: 10,
  teoria: [
    { h: 'readonly y excepciones', p: 'Una propiedad <code>readonly</code> solo se asigna una vez, dentro de la clase (normalmente en el constructor); cambiarla después lanza un <code>Error</code>. Una <code>readonly class</code> hace readonly todas sus propiedades. Para rechazar datos incorrectos, lanza una excepción con <code>throw new InvalidArgumentException("...")</code> y captúrala fuera con <code>try</code> y <code>catch</code>. Las clases no hacen <code>echo</code>: devuelven datos, y quien las usa decide cómo mostrarlos.',
      code: P`<?php
class Heroina {
    private int $vida = 100;

    public function __construct(public readonly string $nombre) {
        if (trim($nombre) === "") {
            throw new InvalidArgumentException("El nombre no puede estar vacío");
        }
    }
    public function recibir(int $dano): void {
        $this->vida = max(0, $this->vida - $dano);
    }
    public function getVida(): int { return $this->vida; }
}

$h = new Heroina("Aloy");
$h->recibir(130);
echo $h->nombre, ": ", $h->getVida(), "\n";
try {
    $h->nombre = "Otra";
} catch (Error $e) {
    echo "Error: ", $e->getMessage(), "\n";
}
try {
    new Heroina("  ");
} catch (InvalidArgumentException $e) {
    echo "Rechazada: ", $e->getMessage();
}` },
    { h: '__toString y __destruct', p: 'Los métodos mágicos los llama PHP solo. <code>__toString()</code> se ejecuta cuando usas el objeto como texto (<code>echo $obj</code>, concatenación). <code>__destruct()</code> se ejecuta cuando el objeto deja de existir: al hacer <code>unset</code> de su última referencia o al terminar el script.',
      code: P`<?php
class Ticket {
    public function __construct(private string $codigo) {
        echo "Creado $codigo\n";
    }
    public function __toString(): string {
        return "Ticket #{$this->codigo}";
    }
    public function __destruct() {
        echo "Destruido {$this->codigo}\n";
    }
}
$t1 = new Ticket("A1");
$t2 = new Ticket("B2");
echo $t1 . "\n";
unset($t1);
echo "Fin del script\n";` },
    { h: 'Traits, composición y constantes tipadas', p: 'Un <code>trait</code> es un bloque de propiedades y métodos que se copia en las clases que hacen <code>use NombreTrait;</code>: reutilizas código sin herencia. La <strong>composición</strong> es que un objeto guarde otros objetos (un Escuadrón guarda Criaturas en un array) y les delegue el trabajo. Desde PHP 8.3 las constantes de clase pueden tener tipo: <code>public const float IVA = 0.21;</code>.',
      code: P`<?php
trait ConRegistro {
    private array $registro = [];
    public function anotar(string $texto): void { $this->registro[] = $texto; }
    public function registro(): array { return $this->registro; }
}
class Puerta {
    use ConRegistro;
    public const string MARCA = "Abrex";
    public function abrir(): void { $this->anotar("abierta"); }
}
$p = new Puerta();
$p->abrir();
$p->abrir();
echo Puerta::MARCA, ": ", implode(", ", $p->registro()), "\n";
print_r(class_uses($p));` }
  ],
  quiz: [
    { q: '¿Qué imprime?', code: P`<?php
class Bomba {
    public function __construct(private string $n) { echo "C$n "; }
    public function __destruct() { echo "D{$this->n} "; }
}
$a = new Bomba("1");
$b = new Bomba("2");
unset($a);
echo "fin ";`, o: ['C1 C2 D1 fin D2', 'C1 C2 fin D1 D2', 'C1 D1 C2 fin D2'], a: 0, chk: true, why: 'unset destruye $a en ese momento; $b vive hasta que termina el script.' },
    { q: 'Una propiedad <code>public readonly string $clase</code> ya inicializada en el constructor. ¿Qué pasa con <code>$heroe-&gt;clase = "Paladín";</code> desde fuera?', o: ['Cambia el valor porque es public', 'Lanza un Error: no se puede modificar una propiedad readonly', 'Se ignora en silencio'], a: 1, why: 'public permite leerla desde fuera; readonly impide reasignarla.' },
    { q: '¿Qué imprime?', code: P`<?php
var_dump(new InvalidArgumentException() instanceof LogicException);`, o: ['bool(true)', 'bool(false)'], a: 0, chk: true, why: 'InvalidArgumentException hereda de LogicException: un catch (LogicException $e) también la captura.' }
  ],
  retos: [
    { id: 'm9r4', t: 'La hucha con cerrojo', dif: 2, nuevo: true, origen: 'Máquina expendedora tacaña (Aules)',
      enun: 'Clase <code>Hucha</code> con el total y el estado privados. <code>meter(float)</code> solo acepta 0.1, 0.2, 0.5, 1 y 2; si no, lanza <code>InvalidArgumentException("Moneda no válida: X")</code>. <code>romper()</code> devuelve el dinero, deja el total a 0 y la hucha rota. Meter o romper una hucha rota lanza <code>LogicException("La hucha está rota")</code>. <code>getTotal()</code> devuelve el total redondeado a 2 decimales.',
      starter: P`<?php
class Hucha {
    // ...
}
`,
      tests: [ { c: P`$h = new Hucha(); $h->meter(2); $h->meter(0.5); $h->meter(0.2); echo $h->getTotal();`, e: '2.7' },
               { c: P`$h = new Hucha(); $h->meter(0.1); $h->meter(0.2); echo $h->getTotal();`, e: '0.3' },
               { c: P`$h = new Hucha(); try { $h->meter(0.03); } catch (InvalidArgumentException $e) { echo $e->getMessage(); }`, e: 'Moneda no válida: 0.03' },
               { c: P`$h = new Hucha(); $h->meter(1); echo $h->romper(), " ", $h->getTotal();`, e: '1 0' },
               { c: P`$h = new Hucha(); $h->romper(); try { $h->meter(1); } catch (LogicException $e) { echo get_class($e), ": ", $e->getMessage(); }`, e: 'LogicException: La hucha está rota' } ],
      pista: 'Guarda las monedas válidas en una constante privada y usa <code>in_array</code>. 0.1 + 0.2 no es exactamente 0.3: por eso <code>getTotal()</code> redondea.',
      sol: P`<?php
class Hucha {
    private const VALIDAS = [0.1, 0.2, 0.5, 1.0, 2.0];
    private float $total = 0.0;
    private bool $rota = false;

    public function meter(float $moneda): void {
        if ($this->rota) {
            throw new LogicException("La hucha está rota");
        }
        if (!in_array($moneda, self::VALIDAS)) {
            throw new InvalidArgumentException("Moneda no válida: $moneda");
        }
        $this->total += $moneda;
    }

    public function getTotal(): float {
        return round($this->total, 2);
    }

    public function romper(): float {
        if ($this->rota) {
            throw new LogicException("La hucha está rota");
        }
        $dinero = $this->getTotal();
        $this->total = 0.0;
        $this->rota = true;
        return $dinero;
    }
}
` },
    { id: 'm9r5', t: 'Ficha de jugador inmutable', dif: 2, nuevo: true, origen: 'Ficha de personaje de rol (Aules)',
      enun: 'Clase <code>Jugador</code> con promoción de propiedades: <code>public readonly string $nick</code> y <code>public readonly string $equipo</code>, más <code>private int $puntos = 0</code> fuera del constructor. Si el nick recortado no tiene entre 3 y 15 caracteres, lanza <code>InvalidArgumentException("Nick no válido")</code>. <code>sumar(int)</code> rechaza los valores no positivos con <code>"Los puntos deben ser positivos"</code>. <code>__toString()</code> devuelve <code>"neo [Azul]: 15 pts"</code>.',
      starter: P`<?php
class Jugador {
    // ...
}
`,
      tests: [ { c: P`$j = new Jugador("neo", "Azul"); $j->sumar(10); $j->sumar(5); echo $j;`, e: 'neo [Azul]: 15 pts' },
               { c: P`try { new Jugador("  x ", "Rojo"); } catch (InvalidArgumentException $e) { echo $e->getMessage(); }`, e: 'Nick no válido' },
               { c: P`$j = new Jugador("trinity", "Rojo"); try { $j->equipo = "Azul"; echo "cambiado"; } catch (Error $e) { echo "no se puede"; }`, e: 'no se puede' },
               { c: P`$j = new Jugador("morfeo", "Verde"); try { $j->sumar(-3); } catch (InvalidArgumentException $e) { echo $e->getMessage(); } echo " | ", $j;`, e: 'Los puntos deben ser positivos | morfeo [Verde]: 0 pts' } ],
      pista: 'La validación va en el cuerpo del constructor; las propiedades promovidas ya están asignadas cuando se ejecuta.',
      sol: P`<?php
class Jugador {
    private int $puntos = 0;

    public function __construct(
        public readonly string $nick,
        public readonly string $equipo,
    ) {
        $largo = strlen(trim($nick));
        if ($largo < 3 || $largo > 15) {
            throw new InvalidArgumentException("Nick no válido");
        }
    }

    public function sumar(int $puntos): void {
        if ($puntos <= 0) {
            throw new InvalidArgumentException("Los puntos deben ser positivos");
        }
        $this->puntos += $puntos;
    }

    public function __toString(): string {
        return "{$this->nick} [{$this->equipo}]: {$this->puntos} pts";
    }
}
` },
    { id: 'm9r6', t: 'Biblioteca: composición y arrays de objetos', dif: 2, nuevo: true, origen: 'El escuadrón de mascotas (Aules)',
      enun: '<code>Libro</code> con <code>readonly</code> título y autor y unas páginas privadas mayores que 0 (si no, <code>InvalidArgumentException("Páginas no válidas")</code>) con su getter. <code>Biblioteca</code> guarda libros en un array privado: <code>anadir(Libro)</code>, <code>totalPaginas()</code>, <code>masLargo(): ?Libro</code> (null si está vacía) y <code>deAutor(string): array</code> (reindexado).',
      starter: P`<?php
class Libro {
    // ...
}

class Biblioteca {
    // ...
}
`,
      tests: [ { c: BIBLIO + P` echo $b->totalPaginas();`, e: '1370' }, { c: BIBLIO + P` echo $b->masLargo()->titulo;`, e: 'Dune' },
               { c: BIBLIO + P` echo count($b->deAutor("Herbert")), " ", $b->deAutor("Butler")[0]->titulo;`, e: '2 Kindred' },
               { c: P`var_export((new Biblioteca())->masLargo());`, e: 'NULL' },
               { c: P`try { new Libro("X", "Y", 0); } catch (InvalidArgumentException $e) { echo $e->getMessage(); }`, e: 'Páginas no válidas' } ],
      pista: 'Tipar el parámetro como <code>Libro</code> hace que PHP rechace cualquier otra cosa. <code>array_filter</code> conserva las claves: envuélvelo en <code>array_values</code>.',
      sol: P`<?php
class Libro {
    public function __construct(
        public readonly string $titulo,
        public readonly string $autor,
        private int $paginas,
    ) {
        if ($paginas <= 0) {
            throw new InvalidArgumentException("Páginas no válidas");
        }
    }

    public function getPaginas(): int {
        return $this->paginas;
    }
}

class Biblioteca {
    private array $libros = [];

    public function anadir(Libro $libro): void {
        $this->libros[] = $libro;
    }

    public function totalPaginas(): int {
        $total = 0;
        foreach ($this->libros as $libro) {
            $total += $libro->getPaginas();
        }
        return $total;
    }

    public function masLargo(): ?Libro {
        $mejor = null;
        foreach ($this->libros as $libro) {
            if ($mejor === null || $libro->getPaginas() > $mejor->getPaginas()) {
                $mejor = $libro;
            }
        }
        return $mejor;
    }

    public function deAutor(string $autor): array {
        return array_values(array_filter($this->libros, fn($l) => $l->autor === $autor));
    }
}
` },
    { id: 'm9r7', t: 'Nóminas con clases abstractas', dif: 3, nuevo: true, origen: 'La batalla de bandas (Aules)',
      enun: 'Clase abstracta <code>Empleado</code> con <code>public readonly string $nombre</code> y <code>protected float $base</code>, el método abstracto <code>salario(): float</code> y el método <code>final ficha(): string</code>, que devuelve <code>"Lucía: 2.000,00 €"</code>. <code>Programador</code> añade horas extra (20 € cada una) y <code>Comercial</code> añade ventas (comisión del 5 %). La función <code>nominaTotal(array)</code> suma los salarios sin preguntar de qué tipo es cada empleado.',
      starter: P`<?php
abstract class Empleado {
    // ...
}

// class Programador ...
// class Comercial ...

function nominaTotal(array $plantilla): float {
    // ...
}
`,
      tests: [ { c: P`echo (new Programador("Lucía", 1800, 10))->ficha();`, e: 'Lucía: 2.000,00 €' }, { c: P`echo (new Comercial("Raúl", 1500, 23000))->ficha();`, e: 'Raúl: 2.650,00 €' },
               { c: P`echo nominaTotal([new Programador("A", 1000, 0), new Comercial("B", 1000, 2000)]);`, e: '2100' },
               { c: P`try { new Empleado("x", 1); } catch (Error $e) { echo "abstracta"; }`, e: 'abstracta' },
               { c: P`echo (new ReflectionMethod("Empleado", "ficha"))->isFinal() ? "final" : "no final";`, e: 'final' } ],
      pista: 'En las hijas: <code>parent::__construct($nombre, $base)</code>. <code>ficha()</code> llama a <code>$this-&gt;salario()</code>, y PHP ejecuta el de la hija: eso es polimorfismo.',
      sol: P`<?php
abstract class Empleado {
    public function __construct(
        public readonly string $nombre,
        protected float $base,
    ) {}

    abstract public function salario(): float;

    final public function ficha(): string {
        return "{$this->nombre}: " . number_format($this->salario(), 2, ",", ".") . " €";
    }
}

class Programador extends Empleado {
    public function __construct(string $nombre, float $base, private int $horasExtra) {
        parent::__construct($nombre, $base);
    }
    public function salario(): float {
        return $this->base + $this->horasExtra * 20;
    }
}

class Comercial extends Empleado {
    public function __construct(string $nombre, float $base, private float $ventas) {
        parent::__construct($nombre, $base);
    }
    public function salario(): float {
        return $this->base + $this->ventas * 0.05;
    }
}

function nominaTotal(array $plantilla): float {
    $total = 0;
    foreach ($plantilla as $empleado) {
        $total += $empleado->salario();
    }
    return $total;
}
` },
    { id: 'm9r8', t: 'Taller: interfaces y traits', dif: 3, nuevo: true, origen: 'El hospital de supervillanos (Aules)',
      enun: 'Interfaces <code>Revisable</code> (<code>revisar(): string</code>) y <code>Recargable</code> (<code>recargar(): string</code>). Trait <code>Historial</code> con un array privado, <code>anotar(string)</code> y <code>verHistorial(): array</code>. <code>CocheGasolina</code> (revisable: anota "Cambio de aceite") y <code>CocheElectrico</code> (revisable: anota "Revisión de frenos"; recargable: pone la batería a 100 y anota "Batería al 100%"), ambos con <code>public string $matricula</code>. La función <code>pasarTaller(array)</code> aplica a cada coche lo que admita (con <code>instanceof</code>) y devuelve <code>"1234ABC: Cambio de aceite | 5678XYZ: Revisión de frenos, Batería al 100%"</code>.',
      starter: P`<?php
interface Revisable {
}

interface Recargable {
}

trait Historial {
}

// class CocheGasolina ...
// class CocheElectrico ...

function pasarTaller(array $vehiculos): string {
    // ...
}
`,
      tests: [ { c: P`echo pasarTaller([new CocheGasolina("1234ABC"), new CocheElectrico("5678XYZ")]);`, e: '1234ABC: Cambio de aceite | 5678XYZ: Revisión de frenos, Batería al 100%' },
               { c: P`var_export(new CocheGasolina("1") instanceof Recargable);`, e: 'false' },
               { c: P`echo implode(",", class_uses(new CocheElectrico("9")));`, e: 'Historial' },
               { c: P`$c = new CocheElectrico("2"); $c->revisar(); $c->revisar(); echo count($c->verHistorial());`, e: '2' } ],
      pista: 'Un coche puede implementar varias interfaces: <code>class CocheElectrico implements Revisable, Recargable</code>, y dentro <code>use Historial;</code>.',
      sol: P`<?php
interface Revisable {
    public function revisar(): string;
}

interface Recargable {
    public function recargar(): string;
}

trait Historial {
    private array $historial = [];

    public function anotar(string $evento): void {
        $this->historial[] = $evento;
    }

    public function verHistorial(): array {
        return $this->historial;
    }
}

class CocheGasolina implements Revisable {
    use Historial;

    public function __construct(public string $matricula) {}

    public function revisar(): string {
        $this->anotar("Cambio de aceite");
        return "Revisado {$this->matricula}";
    }
}

class CocheElectrico implements Revisable, Recargable {
    use Historial;

    public function __construct(public string $matricula, private int $bateria = 15) {}

    public function revisar(): string {
        $this->anotar("Revisión de frenos");
        return "Revisado {$this->matricula}";
    }

    public function recargar(): string {
        $this->bateria = 100;
        $this->anotar("Batería al 100%");
        return "Cargado {$this->matricula}";
    }
}

function pasarTaller(array $vehiculos): string {
    $lineas = [];
    foreach ($vehiculos as $v) {
        if ($v instanceof Revisable) $v->revisar();
        if ($v instanceof Recargable) $v->recargar();
        $lineas[] = $v->matricula . ": " . implode(", ", $v->verHistorial());
    }
    return implode(" | ", $lineas);
}
` },
    { id: 'm9r9', t: 'Pedido de food truck con __toString', dif: 3, nuevo: true, origen: 'El carrito del mercado negro galáctico (Aules)',
      enun: '<code>readonly class Plato</code> con nombre, precio y si es para llevar; su <code>__toString()</code> da <code>"Taco - 3.50 € (para llevar)"</code>. <code>Pedido</code> tiene la constante tipada <code>ENVASE = 0.30</code> (se suma por cada plato para llevar), un array privado de platos, <code>anadir(Plato)</code>, <code>total(): float</code> redondeado a 2 decimales, <code>cuantosParaLlevar(): int</code> y un <code>__toString()</code> que lista cada plato en una línea y termina con <code>"Para llevar: N"</code> y <code>"Total: X €"</code> (precio con 2 decimales).',
      starter: P`<?php
readonly class Plato {
    // ...
}

class Pedido {
    // ...
}
`,
      tests: [ { c: P`echo new Plato("Taco", 3.5, true);`, e: 'Taco - 3.50 € (para llevar)' }, { c: PEDIDO + P` echo $p->total();`, e: '14.35' },
               { c: PEDIDO + P` echo $p;`, e: 'Taco - 3.50 € (para llevar)\nNachos - 4.00 €\nBurrito - 6.25 € (para llevar)\nPara llevar: 2\nTotal: 14.35 €' },
               { c: P`$x = new Plato("Agua", 1, false); try { $x->precio = 0; echo "cambiado"; } catch (Error $e) { echo "inmutable"; }`, e: 'inmutable' } ],
      pista: 'Dentro del <code>__toString()</code> del pedido puedes concatenar cada plato directamente: PHP llamará a su propio <code>__toString()</code>. <code>public const float ENVASE = 0.30;</code> y <code>self::ENVASE</code>.',
      sol: P`<?php
readonly class Plato {
    public function __construct(
        public string $nombre,
        public float $precio,
        public bool $paraLlevar,
    ) {}

    public function __toString(): string {
        return "{$this->nombre} - " . number_format($this->precio, 2) . " €" . ($this->paraLlevar ? " (para llevar)" : "");
    }
}

class Pedido {
    public const float ENVASE = 0.30;
    private array $platos = [];

    public function anadir(Plato $plato): void {
        $this->platos[] = $plato;
    }

    public function total(): float {
        $total = 0;
        foreach ($this->platos as $plato) {
            $total += $plato->precio + ($plato->paraLlevar ? self::ENVASE : 0);
        }
        return round($total, 2);
    }

    public function cuantosParaLlevar(): int {
        return count(array_filter($this->platos, fn($p) => $p->paraLlevar));
    }

    public function __toString(): string {
        $texto = "";
        foreach ($this->platos as $plato) {
            $texto .= $plato . "\n";
        }
        return $texto . "Para llevar: " . $this->cuantosParaLlevar() . "\nTotal: " . number_format($this->total(), 2) . " €";
    }
}
` }
  ],
  proyectos: [
    { id: 'p9b', t: 'Liga de fantasía', origen: 'Nuevo, propuesto (mezcla de POO I y POO II)', propuesto: true,
      enun: 'Modela una liga: <code>Jugador</code> (del reto, inmutable), una clase abstracta <code>Posicion</code> con <code>Portero</code>, <code>Defensa</code> y <code>Delantero</code> que puntúan distinto según goles, paradas y tarjetas, un <code>Equipo</code> que agrupa jugadores (máximo 11, excepción si te pasas) y una <code>Liga</code> que ordena los equipos por puntos y se imprime con <code>echo $liga</code>.',
      pasos: [ 'Empieza por las clases sin HTML y pruébalas en el laboratorio.', 'Usa un trait para el historial de jornadas de cada equipo.', 'Un contador <code>static</code> con el total de jugadores fichados en toda la liga.', 'Añade un <code>__destruct</code> en <code>Equipo</code> que avise cuando un equipo se disuelve con <code>unset</code>.' ] }
  ]
});
})();
