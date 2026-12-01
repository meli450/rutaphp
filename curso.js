/* Contenido del plan: basado en la guía "Desarrollo Web en Entorno Servidor" (sintaxis_php.pdf)
   y en los ejercicios de sesiones, cookies y ficheros aportados. */
(() => {
const P = String.raw;

const USUARIOS = P`$usuarios = [
    ['usuario' => 'cris',  'password' => '1111', 'nombre' => 'Cristina Pérez', 'estado' => 'A', 'rol' => 'U'],
    ['usuario' => 'juan',  'password' => '2222', 'nombre' => 'Juan García',    'estado' => 'A', 'rol' => 'U'],
    ['usuario' => 'ana',   'password' => '333',  'nombre' => 'Ana Fuertes',    'estado' => 'B', 'rol' => 'U'],
    ['usuario' => 'admin', 'password' => '999',  'nombre' => 'Administrador',  'estado' => 'A', 'rol' => 'AD'],
];`;

const DNI_FN = P`function dniValido(string $dni): bool {
    $dni = strtoupper(trim($dni));
    if (strlen($dni) !== 9 || !ctype_digit(substr($dni, 0, 8))) return false;
    return "TRWAGMYFPDXBNJZSQVHLCKE"[(int)substr($dni, 0, 8) % 23] === $dni[8];
}`;

const M = [];

/* ───────────── M1 ───────────── */
M.push({
  id: 'm1', linea: 'azul', corto: 'Fundamentos', t: 'Variables, tipos y operadores',
  ud: 'UD02', semana: 1, horas: 5, guia: '§7.1 a §7.6',
  meta: 'Escribir y leer expresiones PHP sin sorpresas: tipos dinámicos, == frente a ===, concatenación e interpolación.',
  teoria: [
    { h: 'PHP se incrusta en HTML', p: 'El servidor ejecuta lo que hay entre <code>&lt;?php</code> y <code>?&gt;</code> y envía al navegador solo el resultado. Cada sentencia termina en <code>;</code>. Para mostrar algo usa <code>echo</code> dentro de un bloque y <code>&lt;?= $variable ?&gt;</code> cuando solo pintas un valor dentro de HTML.',
      code: P`<?php
$nombre = "Julio";
$edad = 30;
echo "Hola, $nombre. ";            // las comillas dobles interpolan
echo 'Hola, $nombre. ';            // las simples no
echo "El año que viene tendrás " . ($edad + 1) . " años.";` },
    { h: 'Variables y tipos', p: 'Empiezan por <code>$</code>, distinguen mayúsculas (<code>$var</code> no es <code>$VAR</code>) y no se declaran: el tipo lo decide el valor asignado. Internamente hay escalares (<code>bool</code>, <code>int</code>, <code>float</code>, <code>string</code>), compuestos (<code>array</code>, <code>object</code>) y <code>null</code>. <code>var_dump()</code> te enseña tipo y valor: úsalo siempre que dudes.',
      code: P`<?php
$numero = 123;
$pi = 3.14;
$suerte = true;
$texto = "123";
var_dump($numero, $pi, $suerte, $texto);
var_dump($numero + $texto);   // PHP convierte "123" a número` },
    { h: 'Constantes', p: 'Valores que no cambian. Se escriben en MAYÚSCULAS y se usan sin <code>$</code>. <code>const</code> se resuelve al compilar (úsala en la parte superior del fichero y en clases); <code>define()</code> es una función y admite valores calculados.',
      code: P`<?php
define("PI", 3.1416);
const IVA = 0.21;
echo PI, " ", IVA, "\n";
echo "Precio final: " . 100 * (1 + IVA);` },
    { h: 'Operadores que más se usan', p: 'Aritméticos <code>+ - * / % **</code>; concatenación con <code>.</code> y <code>.=</code>; incremento <code>++</code>. En comparación, <code>==</code> compara tras convertir tipos y <code>===</code> exige mismo valor y mismo tipo. La nave espacial <code>&lt;=&gt;</code> devuelve -1, 0 o 1 y es la base de las ordenaciones. <code>intdiv()</code> hace división entera.',
      code: P`<?php
var_dump('5' == 5);     // true
var_dump('5' === 5);    // false
var_dump(2 <=> 7, 7 <=> 7, 9 <=> 7);
echo 17 % 5, " ", intdiv(17, 5), " ", 2 ** 10;` },
    { h: 'Interpolación con llaves', p: 'Cuando el nombre de la variable va pegado a más texto, o accedes a un array o un objeto, rodéalo con llaves: <code>"{$color}s"</code>, <code>"{$coche[\'marca\']}"</code>. La sintaxis <code>${color}</code> que aparece en la guía está obsoleta desde PHP 8.2.',
      code: P`<?php
$color = "rojo";
$coche = ["marca" => "Toyota"];
echo "El plural de $color es {$color}s\n";
echo "Mi coche es un {$coche['marca']}";` }
  ],
  trampas: [
    'Comparar con <code>==</code> cuando importa el tipo. En formularios todo llega como string: <code>"0" == false</code> es true.',
    'Usar una variable sin inicializar: PHP 8 lanza un Warning y la trata como null.',
    '<code>echo</code> con comas imprime los valores seguidos, sin espacios: <code>echo 1, 2;</code> muestra <code>12</code>.',
    'Escribir <code>$PI</code> en lugar de <code>PI</code> para una constante.'
  ],
  quiz: [
    { q: '¿Qué imprime?', code: P`<?php
$x = "5";
$y = 5;
var_dump($x == $y, $x === $y);`, o: ['bool(true) bool(false)', 'bool(true) bool(true)', 'bool(false) bool(false)'], a: 0, chk: true,
      why: '<code>==</code> convierte "5" a número antes de comparar; <code>===</code> también mira el tipo, y string no es int.' },
    { q: '¿Qué imprime?', code: P`<?php
$color = "rojo";
echo 'El $color', " es {$color}s";`, o: ['El rojo es rojos', 'El $color es rojos', 'El $color es {rojo}s'], a: 1, chk: true,
      why: 'Las comillas simples no interpolan nada; las dobles sí, y las llaves delimitan el nombre de la variable.' },
    { q: '¿Qué imprime?', code: P`<?php
echo 7 <=> 3, 10 % 4, 2 ** 3;`, o: ['1 2 8', '128', '-128'], a: 1, chk: true,
      why: '7 &lt;=&gt; 3 vale 1, 10 % 4 vale 2 y 2 ** 3 vale 8. echo con comas los imprime pegados.' },
    { q: 'Tras <code>define("IVA", 0.21);</code> ¿cómo se usa la constante?', o: ['echo $IVA;', 'echo IVA;', 'echo "IVA";'], a: 1,
      why: 'Las constantes no llevan $. Entre comillas sería solo el texto IVA.' }
  ],
  retos: [
    { id: 'm1r1', t: 'Precio con IVA', dif: 1,
      enun: 'Completa <code>precioConIva()</code> para que devuelva la base más el 21 % de IVA, redondeado a 2 decimales. Usa la constante <code>IVA</code> y <code>round()</code>.<br><small>En los primeros retos solo rellenas el cuerpo de una función ya declarada; las funciones se estudian a fondo en el módulo 5.</small>',
      starter: P`<?php
const IVA = 0.21;

function precioConIva(float $base): float {
    // Escribe aquí tu código y devuelve el resultado con return
}
`,
      tests: [ { c: P`echo precioConIva(100);`, e: '121' }, { c: P`echo precioConIva(19.99);`, e: '24.19' }, { c: P`echo precioConIva(0);`, e: '0' } ],
      pista: 'Multiplica la base por <code>(1 + IVA)</code> y pasa el resultado a <code>round($valor, 2)</code>.',
      sol: P`<?php
const IVA = 0.21;

function precioConIva(float $base): float {
    return round($base * (1 + IVA), 2);
}
` },
    { id: 'm1r2', t: '¿Idénticos o solo iguales?', dif: 1,
      enun: 'Devuelve <code>"idénticos"</code> si los dos valores son iguales y del mismo tipo, <code>"iguales"</code> si solo coinciden tras convertir tipos y <code>"distintos"</code> en otro caso. Los casos de prueba esconden un par de sorpresas de PHP 8.',
      starter: P`<?php
function comparar($a, $b): string {
    // ...
}
`,
      tests: [ { c: P`echo comparar(5, 5);`, e: 'idénticos' }, { c: P`echo comparar(5, "5");`, e: 'iguales' }, { c: P`echo comparar(5, 6);`, e: 'distintos' },
               { c: P`echo comparar(0, "a");`, e: 'distintos' }, { c: P`echo comparar("1e3", "1000");`, e: 'iguales' }, { c: P`echo comparar(null, false);`, e: 'iguales' } ],
      pista: 'Comprueba primero <code>===</code> y después <code>==</code>. El orden de los if importa.',
      sol: P`<?php
function comparar($a, $b): string {
    if ($a === $b) {
        return "idénticos";
    }
    if ($a == $b) {
        return "iguales";
    }
    return "distintos";
}
` },
    { id: 'm1r3', t: 'Segundos a hh:mm:ss', dif: 2,
      enun: 'Convierte una cantidad de segundos al formato <code>hh:mm:ss</code> con dos cifras en cada parte. Necesitarás <code>intdiv()</code>, el resto <code>%</code> y <code>sprintf("%02d", ...)</code>.',
      starter: P`<?php
function formatoTiempo(int $segundos): string {
    // ...
}
`,
      tests: [ { c: P`echo formatoTiempo(3661);`, e: '01:01:01' }, { c: P`echo formatoTiempo(59);`, e: '00:00:59' }, { c: P`echo formatoTiempo(86399);`, e: '23:59:59' } ],
      pista: 'Horas: <code>intdiv($s, 3600)</code>. Minutos: <code>intdiv($s % 3600, 60)</code>. Segundos: <code>$s % 60</code>.',
      sol: P`<?php
function formatoTiempo(int $segundos): string {
    $h = intdiv($segundos, 3600);
    $m = intdiv($segundos % 3600, 60);
    $s = $segundos % 60;
    return sprintf("%02d:%02d:%02d", $h, $m, $s);
}
` }
  ],
  proyectos: []
});

/* ───────────── M2 ───────────── */
M.push({
  id: 'm2', linea: 'azul', corto: 'Control', t: 'Condiciones y bucles',
  ud: 'UD02', semana: 1, horas: 5, guia: '§7.7 y §7.8',
  meta: 'Elegir la estructura adecuada (if, switch, match, ternario, while, for) y escribir bucles que terminan.',
  teoria: [
    { h: 'if, else if, else', p: 'Pon siempre llaves aunque solo haya una instrucción: evitas errores al añadir líneas después. Las condiciones se evalúan en orden y se ejecuta solo la primera que es verdadera.',
      code: P`<?php
$hora = 14;
if ($hora === 8) {
    echo "Es la hora de desayunar.";
} elseif ($hora === 14) {
    echo "Es la hora de la comida.";
} else {
    echo "Ahora no toca comer.";
}` },
    { h: 'switch y match', p: '<code>switch</code> compara con <code>==</code> y necesita <code>break</code> en cada caso; si lo olvidas, la ejecución cae al siguiente. <code>match</code> (PHP 8) es una expresión: devuelve un valor, compara con <code>===</code>, no necesita break y falla si ningún caso coincide y no hay <code>default</code>. Con <code>match (true)</code> puedes evaluar rangos.',
      code: P`<?php
$hora = 21;
echo match ($hora) {
    9 => "Desayuno",
    14 => "Comida",
    21 => "Cena",
    default => "Nada",
};
echo "\n";
$nota = 7.5;
echo match (true) {
    $nota < 5 => "Suspenso",
    $nota < 7 => "Aprobado",
    default => "Notable o más",
};` },
    { h: 'Ternario y fusión de null', p: '<code>condición ? valorSiTrue : valorSiFalse</code> para elegir entre dos valores. <code>$a ?? $b</code> devuelve <code>$a</code> si existe y no es null, y si no, <code>$b</code>: es la forma corta de leer datos de formularios con un valor por defecto.',
      code: P`<?php
$hora = 14;
$formato = ($hora > 12) ? 24 : 12;
echo "Formato de $formato horas\n";
$datos = [];
echo $datos["nombre"] ?? "Anónimo";` },
    { h: 'while, do while y for', p: '<code>while</code> comprueba antes de entrar (puede no ejecutarse nunca); <code>do while</code> comprueba después (se ejecuta al menos una vez, como tirar el dado hasta sacar un 5); <code>for</code> cuando conoces el número de vueltas. <code>break</code> sale del bucle y <code>continue</code> salta a la siguiente vuelta.',
      code: P`<?php
$i = 1;
while ($i <= 3) {
    echo "Línea $i\n";
    $i++;
}
do {
    $dado = rand(1, 6);
    echo "Sale un $dado\n";
} while ($dado != 5);
for ($i = 10; $i >= 0; $i -= 5) {
    echo $i, " ";
}` }
  ],
  trampas: [
    'Olvidar <code>break</code> en un <code>switch</code>: se ejecutan también los casos siguientes.',
    'Un <code>;</code> justo después de <code>for (...)</code> o <code>while (...)</code> deja el bucle vacío.',
    'Bucle infinito por no actualizar el contador. Aquí se corta a los 7 segundos; en un servidor real el límite lo pone <code>max_execution_time</code>.',
    'Comparar floats con <code>===</code>: 0.1 + 0.2 no es exactamente 0.3.'
  ],
  quiz: [
    { q: '¿Qué imprime?', code: P`<?php
$i = 10;
do {
    echo $i;
} while ($i < 5);`, o: ['Nada', '10', '1010...'], a: 1, chk: true, why: 'do while ejecuta el cuerpo una vez antes de comprobar la condición.' },
    { q: '¿Qué imprime?', code: P`<?php
$h = 9;
switch ($h) {
    case 9: echo "A";
    case 14: echo "B"; break;
    default: echo "C";
}`, o: ['A', 'AB', 'ABC'], a: 1, chk: true, why: 'Sin break en el caso 9 la ejecución sigue en el caso 14 hasta encontrar un break.' },
    { q: '¿Qué imprime?', code: P`<?php
for ($i = 0; $i < 3; $i++);
echo $i;`, o: ['012', '3', '2'], a: 1, chk: true, why: 'El punto y coma cierra el for vacío; luego se imprime el valor final del contador.' },
    { q: '¿Qué imprime?', code: P`<?php
$edad = null;
echo $edad ?? "desconocida";`, o: ['null', 'desconocida', 'Un Warning'], a: 1, chk: true, why: '?? devuelve el lado derecho cuando el izquierdo no existe o es null, sin avisos.' }
  ],
  retos: [
    { id: 'm2r1', t: 'Nota a calificación', dif: 1,
      enun: 'Devuelve el texto de la nota: menos de 5 <code>Insuficiente</code>, menos de 6 <code>Suficiente</code>, menos de 7 <code>Bien</code>, menos de 9 <code>Notable</code>, hasta 10 <code>Sobresaliente</code>. Fuera de 0 a 10, <code>Nota no válida</code>. Prueba a resolverlo con <code>match (true)</code>.',
      starter: P`<?php
function calificacion(float $nota): string {
    // ...
}
`,
      tests: [ { c: P`echo calificacion(4.99);`, e: 'Insuficiente' }, { c: P`echo calificacion(5);`, e: 'Suficiente' }, { c: P`echo calificacion(6.5);`, e: 'Bien' },
               { c: P`echo calificacion(8.99);`, e: 'Notable' }, { c: P`echo calificacion(10);`, e: 'Sobresaliente' }, { c: P`echo calificacion(11);`, e: 'Nota no válida' }, { c: P`echo calificacion(-1);`, e: 'Nota no válida' } ],
      pista: 'Coloca primero el caso de nota no válida; después los rangos de menor a mayor.',
      sol: P`<?php
function calificacion(float $nota): string {
    return match (true) {
        $nota < 0 || $nota > 10 => "Nota no válida",
        $nota < 5 => "Insuficiente",
        $nota < 6 => "Suficiente",
        $nota < 7 => "Bien",
        $nota < 9 => "Notable",
        default => "Sobresaliente",
    };
}
` },
    { id: 'm2r2', t: 'FizzBuzz', dif: 1,
      enun: 'Devuelve los números del 1 al <code>$n</code> separados por un espacio, cambiando los múltiplos de 3 por <code>Fizz</code>, los de 5 por <code>Buzz</code> y los de ambos por <code>FizzBuzz</code>.',
      starter: P`<?php
function fizzbuzz(int $n): string {
    $resultado = "";
    // ...
    return trim($resultado);
}
`,
      tests: [ { c: P`echo fizzbuzz(15);`, e: '1 2 Fizz 4 Buzz Fizz 7 8 Fizz Buzz 11 Fizz 13 14 FizzBuzz' }, { c: P`echo fizzbuzz(3);`, e: '1 2 Fizz' }, { c: P`echo "[" . fizzbuzz(0) . "]";`, e: '[]' } ],
      pista: 'Comprueba primero <code>$i % 15 === 0</code>; si preguntas antes por 3, nunca llegarás a FizzBuzz.',
      sol: P`<?php
function fizzbuzz(int $n): string {
    $resultado = "";
    for ($i = 1; $i <= $n; $i++) {
        if ($i % 15 === 0) {
            $resultado .= "FizzBuzz ";
        } elseif ($i % 3 === 0) {
            $resultado .= "Fizz ";
        } elseif ($i % 5 === 0) {
            $resultado .= "Buzz ";
        } else {
            $resultado .= $i . " ";
        }
    }
    return trim($resultado);
}
` },
    { id: 'm2r3', t: 'Números primos', dif: 2,
      enun: 'Devuelve los primos entre 2 y <code>$n</code> separados por <code>", "</code>. Un número es primo si ningún divisor entre 2 y su raíz cuadrada lo divide exactamente. Usa dos bucles y <code>break</code>.',
      starter: P`<?php
function primos(int $n): string {
    // ...
}
`,
      tests: [ { c: P`echo primos(20);`, e: '2, 3, 5, 7, 11, 13, 17, 19' }, { c: P`echo primos(2);`, e: '2' }, { c: P`echo "[" . primos(1) . "]";`, e: '[]' }, { c: P`echo primos(30);`, e: '2, 3, 5, 7, 11, 13, 17, 19, 23, 29' } ],
      pista: 'Recorre <code>$d</code> mientras <code>$d * $d &lt;= $i</code>. Para las comas, añade <code>", "</code> solo si el resultado ya no está vacío.',
      sol: P`<?php
function primos(int $n): string {
    $resultado = "";
    for ($i = 2; $i <= $n; $i++) {
        $esPrimo = true;
        for ($d = 2; $d * $d <= $i; $d++) {
            if ($i % $d === 0) {
                $esPrimo = false;
                break;
            }
        }
        if ($esPrimo) {
            $resultado .= ($resultado === "" ? "" : ", ") . $i;
        }
    }
    return $resultado;
}
` }
  ],
  proyectos: []
});

/* ───────────── M3 ───────────── */
M.push({
  id: 'm3', linea: 'azul', corto: 'Arrays', t: 'Arrays indexados, asociativos y multidimensionales',
  ud: 'UD03', semana: 2, horas: 4, guia: '§7.9 y §7.10',
  meta: 'Guardar, recorrer, ordenar y resumir colecciones: la base de carritos, listados y ficheros CSV.',
  teoria: [
    { h: 'Todo array es un mapa ordenado', p: 'Un array guarda pares clave valor. Si no indicas clave, PHP usa enteros desde 0; <code>$a[] = x</code> añade al final. <code>count()</code> da el tamaño y <code>print_r()</code> o <code>var_dump()</code> lo muestran entero.',
      code: P`<?php
$frutas = ["naranja", "pera", "manzana"];
$frutas[] = "piña";
echo count($frutas), "\n";
$coche = ["marca" => "Toyota", "modelo" => "Celica"];
$coche["color"] = "negro";
print_r($coche);` },
    { h: 'Recorrer con foreach', p: '<code>foreach ($array as $valor)</code> o, si necesitas la clave, <code>foreach ($array as $clave =&gt; $valor)</code>. No necesitas saber el tamaño ni usar índices.',
      code: P`<?php
$capitales = ["Italia" => "Roma", "Francia" => "París", "Portugal" => "Lisboa"];
foreach ($capitales as $pais => $capital) {
    echo "$pais: $capital\n";
}` },
    { h: 'Arrays de arrays', p: 'Combinando arrays puedes representar una tabla: cada fila es un array asociativo. Accedes anidando corchetes: <code>$menus[0]["Postre"]</code>. Es la forma en que te llegarán las filas de una base de datos con PDO.',
      code: P`<?php
$alumnos = [
    ["nombre" => "Ana", "ciclo" => "DAW", "nota" => 8],
    ["nombre" => "Luis", "ciclo" => "ASIR", "nota" => 6],
];
foreach ($alumnos as $a) {
    echo "{$a['nombre']} ({$a['ciclo']}): {$a['nota']}\n";
}
echo array_sum(array_column($alumnos, "nota"));` },
    { h: 'Funciones imprescindibles', p: 'Añadir y quitar: <code>array_push</code>, <code>array_pop</code>, <code>unset</code> (deja hueco en las claves). Buscar: <code>in_array</code>, <code>array_search</code>, <code>array_key_exists</code>, <code>isset($a["k"])</code>. Ordenar: <code>sort/rsort</code> por valor (pierden claves), <code>asort/arsort</code> por valor conservando claves, <code>ksort/krsort</code> por clave, <code>usort</code> con tu propia comparación. Transformar: <code>array_map</code>, <code>array_filter</code>, <code>array_sum</code>, <code>array_count_values</code>, <code>array_keys</code>, <code>array_values</code>, <code>implode/explode</code>.',
      code: P`<?php
$notas = [4, 9, 7, 6];
$aprobadas = array_filter($notas, fn($n) => $n >= 5);
$dobles = array_map(fn($n) => $n * 2, $notas);
echo implode(", ", $aprobadas), "\n";
echo implode(", ", $dobles), "\n";
$votos = ["pera", "kiwi", "pera"];
print_r(array_count_values($votos));` },
    { h: 'Asignar copia, no referencia', p: '<code>$copia = $original;</code> crea una copia independiente: ordenar una no altera la otra. Las funciones reciben arrays por valor salvo que uses <code>&amp;</code> (lo verás en el módulo 5).' }
  ],
  trampas: [
    '<code>array_search</code> devuelve 0 si el elemento está en la primera posición, y 0 es falsy: compara con <code>!== false</code>.',
    '<code>sort()</code> reindexa: pierdes las claves de un array asociativo. Usa <code>asort</code> o <code>ksort</code>.',
    'Tras <code>unset($a[1])</code> la clave 1 desaparece y el array no se reindexa; usa <code>array_values()</code> si lo necesitas.',
    'Acceder a una clave que no existe da un Warning: protégete con <code>isset</code> o <code>??</code>.'
  ],
  quiz: [
    { q: '¿Qué imprime?', code: P`<?php
$a = ["x", "y"];
$a[5] = "z";
$a[] = "w";
echo count($a), array_key_last($a);`, o: ['44', '46', '56'], a: 1, chk: true, why: 'Hay 4 elementos; tras la clave 5, el siguiente índice automático es 6.' },
    { q: '¿Qué imprime?', code: P`<?php
$f = ["pera", "kiwi"];
if (array_search("pera", $f)) {
    echo "sí";
} else {
    echo "no";
}`, o: ['sí', 'no', '0'], a: 1, chk: true, why: 'array_search devuelve la clave 0, que se evalúa como false. Hay que comparar con !== false.' },
    { q: '¿Qué imprime?', code: P`<?php
$a = [1, 2, 3];
unset($a[1]);
echo implode(",", array_keys($a));`, o: ['0,1', '0,2', '1,2'], a: 1, chk: true, why: 'unset elimina la clave 1 y no reindexa.' },
    { q: '¿Qué imprime?', code: P`<?php
$n = ["Juan", "Ana"];
$c = $n;
sort($n);
echo $c[0];`, o: ['Ana', 'Juan'], a: 1, chk: true, why: 'Asignar un array hace una copia: ordenar $n no cambia $c.' }
  ],
  retos: [
    { id: 'm3r1', t: 'Resumen de notas', dif: 1,
      enun: 'Devuelve <code>"media: X | max: Y | min: Z | aprobados: N"</code> con la media redondeada a 2 decimales. Si el array está vacío devuelve <code>"sin notas"</code>.',
      starter: P`<?php
function resumen(array $notas): string {
    // ...
}
`,
      tests: [ { c: P`echo resumen([4, 9, 7, 6]);`, e: 'media: 6.5 | max: 9 | min: 4 | aprobados: 3' }, { c: P`echo resumen([5]);`, e: 'media: 5 | max: 5 | min: 5 | aprobados: 1' },
               { c: P`echo resumen([3.5, 4.25]);`, e: 'media: 3.88 | max: 4.25 | min: 3.5 | aprobados: 0' }, { c: P`echo resumen([]);`, e: 'sin notas' } ],
      pista: '<code>array_sum</code>, <code>count</code>, <code>max</code>, <code>min</code>, y <code>array_filter</code> con <code>fn($n) =&gt; $n &gt;= 5</code> para contar aprobados.',
      sol: P`<?php
function resumen(array $notas): string {
    if (count($notas) === 0) {
        return "sin notas";
    }
    $media = round(array_sum($notas) / count($notas), 2);
    $aprobados = count(array_filter($notas, fn($n) => $n >= 5));
    return "media: $media | max: " . max($notas) . " | min: " . min($notas) . " | aprobados: $aprobados";
}
` },
    { id: 'm3r2', t: 'Capitales en orden', dif: 1,
      enun: 'Recibe un array <code>país =&gt; capital</code> y devuelve <code>"País: Capital"</code> separados por <code>", "</code>, ordenados alfabéticamente por país.',
      starter: P`<?php
function capitalesOrdenadas(array $capitales): string {
    // ...
}
`,
      tests: [ { c: P`echo capitalesOrdenadas(["Italia" => "Roma", "Francia" => "París", "Portugal" => "Lisboa"]);`, e: 'Francia: París, Italia: Roma, Portugal: Lisboa' },
               { c: P`echo capitalesOrdenadas(["Grecia" => "Atenas"]);`, e: 'Grecia: Atenas' } ],
      pista: '<code>ksort</code> ordena por clave y conserva la asociación. Junta las partes con <code>implode</code>.',
      sol: P`<?php
function capitalesOrdenadas(array $capitales): string {
    ksort($capitales);
    $partes = [];
    foreach ($capitales as $pais => $capital) {
        $partes[] = "$pais: $capital";
    }
    return implode(", ", $partes);
}
` },
    { id: 'm3r3', t: 'Filtrar coches por año', dif: 2,
      enun: 'Con un array como el de la guía (§7.9.4), devuelve las marcas de los coches fabricados en <code>$anio</code> o después, separadas por <code>", "</code>. Si no hay ninguno, <code>"ninguno"</code>.',
      starter: P`<?php
function filtrarPorAnio(array $coches, int $anio): string {
    // Cada coche: ["make" => "Toyota", "year" => 1999, ...]
}
`,
      tests: [ { c: P`$c = ["car1" => ["make" => "Toyota", "year" => 1999], "car2" => ["make" => "BMW", "year" => 2005], "car3" => ["make" => "Renault", "year" => 1993], "car4" => ["make" => "Seat", "year" => 2012]]; echo filtrarPorAnio($c, 2000);`, e: 'BMW, Seat' },
               { c: P`$c = ["car1" => ["make" => "Toyota", "year" => 1999], "car2" => ["make" => "BMW", "year" => 2005]]; echo filtrarPorAnio($c, 1990);`, e: 'Toyota, BMW' },
               { c: P`$c = ["car1" => ["make" => "Toyota", "year" => 1999]]; echo filtrarPorAnio($c, 2020);`, e: 'ninguno' } ],
      pista: 'Recorre con <code>foreach ($coches as $coche)</code> y guarda <code>$coche["make"]</code> en un array de resultados.',
      sol: P`<?php
function filtrarPorAnio(array $coches, int $anio): string {
    $marcas = [];
    foreach ($coches as $coche) {
        if ($coche["year"] >= $anio) {
            $marcas[] = $coche["make"];
        }
    }
    return count($marcas) > 0 ? implode(", ", $marcas) : "ninguno";
}
` },
    { id: 'm3r4', t: 'El más repetido', dif: 2,
      enun: 'Devuelve el valor que más se repite con su número de apariciones: <code>"pera (3)"</code>. En caso de empate, el que aparece primero.',
      starter: P`<?php
function masRepetido(array $valores): string {
    // ...
}
`,
      tests: [ { c: P`echo masRepetido(["pera", "manzana", "pera", "kiwi", "pera", "kiwi"]);`, e: 'pera (3)' }, { c: P`echo masRepetido(["a", "b", "b", "a"]);`, e: 'a (2)' }, { c: P`echo masRepetido(["DAW"]);`, e: 'DAW (1)' } ],
      pista: '<code>array_count_values</code> + <code>arsort</code> (ordena por valor de mayor a menor conservando claves y es estable) + <code>array_key_first</code>.',
      sol: P`<?php
function masRepetido(array $valores): string {
    $cuentas = array_count_values($valores);
    arsort($cuentas);
    $clave = array_key_first($cuentas);
    return "$clave ({$cuentas[$clave]})";
}
` }
  ],
  proyectos: []
});

/* ───────────── M4 ───────────── */
M.push({
  id: 'm4', linea: 'azul', corto: 'Cadenas', t: 'Trabajar con cadenas',
  ud: 'UD03', semana: 2, horas: 4, guia: '§8',
  meta: 'Medir, cortar, buscar, comparar y limpiar texto. Imprescindible para validar formularios y leer ficheros.',
  teoria: [
    { h: 'Comillas y caracteres', p: 'Con comillas dobles se interpretan variables y secuencias de escape (<code>\n</code>, <code>\t</code>, <code>\$</code>); con simples, no. Puedes leer un carácter como en un array: <code>$cadena[0]</code>, y desde el final con índices negativos: <code>$cadena[-1]</code>.',
      code: P`<?php
$cadena = "Yo soy Batman";
echo $cadena[0], " ", $cadena[-1], "\n";
echo 'Sin salto\n', "\n", "Con salto\n";` },
    { h: 'Operaciones básicas', p: '<code>strlen</code> (longitud en bytes), <code>substr($s, inicio, longitud)</code>, <code>str_replace</code>, <code>strtolower/strtoupper</code>, <code>ucfirst/ucwords</code>, <code>trim</code> (quita espacios al principio y al final), <code>str_pad</code> y <code>sprintf</code> para formatear, <code>number_format</code> para importes.',
      code: P`<?php
$cadena = "El caballero oscuro";
echo strlen($cadena), "\n";
echo substr($cadena, 13), " | ", substr($cadena, 3, 4), "\n";
echo str_replace("c", "k", $cadena), "\n";
echo ucwords("julio noguera"), "\n";
echo number_format(1234.5, 2, ",", "."), " €";` },
    { h: 'Comparar y buscar', p: '<code>strcmp</code> devuelve 0 si son iguales (y negativo o positivo según el orden); <code>strcasecmp</code> ignora mayúsculas. <code>strpos/strrpos</code> dan la posición de la primera o última aparición, o <code>false</code>. PHP 8 añade <code>str_contains</code>, <code>str_starts_with</code> y <code>str_ends_with</code>, mucho más legibles.',
      code: P`<?php
$frase = "Quien busca encuentra, eso dicen, a veces";
var_dump(strpos($frase, ","), strrpos($frase, ","));
echo strstr($frase, ","), "\n";
var_dump(str_contains($frase, "dicen"), strcasecmp("HOLA", "hola"));` },
    { h: 'Trocear y unir', p: '<code>explode(separador, cadena)</code> convierte texto en array (perfecto para una línea CSV) e <code>implode(separador, array)</code> hace lo contrario. <code>substr_count</code> cuenta apariciones.',
      code: P`<?php
$linea = "20021225R, 8, DAW";
$campos = array_map("trim", explode(",", $linea));
print_r($campos);
echo implode(" > ", ["Valencia", "Torrent", "Gandía"]);` },
    { h: 'Texto que va a HTML', p: 'Todo lo que escribe el usuario debe pasar por <code>htmlspecialchars()</code> antes de mostrarse, para que <code>&lt;script&gt;</code> se vea como texto y no se ejecute. Lo practicarás en el módulo 6. Nota: <code>strlen</code> cuenta bytes; en tu servidor tendrás <code>mb_strlen</code> para contar letras con tildes y eñes.' }
  ],
  trampas: [
    '<code>strpos</code> devuelve 0 si encuentra al principio: compara con <code>!== false</code> o usa <code>str_contains</code>.',
    '<code>strlen("año")</code> es 4, porque la ñ ocupa 2 bytes en UTF-8.',
    'Olvidar <code>trim</code>: los espacios y saltos de línea de formularios y ficheros rompen comparaciones.',
    'Usar comillas simples cuando quieres interpolar o un salto de línea.'
  ],
  quiz: [
    { q: '¿Qué imprime?', code: P`<?php
echo strlen("año");`, o: ['3', '4', '6'], a: 1, chk: true, why: 'strlen cuenta bytes; en UTF-8 la ñ ocupa dos.' },
    { q: '¿Qué imprime?', code: P`<?php
$f = "Quien busca, encuentra";
echo strpos($f, "Q") ? "encontrada" : "no";`, o: ['encontrada', 'no'], a: 1, chk: true, why: 'La Q está en la posición 0, que es falsy.' },
    { q: '¿Qué imprime?', code: P`<?php
echo substr("El caballero oscuro", 3, 4);`, o: ['cab', 'caba', 'l ca'], a: 1, chk: true, why: 'Desde la posición 3 (la c), 4 caracteres.' },
    { q: '¿Qué imprime?', code: P`<?php
echo implode(">", explode(",", "a,b,c"));`, o: ['a,b,c', 'a>b>c', 'abc'], a: 1, chk: true, why: 'explode separa por comas e implode une con >.' }
  ],
  retos: [
    { id: 'm4r1', t: 'Palíndromos', dif: 1,
      enun: 'Devuelve <code>true</code> si el texto se lee igual al derecho y al revés, sin tener en cuenta espacios ni mayúsculas (las frases de prueba no llevan tildes).',
      starter: P`<?php
function esPalindromo(string $texto): bool {
    // ...
}
`,
      tests: [ { c: P`var_export(esPalindromo("Dabale arroz a la zorra el abad"));`, e: 'true' }, { c: P`var_export(esPalindromo("Hola"));`, e: 'false' }, { c: P`var_export(esPalindromo("Anita lava la tina"));`, e: 'true' } ],
      pista: '<code>strtolower</code>, <code>str_replace(" ", "", ...)</code> y <code>strrev</code>.',
      sol: P`<?php
function esPalindromo(string $texto): bool {
    $limpio = strtolower(str_replace(" ", "", $texto));
    return $limpio === strrev($limpio);
}
` },
    { id: 'm4r2', t: 'Iniciales', dif: 1,
      enun: 'Convierte un nombre completo en sus iniciales con punto: <code>"julio noguera maestre"</code> pasa a <code>"J.N.M."</code>. Ojo con los espacios sobrantes.',
      starter: P`<?php
function iniciales(string $nombre): string {
    // ...
}
`,
      tests: [ { c: P`echo iniciales("julio noguera maestre");`, e: 'J.N.M.' }, { c: P`echo iniciales("  ana   ruiz ");`, e: 'A.R.' }, { c: P`echo iniciales("Eva");`, e: 'E.' } ],
      pista: '<code>explode(" ", trim($nombre))</code> deja trozos vacíos si hay espacios dobles: sáltalos.',
      sol: P`<?php
function iniciales(string $nombre): string {
    $resultado = "";
    foreach (explode(" ", trim($nombre)) as $parte) {
        if ($parte !== "") {
            $resultado .= strtoupper($parte[0]) . ".";
        }
    }
    return $resultado;
}
` },
    { id: 'm4r3', t: 'Validar un DNI', dif: 2,
      enun: 'Un DNI tiene 8 cifras y una letra de control: <code>"TRWAGMYFPDXBNJZSQVHLCKE"[número % 23]</code>. Devuelve <code>true</code> si el formato y la letra son correctos (acepta la letra en minúscula). Te servirá para el proyecto de notas del módulo 8.',
      starter: P`<?php
function dniValido(string $dni): bool {
    // ...
}
`,
      tests: [ { c: P`var_export(dniValido("12345678Z"));`, e: 'true' }, { c: P`var_export(dniValido("12345678A"));`, e: 'false' }, { c: P`var_export(dniValido("1234567Z"));`, e: 'false' },
               { c: P`var_export(dniValido("20021225r"));`, e: 'true' }, { c: P`var_export(dniValido("ABCDEFGHZ"));`, e: 'false' } ],
      pista: '<code>strtoupper(trim(...))</code>, comprueba <code>strlen === 9</code>, que <code>substr($dni, 0, 8)</code> sea <code>ctype_digit</code> y compara la letra.',
      sol: P`<?php
` + DNI_FN + `
` }
  ],
  proyectos: []
});

/* ───────────── M5 ───────────── */
M.push({
  id: 'm5', linea: 'azul', corto: 'Funciones', t: 'Funciones y modularización',
  ud: 'UD05', semana: 3, horas: 6, guia: '§13',
  meta: 'Escribir funciones reutilizables, tipadas y organizadas en ficheros con include y require.',
  teoria: [
    { h: 'Declarar y devolver', p: 'Una función recibe parámetros, hace su trabajo y devuelve un valor con <code>return</code>. Las variables de dentro son locales: no ven las de fuera (y viceversa). Lo que necesites, pásalo como parámetro.',
      code: P`<?php
function diaSemana(): string {
    $semana = ["lunes", "martes", "miércoles", "jueves", "viernes", "sábado", "domingo"];
    return $semana[rand(0, 6)];
}
echo "El próximo " . diaSemana() . " voy al cine.";` },
    { h: 'Por valor y por referencia', p: 'Por defecto PHP copia los argumentos. Con <code>&amp;</code> en la declaración la función trabaja sobre la variable original. Es justo lo que harás con <code>$_SESSION</code> y los carritos.',
      code: P`<?php
function duplicarPorValor($n) { $n *= 2; }
function duplicarPorReferencia(&$n) { $n *= 2; }
$a = 5; duplicarPorValor($a); echo $a, "\n";
$b = 7; duplicarPorReferencia($b); echo $b;` },
    { h: 'Por defecto, variádicos y con nombre', p: 'Los parámetros con valor por defecto van al final. <code>...$numeros</code> recoge cualquier número de argumentos en un array. Desde PHP 8 puedes pasar argumentos por nombre y saltarte los opcionales: <code>f(1, c: 3)</code>.',
      code: P`<?php
function suma(...$numeros) {
    return array_sum($numeros);
}
function datos($a, $b = 2, $c = 4) {
    return "$a $b $c";
}
echo suma(1, 5, 9), "\n";
echo datos(1, c: 3);` },
    { h: 'Tipos estrictos', p: 'Declara tipos en parámetros y retorno (<code>int</code>, <code>float</code>, <code>string</code>, <code>bool</code>, <code>array</code>, <code>void</code>, <code>?string</code> para admitir null). Con <code>declare(strict_types=1);</code> en la primera línea del fichero, pasar <code>"10"</code> a un <code>int</code> lanza un <code>TypeError</code> en vez de convertir.',
      code: P`<?php
declare(strict_types=1);
function suma(int $a, int $b): int {
    return $a + $b;
}
echo suma(10, 30), "\n";
try {
    echo suma("10", 30);
} catch (TypeError $e) {
    echo "Error: " . $e->getMessage();
}` },
    { h: 'Bibliotecas y plantillas', p: 'Agrupa funciones en <code>biblioteca.php</code> y cárgalas con <code>require_once</code> (error fatal si falta el fichero) o <code>include_once</code> (solo aviso). Con <code>include</code> también montas plantillas: <code>encabezado.php</code>, contenido y <code>pie.html</code>, como en §13.7 de la guía. Las variables definidas antes del include están disponibles dentro.' }
  ],
  trampas: [
    'Esperar que una función vea una variable global: no la ve. Pásala como parámetro.',
    'Olvidar el <code>return</code>: la función devuelve null.',
    'Poner un parámetro obligatorio después de uno opcional.',
    '<code>declare(strict_types=1)</code> que no está en la primera sentencia del fichero da error.'
  ],
  quiz: [
    { q: '¿Qué imprime?', code: P`<?php
function d($x) { $x *= 2; }
$n = 5;
d($n);
echo $n;`, o: ['5', '10'], a: 0, chk: true, why: 'Paso por valor: la función modifica una copia.' },
    { q: '¿Qué imprime?', code: P`<?php
function f($a, $b = 2, $c = 4) { echo "$a $b $c"; }
f(1, c: 3);`, o: ['1 3 4', '1 2 3', 'Error'], a: 1, chk: true, why: 'El argumento con nombre c recibe 3 y b conserva su valor por defecto.' },
    { q: '¿Qué imprime?', code: P`<?php
$x = 10;
function g() {
    return isset($x) ? "sí" : "no";
}
echo g();`, o: ['sí', 'no'], a: 1, chk: true, why: 'Dentro de la función $x es una variable local distinta que no existe.' },
    { q: 'Si el fichero no existe, ¿qué instrucción detiene el script con un error fatal?', o: ['include', 'require', 'Las dos'], a: 1, why: 'require lanza un error fatal; include solo emite un Warning y continúa.' }
  ],
  retos: [
    { id: 'm5r1', t: 'Intercambiar variables', dif: 1,
      enun: 'Escribe <code>intercambiar()</code> para que, tras llamarla, las dos variables originales hayan cambiado su valor entre sí.',
      starter: P`<?php
function intercambiar($a, $b): void {
    // ¿qué le falta a la declaración?
}
`,
      tests: [ { c: P`$x = 1; $y = 2; intercambiar($x, $y); echo "$x $y";`, e: '2 1' }, { c: P`$p = "hola"; $q = "adiós"; intercambiar($p, $q); echo "$p $q";`, e: 'adiós hola' } ],
      pista: 'Necesitas paso por referencia: <code>&amp;$a, &amp;$b</code>, y una variable auxiliar.',
      sol: P`<?php
function intercambiar(&$a, &$b): void {
    $aux = $a;
    $a = $b;
    $b = $aux;
}
` },
    { id: 'm5r2', t: 'Media variádica', dif: 1,
      enun: 'Calcula la media de cualquier cantidad de números, redondeada a 2 decimales. Sin argumentos devuelve 0.',
      starter: P`<?php
function media(float ...$numeros): float {
    // ...
}
`,
      tests: [ { c: P`echo media(1, 5, 9);`, e: '5' }, { c: P`echo media(2.5, 3);`, e: '2.75' }, { c: P`echo media();`, e: '0' }, { c: P`echo media(1, 2, 2);`, e: '1.67' } ],
      pista: '<code>$numeros</code> ya es un array: <code>array_sum</code> y <code>count</code>.',
      sol: P`<?php
function media(float ...$numeros): float {
    if (count($numeros) === 0) {
        return 0;
    }
    return round(array_sum($numeros) / count($numeros), 2);
}
` },
    { id: 'm5r3', t: 'Saludo con valores por defecto', dif: 1,
      enun: 'Devuelve <code>"{saludo}, {nombre}{fin}"</code>. Por defecto el saludo es <code>"Hola"</code> y el final <code>"!"</code>. Los tests usan argumentos con nombre.',
      starter: P`<?php
function saludo(string $nombre /* añade aquí los opcionales */): string {
    // ...
}
`,
      tests: [ { c: P`echo saludo("Ana");`, e: 'Hola, Ana!' }, { c: P`echo saludo("Luis", "Buenas");`, e: 'Buenas, Luis!' }, { c: P`echo saludo("Eva", fin: ".");`, e: 'Hola, Eva.' }, { c: P`echo saludo(fin: "?", nombre: "Leo", saludo: "Qué tal");`, e: 'Qué tal, Leo?' } ],
      pista: 'Los nombres de los parámetros deben ser exactamente <code>$saludo</code> y <code>$fin</code>.',
      sol: P`<?php
function saludo(string $nombre, string $saludo = "Hola", string $fin = "!"): string {
    return "$saludo, $nombre$fin";
}
` },
    { id: 'm5r4', t: 'Suma con tipos estrictos', dif: 2,
      enun: 'Activa los tipos estrictos y declara <code>sumaEstricta(int, int): int</code>. Un test comprueba que pasarle un string lanza <code>TypeError</code>.',
      starter: P`<?php
// 1. Activa aquí los tipos estrictos

function sumaEstricta($a, $b) {
    return $a + $b;
}
`,
      tests: [ { c: P`echo sumaEstricta(2, 3);`, e: '5' }, { c: P`try { echo sumaEstricta("2", 3); } catch (TypeError $e) { echo "TypeError"; }`, e: 'TypeError' } ],
      pista: '<code>declare(strict_types=1);</code> justo después de <code>&lt;?php</code>, y tipos en los dos parámetros y en el retorno.',
      sol: P`<?php
declare(strict_types=1);

function sumaEstricta(int $a, int $b): int {
    return $a + $b;
}
` }
  ],
  proyectos: []
});

/* ───────────── M6 ───────────── */
M.push({
  id: 'm6', linea: 'roja', corto: 'Formularios', t: 'Formularios, validación y seguridad',
  ud: 'UD04', semana: 4, horas: 8, guia: '§9',
  meta: 'Recibir datos por GET y POST, validarlos en el servidor, protegerte de XSS y subir ficheros.',
  teoria: [
    { h: 'GET o POST', p: 'Con GET los parámetros viajan en la URL (se pueden guardar en marcadores, máximo unos 2048 caracteres, sin binarios): úsalo para búsquedas y filtros. Con POST viajan en el cuerpo de la petición (no se ven en la URL, aunque no van cifrados sin HTTPS, y admiten ficheros): úsalo para logins, altas y todo lo que cambia datos. PHP los deja en <code>$_GET</code> y <code>$_POST</code>, cuyas claves son los <code>name</code> de los campos.',
      code: P`<form action="recibir.php" method="post">
  <input type="text" name="nombre">
  <input type="text" name="curso">
  <input type="submit" name="enviar">
</form>

<?php // recibir.php
$nombre = $_POST["nombre"] ?? "";
$curso = $_POST["curso"] ?? "";
echo "Tu nombre es: " . htmlspecialchars($nombre);` },
    { h: 'Campos con varios valores', p: 'Para checkboxes y <code>select multiple</code>, el name termina en corchetes: <code>name="curso[]"</code>. En PHP recibes un array. Si el usuario no marca ninguno, la clave no existe: protégete con <code>?? []</code>.' },
    { h: 'Procesar en la misma página', p: 'Un formulario autoprocesado envía a su propia URL. Distingue la primera visita del envío con <code>$_SERVER["REQUEST_METHOD"] === "POST"</code> o <code>isset($_POST["enviar"])</code>. <code>isset</code> es true si la variable existe y no es null (aunque esté vacía); <code>empty</code> es true para <code>""</code>, <code>"0"</code>, <code>0</code>, <code>null</code> y arrays vacíos.',
      code: P`<?php
$v = "";
var_dump(isset($v), empty($v));
$cero = "0";
var_dump(empty($cero));   // cuidado: "0" cuenta como vacío` },
    { h: 'Validar siempre en el servidor', p: 'El atributo <code>pattern</code> o <code>required</code> del navegador ayuda al usuario, pero se salta con facilidad: la validación de verdad está en PHP. Recorta con <code>trim</code>, comprueba vacíos, números con <code>is_numeric</code> o <code>filter_var($x, FILTER_VALIDATE_INT)</code>, correos con <code>FILTER_VALIDATE_EMAIL</code>, y acumula los errores en un array para mostrarlos todos a la vez.',
      code: P`<?php
var_dump(filter_var("ana@iesfsl.es", FILTER_VALIDATE_EMAIL));
var_dump(filter_var("ana@", FILTER_VALIDATE_EMAIL));
var_dump(filter_var("18", FILTER_VALIDATE_INT, ["options" => ["min_range" => 0, "max_range" => 120]]));` },
    { h: 'Cross Site Scripting (XSS)', p: 'Si haces <code>echo $_POST["nombre"]</code> y alguien escribe <code>&lt;script&gt;alert("HACKEADOO")&lt;/script&gt;</code>, el navegador lo ejecuta. Con esa técnica se roban cookies y sesiones. La regla: <strong>escapa al mostrar</strong> con <code>htmlspecialchars()</code> todo dato que venga del usuario, de una cookie, de un fichero o de la base de datos.',
      code: P`<?php
$entrada = "<script>alert('HACKEADOO')</script>";
echo htmlspecialchars($entrada);` },
    { h: '$_SERVER y subida de ficheros', p: '<code>$_SERVER</code> trae datos de la petición: <code>REQUEST_METHOD</code>, <code>PHP_SELF</code>, <code>QUERY_STRING</code>, <code>REMOTE_ADDR</code>, <code>HTTP_USER_AGENT</code>. Para subir ficheros el formulario necesita <code>method="post"</code> y <code>enctype="multipart/form-data"</code>; el fichero llega a <code>$_FILES["campo"]</code> con <code>name</code>, <code>type</code>, <code>size</code>, <code>tmp_name</code> y <code>error</code> (0 si todo fue bien), y lo guardas con <code>move_uploaded_file()</code>. Los límites se configuran en php.ini (<code>upload_max_filesize</code>, <code>post_max_size</code>). Lo pondrás en práctica en el proyecto de notas del módulo 8.' }
  ],
  trampas: [
    'Leer <code>$_POST["x"]</code> sin comprobar que existe: Warning en la primera carga de la página.',
    'Mostrar datos del usuario sin <code>htmlspecialchars</code>.',
    'Confiar en la validación del navegador.',
    'Usar <code>empty()</code> para una nota o una cantidad: <code>"0"</code> se considera vacío.'
  ],
  quiz: [
    { q: '¿Qué imprime?', code: P`<?php
$v = "";
var_dump(isset($v), empty($v));`, o: ['bool(true) bool(true)', 'bool(false) bool(true)', 'bool(true) bool(false)'], a: 0, chk: true, why: 'La variable existe y no es null (isset), pero su contenido es vacío (empty).' },
    { q: '¿Qué método usarías para el formulario de login?', o: ['GET, porque es más rápido', 'POST, para que la contraseña no quede en la URL ni en el historial', 'Da igual'], a: 1, why: 'Con GET la contraseña quedaría en la barra de direcciones, el historial y los logs del servidor.' },
    { q: '¿Qué name necesita un grupo de checkboxes para recibir todos los marcados?', o: ['name="curso"', 'name="curso[]"', 'name="cursos" multiple'], a: 1, why: 'Los corchetes hacen que PHP construya un array con todos los valores.' },
    { q: '¿Qué imprime?', code: P`<?php
echo htmlspecialchars("<b>Hola</b>");`, o: ['Hola en negrita', '&lt;b&gt;Hola&lt;/b&gt;', '<b>Hola</b>'], a: 1, chk: true, why: 'Convierte &lt; y &gt; en entidades, así el navegador las muestra como texto.' }
  ],
  retos: [
    { id: 'm6r1', t: 'Validar un registro', dif: 2,
      enun: 'Recibes el array <code>$post</code> (como <code>$_POST</code>). Devuelve un array con los errores, en este orden: <code>"El nombre es obligatorio"</code> si el nombre está vacío o solo tiene espacios, <code>"Debes ser mayor de edad"</code> si la edad no es numérica o es menor de 18, <code>"Email no válido"</code> si el correo no pasa <code>FILTER_VALIDATE_EMAIL</code>. Ojo: alguna clave puede no venir.',
      starter: P`<?php
function validarRegistro(array $post): array {
    $errores = [];
    // ...
    return $errores;
}
`,
      tests: [ { c: P`echo count(validarRegistro(["nombre" => "Ana", "edad" => "20", "email" => "ana@iesfsl.es"]));`, e: '0' },
               { c: P`echo implode(" | ", validarRegistro(["nombre" => "   ", "edad" => "15", "email" => "ana@"]));`, e: 'El nombre es obligatorio | Debes ser mayor de edad | Email no válido' },
               { c: P`echo implode(" | ", validarRegistro([]));`, e: 'El nombre es obligatorio | Debes ser mayor de edad | Email no válido' },
               { c: P`echo implode(" | ", validarRegistro(["nombre" => "Luis", "edad" => "veinte", "email" => "l@x.com"]));`, e: 'Debes ser mayor de edad' } ],
      pista: 'Lee cada campo con <code>$post["campo"] ?? ""</code>. Para la edad: <code>!is_numeric($edad) || $edad &lt; 18</code>.',
      sol: P`<?php
function validarRegistro(array $post): array {
    $errores = [];
    $nombre = trim($post["nombre"] ?? "");
    $edad = $post["edad"] ?? "";
    $email = $post["email"] ?? "";

    if ($nombre === "") {
        $errores[] = "El nombre es obligatorio";
    }
    if (!is_numeric($edad) || (int)$edad < 18) {
        $errores[] = "Debes ser mayor de edad";
    }
    if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        $errores[] = "Email no válido";
    }
    return $errores;
}
` },
    { id: 'm6r2', t: 'Comentario a prueba de XSS', dif: 1,
      enun: 'Devuelve el comentario recortado dentro de <code>&lt;p&gt;...&lt;/p&gt;</code>, escapado con <code>htmlspecialchars</code>. Si no hay comentario o está vacío: <code>&lt;p&gt;Sin comentario&lt;/p&gt;</code>.',
      starter: P`<?php
function mostrarComentario(array $post): string {
    // ...
}
`,
      tests: [ { c: P`echo mostrarComentario(["comentario" => "<script>alert('HACKEADOO')</script>"]);`, e: '<p>&lt;script&gt;alert(&#039;HACKEADOO&#039;)&lt;/script&gt;</p>' },
               { c: P`echo mostrarComentario([]);`, e: '<p>Sin comentario</p>' }, { c: P`echo mostrarComentario(["comentario" => "  Hola & adiós "]);`, e: '<p>Hola &amp; adiós</p>' } ],
      pista: 'Primero <code>trim($post["comentario"] ?? "")</code>, después comprueba vacío y escapa.',
      sol: P`<?php
function mostrarComentario(array $post): string {
    $texto = trim($post["comentario"] ?? "");
    if ($texto === "") {
        return "<p>Sin comentario</p>";
    }
    return "<p>" . htmlspecialchars($texto) . "</p>";
}
` },
    { id: 'm6r3', t: 'Checkboxes de cursos', dif: 1,
      enun: 'El formulario tiene <code>name="curso[]"</code>. Devuelve <code>"Has elegido: daw, asir (2)"</code> o, si no se marcó ninguno, <code>"No has elegido ningún curso"</code>.',
      starter: P`<?php
function resumenCursos(array $post): string {
    // ...
}
`,
      tests: [ { c: P`echo resumenCursos(["curso" => ["daw", "asir"]]);`, e: 'Has elegido: daw, asir (2)' }, { c: P`echo resumenCursos(["enviar" => "Enviar"]);`, e: 'No has elegido ningún curso' }, { c: P`echo resumenCursos(["curso" => ["smr"]]);`, e: 'Has elegido: smr (1)' } ],
      pista: 'Si nadie marca nada, la clave <code>curso</code> ni siquiera llega: <code>$post["curso"] ?? []</code>.',
      sol: P`<?php
function resumenCursos(array $post): string {
    $cursos = $post["curso"] ?? [];
    if (count($cursos) === 0) {
        return "No has elegido ningún curso";
    }
    return "Has elegido: " . implode(", ", $cursos) . " (" . count($cursos) . ")";
}
` },
    { id: 'm6r4', t: 'Calculadora por GET', dif: 2, nuevo: true,
      enun: 'Una calculadora recibe por la URL <code>?a=7&amp;b=2&amp;op=div</code>. Devuelve <code>"7 / 2 = 3.5"</code> (división redondeada a 2 decimales; para multiplicar usa <code>x</code>). Errores: <code>"Introduce dos números"</code> si a o b no son numéricos o faltan, <code>"No se puede dividir entre cero"</code> y <code>"Operación no válida"</code> para cualquier op que no sea suma, resta, mult o div.',
      starter: P`<?php
function calcular(array $get): string {
    // ...
}
`,
      tests: [ { c: P`echo calcular(["a" => "7", "b" => "2", "op" => "div"]);`, e: '7 / 2 = 3.5' }, { c: P`echo calcular(["a" => "2.5", "b" => "1", "op" => "suma"]);`, e: '2.5 + 1 = 3.5' },
               { c: P`echo calcular(["a" => "3", "b" => "4", "op" => "mult"]);`, e: '3 x 4 = 12' }, { c: P`echo calcular(["a" => "5", "b" => "0", "op" => "div"]);`, e: 'No se puede dividir entre cero' },
               { c: P`echo calcular(["a" => "x", "b" => "1", "op" => "suma"]);`, e: 'Introduce dos números' }, { c: P`echo calcular(["a" => "1", "b" => "1", "op" => "pot"]);`, e: 'Operación no válida' }, { c: P`echo calcular([]);`, e: 'Introduce dos números' } ],
      pista: 'Valida primero los números con <code>is_numeric</code> y después decide con <code>match ($op)</code>.',
      sol: P`<?php
function calcular(array $get): string {
    $a = $get["a"] ?? "";
    $b = $get["b"] ?? "";
    $op = $get["op"] ?? "";
    if (!is_numeric($a) || !is_numeric($b)) {
        return "Introduce dos números";
    }
    return match ($op) {
        "suma" => "$a + $b = " . ($a + $b),
        "resta" => "$a - $b = " . ($a - $b),
        "mult" => "$a x $b = " . ($a * $b),
        "div" => (float)$b == 0 ? "No se puede dividir entre cero" : "$a / $b = " . round($a / $b, 2),
        default => "Operación no válida",
    };
}
` }
  ],
  proyectos: [
    { id: 'p6a', t: 'Formulario de registro autoprocesado', origen: 'Ejercicio de práctica',
      enun: 'Una sola página que muestra el formulario, lo valida al enviarse, enseña los errores en rojo junto al formulario y conserva lo que el usuario escribió. Si todo es correcto, muestra un resumen escapado.',
      pasos: [ 'Detecta el envío con <code>$_SERVER["REQUEST_METHOD"] === "POST"</code>.', 'Reutiliza <code>validarRegistro()</code> del reto anterior en un <code>funciones.php</code> con <code>require_once</code>.', 'Rellena los <code>value</code> de los inputs con lo enviado, escapado.', 'Si no hay errores, muestra el resumen; si los hay, la lista en rojo.', 'Prueba a enviar <code>&lt;script&gt;</code> en el nombre y comprueba que se ve como texto.' ],
      archivos: [ { n: 'registro.php', code: P`<?php
require_once "funciones.php"; // contiene validarRegistro()

$errores = [];
$enviado = $_SERVER["REQUEST_METHOD"] === "POST";
if ($enviado) {
    $errores = validarRegistro($_POST);
}
function valor(string $campo): string {
    return htmlspecialchars($_POST[$campo] ?? "");
}
?>
<!DOCTYPE html>
<html lang="es">
<head><meta charset="UTF-8"><title>Registro</title></head>
<body>
<?php if ($enviado && count($errores) === 0): ?>
    <p>Bienvenido, <?= valor("nombre") ?>. Te escribiremos a <?= valor("email") ?>.</p>
<?php else: ?>
    <?php foreach ($errores as $error): ?>
        <p style="color:red"><?= $error ?></p>
    <?php endforeach; ?>
    <form method="post" action="<?= htmlspecialchars($_SERVER["PHP_SELF"]) ?>">
        <label>Nombre <input name="nombre" value="<?= valor("nombre") ?>"></label>
        <label>Edad <input name="edad" value="<?= valor("edad") ?>"></label>
        <label>Email <input name="email" value="<?= valor("email") ?>"></label>
        <button name="enviar">Enviar</button>
    </form>
<?php endif; ?>
</body>
</html>` } ] }
  ]
});

/* ───────────── M7 ───────────── */
M.push({
  id: 'm7', linea: 'roja', corto: 'Sesiones', t: 'Cookies y sesiones',
  ud: 'UD06', semana: 5, horas: 8, guia: '§10 y §11',
  meta: 'Mantener el estado entre peticiones: contadores, carritos, login con roles y cierre de sesión.',
  teoria: [
    { h: 'HTTP no recuerda nada', p: 'Cada petición llega sola. Para recordar al usuario hay dos herramientas: la <strong>cookie</strong>, que se guarda en el navegador (el usuario la ve y la puede modificar, máximo unos 4 KB y unas 20 por dominio), y la <strong>sesión</strong>, que se guarda en el servidor y solo deja en el navegador una cookie con su identificador (<code>PHPSESSID</code>).' },
    { h: 'Cookies', p: '<code>setcookie(nombre, valor, caducidad)</code> envía una cabecera, así que debe ir <strong>antes de cualquier salida</strong> (ni un espacio antes de <code>&lt;?php</code>). La cookie se lee en <code>$_COOKIE</code> a partir de la petición siguiente. Para borrarla, vuelve a enviarla con una fecha pasada.',
      code: P`<?php
setcookie("visitas", "1", time() + 365 * 24 * 60 * 60); // un año
setcookie("bienvenida", "1", time() + 10);           // 10 segundos
setcookie("tema", "", time() - 3600);                 // borrar

$visitas = (int)($_COOKIE["visitas"] ?? 0);
// Opciones recomendadas en PHP 8:
setcookie("recordar", "ana", [
    "expires" => time() + 3600,
    "httponly" => true,      // JavaScript no puede leerla
    "samesite" => "Lax",
]);` },
    { h: 'Sesiones', p: 'Cada página que use la sesión empieza con <code>session_start()</code>, también antes de cualquier salida. Después, <code>$_SESSION</code> es un array que se conserva entre páginas. Para cerrar sesión: vacía el array y llama a <code>session_destroy()</code>. Tras un login correcto, <code>session_regenerate_id(true)</code> evita el robo de sesión por fijación.',
      code: P`<?php
session_start();
$_SESSION["usuario"] = "ana";
$_SESSION["carrito"] ??= [];
$_SESSION["carrito"]["pan"] = ($_SESSION["carrito"]["pan"] ?? 0) + 1;

// logout.php
session_start();
$_SESSION = [];
session_destroy();
header("Location: login.php");
exit;` },
    { h: 'Proteger páginas y redirigir', p: 'Una página privada comprueba al principio si hay usuario en sesión y, si no, redirige con <code>header("Location: login.php")</code> seguido de <code>exit</code> (sin exit, el resto de la página se sigue ejecutando). Para la caducidad, guarda <code>$_SESSION["caduca"] = time() + 300</code> y compáralo en cada carga.' },
    { h: 'Cómo practicarás aquí', p: 'En el navegador no hay peticiones HTTP reales, así que los retos separan la <strong>lógica</strong> (añadir al carrito, contar visitas, validar el login, calcular la caducidad) en funciones que reciben el array de sesión o de cookies por referencia. Es buena práctica también en tu servidor: en el proyecto real llamarás a esas mismas funciones pasándoles <code>$_SESSION</code> o <code>$_COOKIE</code>. Los proyectos de abajo traen el código completo para tu Docker LAMP.' }
  ],
  trampas: [
    'Imprimir algo (aunque sea un espacio o un salto antes de <code>&lt;?php</code>) antes de <code>setcookie</code>, <code>session_start</code> o <code>header</code>: "headers already sent".',
    'Esperar ver en <code>$_COOKIE</code> la cookie recién creada en la misma petición.',
    'Olvidar <code>exit</code> después de <code>header("Location: ...")</code>.',
    'Guardar la contraseña en una cookie. Como mucho, el nombre de usuario.'
  ],
  quiz: [
    { q: 'Acabas de hacer <code>setcookie("tema", "oscuro")</code>. En esa misma ejecución, ¿qué vale <code>$_COOKIE["tema"] ?? "nada"</code>?', o: ['oscuro', 'nada'], a: 1, why: 'La cookie se envía con la respuesta; el navegador la devolverá en la siguiente petición.' },
    { q: '¿Dónde se guarda el contenido de <code>$_SESSION</code>?', o: ['En una cookie del navegador', 'En el servidor; el navegador solo guarda el identificador', 'En localStorage'], a: 1, why: 'Por eso la sesión es el sitio para datos que el usuario no debe ver ni modificar.' },
    { q: '¿Por qué hay que poner <code>exit</code> tras <code>header("Location: login.php")</code>?', o: ['Porque si no la redirección no funciona', 'Porque el resto del script se seguiría ejecutando y enviando contenido privado', 'No hace falta'], a: 1, why: 'header solo añade una cabecera; el script continúa hasta el final si no lo paras.' },
    { q: '¿Qué hace <code>session_destroy()</code> si no vacías antes <code>$_SESSION</code>?', o: ['Borra los datos del almacén, pero el array sigue con valores en lo que queda de script', 'Nada', 'Borra la cookie del navegador'], a: 0, why: 'Por eso el patrón completo es $_SESSION = []; session_destroy();' }
  ],
  retos: [
    { id: 'm7r1', t: 'Contador de visitas con cookie', dif: 1, origen: 'Ejercicio COOKIES',
      enun: 'Simula el ejercicio de cookies: si no existe la cookie <code>visitas</code>, créala a 1 y devuelve <code>"Bienvenida"</code>. Si existe, increméntala y devuelve <code>"Ya estás de vuelta (visita N)"</code>. Recibes el array de cookies por referencia.',
      starter: P`<?php
function registrarVisita(array &$cookies): string {
    // En el servidor: $cookies sería $_COOKIE y además harías setcookie(...)
}
`,
      tests: [ { c: P`$c = []; echo registrarVisita($c);`, e: 'Bienvenida' }, { c: P`$c = []; registrarVisita($c); registrarVisita($c); echo registrarVisita($c);`, e: 'Ya estás de vuelta (visita 3)' }, { c: P`$c = ["visitas" => "7"]; echo registrarVisita($c);`, e: 'Ya estás de vuelta (visita 8)' } ],
      pista: 'Las cookies llegan como string: convierte con <code>(int)</code> antes de sumar.',
      sol: P`<?php
function registrarVisita(array &$cookies): string {
    if (!isset($cookies["visitas"])) {
        $cookies["visitas"] = 1;
        return "Bienvenida";
    }
    $cookies["visitas"] = (int)$cookies["visitas"] + 1;
    return "Ya estás de vuelta (visita {$cookies["visitas"]})";
}
` },
    { id: 'm7r2', t: 'Coste acumulado en sesión', dif: 1, origen: 'Ejercicio SESIONES',
      enun: '<code>iniciarSesion()</code> guarda el usuario y pone el coste a 0. <code>visitarPagina()</code>: si la página es <code>"login"</code>, cierra la sesión (vacía el array) y devuelve <code>"Sesión cerrada"</code>; si no hay usuario, <code>"Primero inicia sesión"</code>; si lo hay, suma 10 al coste y devuelve <code>"Ana lleva 20 € gastados"</code>.',
      starter: P`<?php
function iniciarSesion(array &$sesion, string $nombre): void {
    // ...
}

function visitarPagina(array &$sesion, string $pagina): string {
    // ...
}
`,
      tests: [ { c: P`$s = []; iniciarSesion($s, "Ana"); visitarPagina($s, "tienda"); echo visitarPagina($s, "ofertas");`, e: 'Ana lleva 20 € gastados' },
               { c: P`$s = []; echo visitarPagina($s, "tienda");`, e: 'Primero inicia sesión' },
               { c: P`$s = []; iniciarSesion($s, "Ana"); visitarPagina($s, "tienda"); echo visitarPagina($s, "login"), " ", count($s);`, e: 'Sesión cerrada 0' } ],
      pista: 'Cerrar sesión aquí es <code>$sesion = [];</code>. En el servidor añadirías <code>session_destroy()</code>.',
      sol: P`<?php
function iniciarSesion(array &$sesion, string $nombre): void {
    $sesion["usuario"] = $nombre;
    $sesion["coste"] = 0;
}

function visitarPagina(array &$sesion, string $pagina): string {
    if ($pagina === "login") {
        $sesion = [];
        return "Sesión cerrada";
    }
    if (!isset($sesion["usuario"])) {
        return "Primero inicia sesión";
    }
    $sesion["coste"] += 10;
    return "{$sesion["usuario"]} lleva {$sesion["coste"]} € gastados";
}
` },
    { id: 'm7r3', t: 'Carrito I: añadir y borrar', dif: 2, origen: 'Ejercicio CARRITO COMPRA I',
      enun: '<code>anadirProducto()</code> recibe producto y cantidad tal como llegan del formulario (strings). Si alguno está vacío, devuelve <code>"Rellena el producto y la cantidad"</code>; si la cantidad no es un entero positivo, <code>"La cantidad debe ser un número positivo"</code>. Si el producto ya está, suma la cantidad; si no, lo añade. Devuelve <code>""</code> si todo fue bien. <code>borrarProducto()</code> lo elimina.',
      starter: P`<?php
function anadirProducto(array &$carrito, string $producto, string $cantidad): string {
    // ...
}

function borrarProducto(array &$carrito, string $producto): void {
    // ...
}
`,
      tests: [ { c: P`$c = []; anadirProducto($c, "pan", "2"); anadirProducto($c, "leche", "1"); anadirProducto($c, "pan", "3"); echo json_encode($c);`, e: '{"pan":5,"leche":1}' },
               { c: P`$c = []; echo anadirProducto($c, "", "2");`, e: 'Rellena el producto y la cantidad' },
               { c: P`$c = []; echo anadirProducto($c, "pan", "dos");`, e: 'La cantidad debe ser un número positivo' },
               { c: P`$c = []; echo anadirProducto($c, "pan", "0"), "|", count($c);`, e: 'La cantidad debe ser un número positivo|0' },
               { c: P`$c = ["pan" => 5, "leche" => 1]; borrarProducto($c, "pan"); echo json_encode($c);`, e: '{"leche":1}' } ],
      pista: 'Ojo: <code>empty("0")</code> es true, así que para vacío compara con <code>""</code>. Para el número: <code>ctype_digit($cantidad) &amp;&amp; (int)$cantidad &gt; 0</code>.',
      sol: P`<?php
function anadirProducto(array &$carrito, string $producto, string $cantidad): string {
    $producto = trim($producto);
    $cantidad = trim($cantidad);
    if ($producto === "" || $cantidad === "") {
        return "Rellena el producto y la cantidad";
    }
    if (!ctype_digit($cantidad) || (int)$cantidad < 1) {
        return "La cantidad debe ser un número positivo";
    }
    $carrito[$producto] = ($carrito[$producto] ?? 0) + (int)$cantidad;
    return "";
}

function borrarProducto(array &$carrito, string $producto): void {
    unset($carrito[$producto]);
}
` },
    { id: 'm7r4', t: 'Carrito II: comprar de uno en uno', dif: 2, origen: 'Ejercicio CARRITO COMPRA II',
      enun: 'Con el catálogo <code>PRECIOS</code>, <code>comprar()</code> suma una unidad (ignora productos que no existen), <code>eliminar()</code> quita el producto entero y <code>total()</code> devuelve el importe.',
      starter: P`<?php
const PRECIOS = ["TV" => 450, "Ratón" => 15.5, "Teclado" => 30];

function comprar(array &$carrito, string $producto): void {
    // ...
}

function eliminar(array &$carrito, string $producto): void {
    // ...
}

function total(array $carrito): float {
    // ...
}
`,
      tests: [ { c: P`$c = []; comprar($c, "TV"); comprar($c, "TV"); comprar($c, "TV"); comprar($c, "Ratón"); comprar($c, "Ratón"); echo total($c);`, e: '1381' },
               { c: P`$c = ["TV" => 3, "Ratón" => 2]; eliminar($c, "TV"); echo total($c);`, e: '31' },
               { c: P`$c = []; comprar($c, "TV"); comprar($c, "Nevera"); echo json_encode($c);`, e: '{"TV":1}' },
               { c: P`echo total([]);`, e: '0' } ],
      pista: 'Las constantes de array se leen igual que un array: <code>PRECIOS["TV"]</code> y <code>isset(PRECIOS[$producto])</code>.',
      sol: P`<?php
const PRECIOS = ["TV" => 450, "Ratón" => 15.5, "Teclado" => 30];

function comprar(array &$carrito, string $producto): void {
    if (!isset(PRECIOS[$producto])) {
        return;
    }
    $carrito[$producto] = ($carrito[$producto] ?? 0) + 1;
}

function eliminar(array &$carrito, string $producto): void {
    unset($carrito[$producto]);
}

function total(array $carrito): float {
    $total = 0;
    foreach ($carrito as $producto => $unidades) {
        $total += PRECIOS[$producto] * $unidades;
    }
    return $total;
}
` },
    { id: 'm7r5', t: 'Aules II: validar el login', dif: 2, origen: 'Ejercicio AULES II',
      enun: 'Con el array <code>$usuarios</code> del enunciado, devuelve la página a la que hay que ir: <code>"aplicacion.php"</code> (rol U) o <code>"admin.php"</code> (rol AD). Si usuario y contraseña coinciden pero el estado no es <code>A</code>: <code>"Usuario bloqueado"</code>. Si no coinciden: <code>"Usuario o contraseña incorrectos"</code>.',
      starter: P`<?php
` + USUARIOS + P`

function login(array $usuarios, string $usuario, string $password): string {
    // ...
}
`,
      tests: [ { c: P`echo login($usuarios, "cris", "1111");`, e: 'aplicacion.php' }, { c: P`echo login($usuarios, "admin", "999");`, e: 'admin.php' }, { c: P`echo login($usuarios, "ana", "333");`, e: 'Usuario bloqueado' },
               { c: P`echo login($usuarios, "juan", "1234");`, e: 'Usuario o contraseña incorrectos' }, { c: P`echo login($usuarios, "", "");`, e: 'Usuario o contraseña incorrectos' } ],
      pista: 'Recorre <code>$usuarios</code>; cuando coincidan usuario y contraseña, decide con el estado y el rol. Si acabas el bucle sin coincidencias, credenciales incorrectas.',
      sol: P`<?php
` + USUARIOS + P`

function login(array $usuarios, string $usuario, string $password): string {
    foreach ($usuarios as $u) {
        if ($u["usuario"] === $usuario && $u["password"] === $password) {
            if ($u["estado"] !== "A") {
                return "Usuario bloqueado";
            }
            return $u["rol"] === "AD" ? "admin.php" : "aplicacion.php";
        }
    }
    return "Usuario o contraseña incorrectos";
}
` },
    { id: 'm7r6', t: 'Aules I: sesión con caducidad', dif: 2, origen: 'Ejercicio AULES',
      enun: '<code>crearSesion()</code> guarda usuario, rol y <code>caduca</code>: 5 minutos (300 s) para <code>ROLE_ALUMNO</code> y 10 (600 s) para <code>ROLE_PROFE</code>, contados desde <code>$ahora</code>. <code>sesionActiva()</code> es true si hay usuario y <code>$ahora</code> es anterior a la caducidad. Recibir <code>$ahora</code> como parámetro en lugar de llamar a <code>time()</code> hace la función fácil de probar.',
      starter: P`<?php
function crearSesion(array &$sesion, string $usuario, string $rol, int $ahora): void {
    // ...
}

function sesionActiva(array $sesion, int $ahora): bool {
    // ...
}
`,
      tests: [ { c: P`$s = []; crearSesion($s, "alumno", "ROLE_ALUMNO", 1000); echo $s["caduca"];`, e: '1300' },
               { c: P`$s = []; crearSesion($s, "profe", "ROLE_PROFE", 1000); var_export(sesionActiva($s, 1599));`, e: 'true' },
               { c: P`$s = []; crearSesion($s, "profe", "ROLE_PROFE", 1000); var_export(sesionActiva($s, 1600));`, e: 'false' },
               { c: P`var_export(sesionActiva([], 0));`, e: 'false' } ],
      pista: '<code>isset($sesion["usuario"], $sesion["caduca"]) &amp;&amp; $ahora &lt; $sesion["caduca"]</code>',
      sol: P`<?php
function crearSesion(array &$sesion, string $usuario, string $rol, int $ahora): void {
    $sesion["usuario"] = $usuario;
    $sesion["rol"] = $rol;
    $sesion["caduca"] = $ahora + ($rol === "ROLE_PROFE" ? 600 : 300);
}

function sesionActiva(array $sesion, int $ahora): bool {
    return isset($sesion["usuario"], $sesion["caduca"]) && $ahora < $sesion["caduca"];
}
` },
    { id: 'm7r7', t: 'Bloqueo tras tres fallos', dif: 3, nuevo: true,
      enun: 'Protege un login contra fuerza bruta. Cada intento fallido suma uno en la sesión y responde <code>"Te quedan 2 intentos"</code> o <code>"Te quedan 1 intento"</code>. Al tercer fallo, bloquea 60 segundos y responde <code>"Bloqueado 60 s"</code>. Mientras dure el bloqueo, cualquier intento (aunque sea correcto) responde con los segundos que faltan: <code>"Bloqueado 30 s"</code>. Un acierto fuera del bloqueo responde <code>"Bienvenido"</code> y pone el contador a cero.',
      starter: P`<?php
function intentoLogin(array &$sesion, bool $correcto, int $ahora): string {
    // Claves sugeridas: $sesion["intentos"] y $sesion["bloqueado_hasta"]
}
`,
      tests: [ { c: P`$s = []; echo intentoLogin($s, false, 0);`, e: 'Te quedan 2 intentos' },
               { c: P`$s = []; intentoLogin($s, false, 0); echo intentoLogin($s, false, 5);`, e: 'Te quedan 1 intento' },
               { c: P`$s = []; intentoLogin($s, false, 0); intentoLogin($s, false, 1); echo intentoLogin($s, false, 2);`, e: 'Bloqueado 60 s' },
               { c: P`$s = []; intentoLogin($s, false, 0); intentoLogin($s, false, 1); intentoLogin($s, false, 2); echo intentoLogin($s, true, 32);`, e: 'Bloqueado 30 s' },
               { c: P`$s = []; intentoLogin($s, false, 0); intentoLogin($s, false, 1); intentoLogin($s, false, 2); echo intentoLogin($s, true, 62);`, e: 'Bienvenido' },
               { c: P`$s = []; intentoLogin($s, false, 0); intentoLogin($s, true, 1); echo intentoLogin($s, false, 2);`, e: 'Te quedan 2 intentos' } ],
      pista: 'Lo primero que compruebas es el bloqueo. Después, el acierto. Al final, el fallo y si llega a 3.',
      sol: P`<?php
function intentoLogin(array &$sesion, bool $correcto, int $ahora): string {
    $hasta = $sesion["bloqueado_hasta"] ?? 0;
    if ($ahora < $hasta) {
        return "Bloqueado " . ($hasta - $ahora) . " s";
    }
    if ($correcto) {
        $sesion["intentos"] = 0;
        return "Bienvenido";
    }
    $sesion["intentos"] = ($sesion["intentos"] ?? 0) + 1;
    if ($sesion["intentos"] >= 3) {
        $sesion["intentos"] = 0;
        $sesion["bloqueado_hasta"] = $ahora + 60;
        return "Bloqueado 60 s";
    }
    $quedan = 3 - $sesion["intentos"];
    return "Te quedan $quedan " . ($quedan === 1 ? "intento" : "intentos");
}
` },
    { id: 'm7r8', t: 'Vistos recientemente en una cookie', dif: 2, nuevo: true,
      enun: 'Una tienda guarda en la cookie <code>vistos</code> los últimos productos consultados como JSON. Recibe el valor actual de la cookie y el producto que se acaba de ver, y devuelve el nuevo JSON: el producto va el primero, sin repetirse, y como máximo 4. Si la cookie está vacía o no es JSON válido (el usuario puede manipularla), empieza de cero.',
      starter: P`<?php
function registrarVisto(string $cookie, string $producto): string {
    // json_decode($cookie, true) y json_encode(...)
}
`,
      tests: [ { c: P`echo registrarVisto("", "tv");`, e: '["tv"]' }, { c: P`echo registrarVisto('["tv","raton"]', "movil");`, e: '["movil","tv","raton"]' },
               { c: P`echo registrarVisto('["tv","raton","movil"]', "raton");`, e: '["raton","tv","movil"]' }, { c: P`echo registrarVisto('["a","b","c","d"]', "e");`, e: '["e","a","b","c"]' },
               { c: P`echo registrarVisto('esto no es json', "tv");`, e: '["tv"]' } ],
      pista: 'Quita el producto con <code>array_filter</code>, reindexa con <code>array_values</code>, ponlo delante con <code>array_unshift</code> y corta con <code>array_slice</code>.',
      sol: P`<?php
function registrarVisto(string $cookie, string $producto): string {
    $vistos = json_decode($cookie, true);
    if (!is_array($vistos)) {
        $vistos = [];
    }
    $vistos = array_values(array_filter($vistos, fn($p) => $p !== $producto));
    array_unshift($vistos, $producto);
    return json_encode(array_slice($vistos, 0, 4));
}
` },
    { id: 'm7r9', t: 'Cuestionario de varias páginas', dif: 3, nuevo: true,
      enun: 'Un test de 3 preguntas, una por página, guarda las respuestas en sesión. <code>responder()</code> guarda (o corrige) la respuesta y devuelve <code>"Siguiente: pregunta N"</code> con la primera que falte por contestar, o <code>"Puntuación: X/3"</code> cuando están todas. Si la pregunta no existe: <code>"Pregunta no válida"</code>.',
      starter: P`<?php
const SOLUCIONES = [1 => "b", 2 => "a", 3 => "c"];

function responder(array &$sesion, int $pregunta, string $respuesta): string {
    // Guarda en $sesion["respuestas"][$pregunta]
}
`,
      tests: [ { c: P`$s = []; echo responder($s, 1, "b");`, e: 'Siguiente: pregunta 2' }, { c: P`$s = []; responder($s, 1, "b"); responder($s, 2, "c"); echo responder($s, 3, "c");`, e: 'Puntuación: 2/3' },
               { c: P`$s = []; responder($s, 1, "a"); responder($s, 1, "b"); responder($s, 2, "a"); echo responder($s, 3, "c");`, e: 'Puntuación: 3/3' },
               { c: P`$s = []; echo responder($s, 7, "a");`, e: 'Pregunta no válida' }, { c: P`$s = []; responder($s, 3, "c"); echo responder($s, 1, "b");`, e: 'Siguiente: pregunta 2' } ],
      pista: 'Después de guardar, recorre <code>SOLUCIONES</code>: la primera sin respuesta es la siguiente. Si no falta ninguna, cuenta aciertos.',
      sol: P`<?php
const SOLUCIONES = [1 => "b", 2 => "a", 3 => "c"];

function responder(array &$sesion, int $pregunta, string $respuesta): string {
    if (!isset(SOLUCIONES[$pregunta])) {
        return "Pregunta no válida";
    }
    $sesion["respuestas"][$pregunta] = $respuesta;
    foreach (SOLUCIONES as $num => $correcta) {
        if (!isset($sesion["respuestas"][$num])) {
            return "Siguiente: pregunta $num";
        }
    }
    $aciertos = 0;
    foreach (SOLUCIONES as $num => $correcta) {
        if ($sesion["respuestas"][$num] === $correcta) {
            $aciertos++;
        }
    }
    return "Puntuación: $aciertos/" . count(SOLUCIONES);
}
` }
  ],
  proyectos: [
    { id: 'p7g', t: 'Preferencias del sitio con cookies', origen: 'Nuevo, propuesto', propuesto: true,
      enun: 'Una web en tres idiomas (castellano, valenciano e inglés) y dos temas (claro y oscuro). El usuario elige en un formulario y la web lo recuerda 30 días. Los textos salen de un array <code>$textos[$idioma]["bienvenida"]</code>. Un botón "Restablecer" borra las dos cookies.',
      pasos: [ 'Valida que el idioma y el tema recibidos estén en una lista blanca antes de guardarlos: la cookie la puede cambiar el usuario.', 'Tras guardar, redirige a la misma página (patrón POST, redirección, GET) para que la cookie ya se lea.', 'Aplica el tema con una clase en <code>&lt;body&gt;</code>.', 'Comprueba en las herramientas del navegador que la caducidad es de 30 días y que tiene <code>httponly</code>.' ] },
    { id: 'p7h', t: 'Examen online con bloqueo', origen: 'Nuevo, propuesto', propuesto: true,
      enun: 'Une dos retos: un login que bloquea un minuto tras tres fallos (<code>intentoLogin</code>) y, al entrar, un examen de 5 preguntas con una pregunta por página (<code>responder</code>). Al terminar, muestra la nota y guarda el mejor resultado del usuario en una cookie de un año.',
      pasos: [ 'Las preguntas y soluciones en un array de <code>preguntas.php</code>, nunca en campos ocultos del formulario.', '<code>examen.php?p=3</code> muestra la pregunta 3; protege la página si no hay sesión.', 'No permitas volver a contestar tras ver la nota: marca <code>$_SESSION["terminado"]</code>.', 'Botón de cerrar sesión que conserve la cookie del mejor resultado.' ] },
    { id: 'p7i', t: 'Tienda con "vistos recientemente"', origen: 'Nuevo, propuesto', propuesto: true,
      enun: 'Un catálogo de 8 productos con ficha individual en <code>producto.php?id=3</code>. Cada ficha actualiza la cookie <code>vistos</code> con <code>registrarVisto()</code>, y la portada muestra los últimos cuatro vistos encima del catálogo. Desde la ficha se puede añadir al carrito en sesión del módulo.',
      pasos: [ 'Comprueba que el id existe en el catálogo; si no, responde con un 404 (<code>http_response_code(404)</code>).', 'Al pintar los vistos, ignora ids que ya no existan en el catálogo.', 'Escapa todo lo que salga de la cookie.', 'Añade un enlace "Borrar historial".' ] },
    { id: 'p7z', t: 'Tus ejercicios originales', origen: 'Referencia', nota: true,
      enun: 'Debajo tienes tus ejercicios de cookies, sesiones, carritos y Aules resueltos para tu Docker LAMP. Intenta hacerlos antes de abrir el código: cada uno reutiliza funciones de los retos de este módulo.', pasos: [] },
    { id: 'p7a', t: 'Cookies: bienvenida y contador de un año', origen: 'Tu ejercicio COOKIES',
      enun: 'Primera visita: "Bienvenida" en un cuadro azul. Si vuelves antes de 10 segundos: "Ya estás de vuelta" en azul. Además, un contador de visitas que dura un año aunque se cierre el navegador.',
      pasos: [ 'Lee las cookies antes de escribirlas: necesitas saber si es la primera vez.', 'Envía las dos <code>setcookie</code> antes de cualquier HTML.', 'Recarga varias veces, espera 10 segundos y vuelve a recargar.', 'Abre las herramientas del navegador (Aplicación, Cookies) y mira las fechas de caducidad.' ],
      archivos: [ { n: 'visitas.php', code: P`<?php
$visitas = isset($_COOKIE["visitas"]) ? (int)$_COOKIE["visitas"] + 1 : 1;
$primeraVez = !isset($_COOKIE["bienvenida"]);

setcookie("visitas", (string)$visitas, time() + 365 * 24 * 60 * 60); // un año
setcookie("bienvenida", "1", time() + 10);                            // 10 segundos
?>
<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="UTF-8">
<title>Visitas</title>
<style>
    .caja { background: #0a5cff; color: #fff; padding: 1rem; border-radius: 8px; max-width: 320px; }
    .vuelta { color: #0a5cff; font-weight: bold; }
</style>
</head>
<body>
<?php if ($primeraVez): ?>
    <div class="caja">Bienvenida</div>
<?php else: ?>
    <p class="vuelta">Ya estás de vuelta</p>
<?php endif; ?>
<p>Has visitado esta página <?= $visitas ?> <?= $visitas === 1 ? "vez" : "veces" ?>.</p>
</body>
</html>` } ] },
    { id: 'p7b', t: 'Sesiones: nombre y coste entre páginas', origen: 'Tu ejercicio SESIONES',
      enun: 'Login con nombre; dos páginas que se enlazan entre sí y suman 10 € al coste en cada paso; volver al login cierra la sesión.',
      pasos: [ '<code>login.php</code> destruye cualquier sesión anterior y muestra el formulario.', 'La primera página recoge el POST, guarda usuario y coste 0.', 'Cada página protegida redirige al login si no hay usuario.', 'Cada carga suma 10 y enseña el total.' ],
      archivos: [ { n: 'login.php', code: P`<?php
session_start();
$_SESSION = [];       // volver al login cierra la sesión
session_destroy();
?>
<!DOCTYPE html>
<html lang="es"><head><meta charset="UTF-8"><title>Login</title></head>
<body>
<form action="pagina1.php" method="post">
    <label>Nombre <input name="nombre" required></label>
    <button>Entrar</button>
</form>
</body></html>` }, { n: 'pagina1.php', code: P`<?php
session_start();
if (isset($_POST["nombre"])) {
    session_regenerate_id(true);
    $_SESSION["usuario"] = trim($_POST["nombre"]);
    $_SESSION["coste"] = 0;
}
if (!isset($_SESSION["usuario"])) {
    header("Location: login.php");
    exit;
}
$_SESSION["coste"] += 10;
?>
<!DOCTYPE html>
<html lang="es"><head><meta charset="UTF-8"><title>Página 1</title></head>
<body>
<h1>Página 1</h1>
<p><?= htmlspecialchars($_SESSION["usuario"]) ?>, llevas <?= $_SESSION["coste"] ?> € gastados.</p>
<a href="pagina2.php">Ir a la página 2</a> · <a href="login.php">Volver al login</a>
</body></html>` }, { n: 'pagina2.php', code: P`<?php
session_start();
if (!isset($_SESSION["usuario"])) {
    header("Location: login.php");
    exit;
}
$_SESSION["coste"] += 10;
?>
<!DOCTYPE html>
<html lang="es"><head><meta charset="UTF-8"><title>Página 2</title></head>
<body>
<h1>Página 2</h1>
<p><?= htmlspecialchars($_SESSION["usuario"]) ?>, llevas <?= $_SESSION["coste"] ?> € gastados.</p>
<a href="pagina1.php">Ir a la página 1</a> · <a href="login.php">Volver al login</a>
</body></html>` } ] },
    { id: 'p7c', t: 'Carrito de la compra I', origen: 'Tu ejercicio CARRITO COMPRA I',
      enun: 'Formulario con producto y cantidad que va llenando la cesta en sesión. Si el producto ya está, suma la cantidad. Cada producto tiene botón de borrar, hay un botón reset y los campos vacíos muestran un mensaje en rojo.',
      pasos: [ 'Inicializa <code>$_SESSION["carrito"] ??= []</code>.', 'Copia aquí <code>anadirProducto()</code> y <code>borrarProducto()</code> del reto y llámalas pasando <code>$_SESSION["carrito"]</code>.', 'Distingue qué botón se pulsó por su <code>name</code>.', 'Escapa los nombres de producto al pintarlos.' ],
      archivos: [ { n: 'carrito.php', code: P`<?php
session_start();
require_once "funciones.php"; // anadirProducto() y borrarProducto() del reto

$_SESSION["carrito"] ??= [];
$error = "";

if (isset($_POST["anadir"])) {
    $error = anadirProducto($_SESSION["carrito"], $_POST["producto"] ?? "", $_POST["cantidad"] ?? "");
}
if (isset($_POST["borrar"])) {
    borrarProducto($_SESSION["carrito"], $_POST["borrar"]);
}
if (isset($_POST["reset"])) {
    $_SESSION = [];
    $_SESSION["carrito"] = [];
}
?>
<!DOCTYPE html>
<html lang="es">
<head><meta charset="UTF-8"><title>Carrito I</title></head>
<body>
<form method="post">
    <input name="producto" placeholder="Producto">
    <input name="cantidad" placeholder="Cantidad" inputmode="numeric">
    <button name="anadir">Añadir</button>
    <button name="reset">Reset</button>
</form>
<?php if ($error !== ""): ?>
    <p style="color:red"><?= $error ?></p>
<?php endif; ?>

<form method="post">
<table>
<?php foreach ($_SESSION["carrito"] as $producto => $cantidad): ?>
    <tr>
        <td><?= htmlspecialchars($producto) ?></td>
        <td><?= $cantidad ?></td>
        <td><button name="borrar" value="<?= htmlspecialchars($producto) ?>">Borrar</button></td>
    </tr>
<?php endforeach; ?>
</table>
</form>
</body>
</html>` } ] },
    { id: 'p7d', t: 'Carrito de la compra II con factura PDF', origen: 'Tu ejercicio CARRITO COMPRA II',
      enun: 'Catálogo con precios, compra de uno en uno, eliminar productos descontando del total, vaciar la sesión y un enlace que genera la factura en PDF con FPDF.',
      pasos: [ 'Saca el catálogo a <code>precios.php</code> para compartirlo entre la tienda y la factura.', 'Usa formularios POST con botones para comprar y eliminar (las acciones que cambian datos no van por GET).', 'Descarga FPDF de fpdf.org y descomprímelo en <code>fpdf/</code>, o instala dompdf con Composer.', 'FPDF trabaja en windows-1252: convierte los textos con <code>iconv</code> para que salgan las tildes.' ],
      archivos: [ { n: 'precios.php', code: P`<?php
const PRECIOS = ["TV" => 450, "Ratón" => 15.5, "Teclado" => 30, "Monitor" => 180];` }, { n: 'tienda.php', code: P`<?php
session_start();
require_once "precios.php";
require_once "funciones.php"; // comprar(), eliminar() y total() del reto

$_SESSION["carrito"] ??= [];
if (isset($_POST["comprar"]))  comprar($_SESSION["carrito"], $_POST["comprar"]);
if (isset($_POST["eliminar"])) eliminar($_SESSION["carrito"], $_POST["eliminar"]);
if (isset($_POST["vaciar"]))   $_SESSION["carrito"] = [];
$euros = fn($n) => number_format($n, 2, ",", ".") . " €";
?>
<!DOCTYPE html>
<html lang="es">
<head><meta charset="UTF-8"><title>Tienda</title></head>
<body>
<form method="post">
    <h2>Productos</h2>
    <?php foreach (PRECIOS as $producto => $precio): ?>
        <p><?= $producto ?> (<?= $euros($precio) ?>)
           <button name="comprar" value="<?= $producto ?>">Comprar</button></p>
    <?php endforeach; ?>

    <h2>Tu carrito</h2>
    <?php foreach ($_SESSION["carrito"] as $producto => $unidades): ?>
        <p><?= $unidades ?> x <?= $producto ?> = <?= $euros(PRECIOS[$producto] * $unidades) ?>
           <button name="eliminar" value="<?= $producto ?>">Eliminar</button></p>
    <?php endforeach; ?>
    <p><strong>Total: <?= $euros(total($_SESSION["carrito"])) ?></strong></p>
    <button name="vaciar">Eliminar variables de sesión</button>
</form>
<p><a href="factura.php">Descargar factura en PDF</a></p>
</body>
</html>` }, { n: 'factura.php', code: P`<?php
session_start();
require_once "precios.php";
require_once "fpdf/fpdf.php";

$t = fn($s) => iconv("UTF-8", "windows-1252", $s);
$pdf = new FPDF();
$pdf->AddPage();
$pdf->SetFont("Arial", "B", 16);
$pdf->Cell(0, 12, "Factura", 0, 1);
$pdf->SetFont("Arial", "", 12);

$total = 0;
foreach ($_SESSION["carrito"] ?? [] as $producto => $unidades) {
    $importe = PRECIOS[$producto] * $unidades;
    $total += $importe;
    $pdf->Cell(90, 8, $t($producto), 1);
    $pdf->Cell(30, 8, $unidades, 1, 0, "R");
    $pdf->Cell(50, 8, number_format($importe, 2, ",", ".") . " EUR", 1, 1, "R");
}
$pdf->SetFont("Arial", "B", 12);
$pdf->Cell(120, 8, "Total", 1);
$pdf->Cell(50, 8, number_format($total, 2, ",", ".") . " EUR", 1, 1, "R");
$pdf->Output("I", "factura.pdf");` } ] },
    { id: 'p7e', t: 'Aules: login con roles, caducidad y recordar usuario', origen: 'Tu ejercicio AULES',
      enun: 'Base de datos ficticia con un alumno y un profesor. Formulario que avisa en rojo del campo vacío, redirección al login si no está registrado, sesión de 5 o 10 minutos según el rol, cabecera con nombre y botón de salir, menú distinto por rol, <code>menu.php</code> protegido y cookie "recordar" de una hora con el usuario (nunca la contraseña).',
      pasos: [ '<code>index.php</code>: formulario, <code>empty()</code> campo a campo con mensaje rojo, comprobación contra el array.', 'Si no existe el usuario: <code>header("Location: ./index.php")</code> y <code>exit</code>.', 'Si existe: <code>crearSesion()</code> del reto y, si marcó recordar, <code>setcookie("recordar", $usuario, time() + 3600)</code>.', '<code>menu.php</code>: <code>sesionActiva()</code> con <code>time()</code>; si no, destruye y redirige.', 'Pinta el menú del rol y el usuario arriba a la derecha.' ],
      archivos: [ { n: 'index.php', code: P`<?php
session_start();
require_once "funciones.php"; // crearSesion() y sesionActiva() del reto

$bd = [
    "alumno" => ["password" => "alumno", "rol" => "ROLE_ALUMNO"],
    "profe"  => ["password" => "profe",  "rol" => "ROLE_PROFE"],
];
$errores = [];
$usuario = $_COOKIE["recordar"] ?? "";

if ($_SERVER["REQUEST_METHOD"] === "POST") {
    $usuario = trim($_POST["usuario"] ?? "");
    $password = $_POST["password"] ?? "";
    if (empty($usuario))  $errores[] = "Falta el usuario";
    if (empty($password)) $errores[] = "Falta la contraseña";

    if (!$errores) {
        if (!isset($bd[$usuario]) || $bd[$usuario]["password"] !== $password) {
            header("Location: ./index.php");
            exit;
        }
        session_regenerate_id(true);
        crearSesion($_SESSION, $usuario, $bd[$usuario]["rol"], time());
        if (isset($_POST["recordar"])) {
            setcookie("recordar", $usuario, time() + 3600);
        }
        header("Location: ./menu.php");
        exit;
    }
}
?>
<!DOCTYPE html>
<html lang="es"><head><meta charset="UTF-8"><title>Aules</title></head>
<body>
<form method="post">
    <label>Usuario <input name="usuario" value="<?= htmlspecialchars($usuario) ?>"></label>
    <label>Contraseña <input type="password" name="password"></label>
    <label><input type="checkbox" name="recordar" <?= $usuario ? "checked" : "" ?>> Recordar usuario</label>
    <button>Entrar</button>
</form>
<?php foreach ($errores as $e): ?><p style="color:red"><?= $e ?></p><?php endforeach; ?>
</body></html>` }, { n: 'menu.php', code: P`<?php
session_start();
require_once "funciones.php";

if (!sesionActiva($_SESSION, time())) {
    $_SESSION = [];
    session_destroy();
    header("Location: ./index.php");
    exit;
}
$menus = [
    "ROLE_ALUMNO" => ["Desarrollo Web en Entorno Servidor", "Desarrollo Web en Entorno Cliente",
                      "Despliegue de Aplicaciones Web", "Diseño de Interfaces Web"],
    "ROLE_PROFE"  => ["Mis grupos", "Calificaciones", "Faltas de asistencia", "Programaciones"],
];
?>
<!DOCTYPE html>
<html lang="es"><head><meta charset="UTF-8"><title>Menú</title>
<style>header { display: flex; justify-content: flex-end; gap: 1rem; }</style></head>
<body>
<header>
    <span><?= htmlspecialchars($_SESSION["usuario"]) ?></span>
    <a href="salir.php">Salir</a>
</header>
<main>
    <ul>
    <?php foreach ($menus[$_SESSION["rol"]] as $opcion): ?>
        <li><?= $opcion ?></li>
    <?php endforeach; ?>
    </ul>
</main>
</body></html>` }, { n: 'salir.php', code: P`<?php
session_start();
$_SESSION = [];
session_destroy();
header("Location: ./index.php");
exit;` } ] },
    { id: 'p7f', t: 'Aules II: funciones.php, roles U y AD', origen: 'Tu ejercicio AULES II',
      enun: 'La versión ordenada: <code>funciones.php</code> con <code>login()</code> y <code>logout()</code>, <code>login.php</code> que valida contraseña y estado, <code>aplicacion.php</code> para rol U, <code>admin.php</code> para rol AD (con "Error: no tienes permisos" si entra otro) y <code>logout.php</code>. Mejora opcional: checkbox "Recordar mi nombre" con cookie.',
      pasos: [ 'Reutiliza la lógica del reto <em>Aules II: validar el login</em>.', 'Centraliza en <code>exigirLogin()</code> la comprobación de cada página privada.', 'Prueba los cuatro usuarios: cris, juan, ana (bloqueada) y admin.', 'Intenta abrir <code>admin.php</code> con cris y <code>aplicacion.php</code> sin sesión.' ],
      archivos: [ { n: 'funciones.php', code: P`<?php
session_start();

function usuarios(): array {
    return [
        ['usuario' => 'cris',  'password' => '1111', 'nombre' => 'Cristina Pérez', 'estado' => 'A', 'rol' => 'U'],
        ['usuario' => 'juan',  'password' => '2222', 'nombre' => 'Juan García',    'estado' => 'A', 'rol' => 'U'],
        ['usuario' => 'ana',   'password' => '333',  'nombre' => 'Ana Fuertes',    'estado' => 'B', 'rol' => 'U'],
        ['usuario' => 'admin', 'password' => '999',  'nombre' => 'Administrador',  'estado' => 'A', 'rol' => 'AD'],
    ];
}

/** Devuelve "" si entra, o el mensaje de error. */
function login(string $usuario, string $password): string {
    foreach (usuarios() as $u) {
        if ($u["usuario"] === $usuario && $u["password"] === $password) {
            if ($u["estado"] !== "A") {
                return "Usuario bloqueado";
            }
            session_regenerate_id(true);
            $_SESSION["usuario"] = $u["usuario"];
            $_SESSION["nombre"] = $u["nombre"];
            $_SESSION["rol"] = $u["rol"];
            return "";
        }
    }
    return "Usuario o contraseña incorrectos";
}

function logout(): void {
    $_SESSION = [];
    session_destroy();
}

function exigirLogin(): void {
    if (!isset($_SESSION["usuario"])) {
        header("Location: login.php");
        exit;
    }
}` }, { n: 'login.php', code: P`<?php
require_once "funciones.php";

$error = "";
$nombre = $_COOKIE["recordar"] ?? "";

if ($_SERVER["REQUEST_METHOD"] === "POST") {
    $nombre = trim($_POST["usuario"] ?? "");
    $error = login($nombre, $_POST["password"] ?? "");
    if ($error === "") {
        if (isset($_POST["recordar"])) {
            setcookie("recordar", $nombre, time() + 30 * 24 * 3600);
        } else {
            setcookie("recordar", "", time() - 3600);
        }
        header("Location: " . ($_SESSION["rol"] === "AD" ? "admin.php" : "aplicacion.php"));
        exit;
    }
}
?>
<!DOCTYPE html>
<html lang="es"><head><meta charset="UTF-8"><title>Entrar</title></head>
<body>
<?php if ($error): ?><p style="color:red"><?= $error ?></p><?php endif; ?>
<form method="post">
    <label>Usuario <input name="usuario" value="<?= htmlspecialchars($nombre) ?>"></label>
    <label>Contraseña <input type="password" name="password"></label>
    <label><input type="checkbox" name="recordar" <?= $nombre ? "checked" : "" ?>> Recordar mi nombre</label>
    <button>Entrar</button>
</form>
</body></html>` }, { n: 'aplicacion.php', code: P`<?php
require_once "funciones.php";
exigirLogin();
?>
<p>Usuario: <?= htmlspecialchars($_SESSION["nombre"]) ?> · <a href="logout.php">Salir</a></p>
<h1>Aplicación</h1>` }, { n: 'admin.php', code: P`<?php
require_once "funciones.php";
exigirLogin();
if ($_SESSION["rol"] !== "AD") {
    exit("Error: no tienes permisos");
}
?>
<p>Usuario: <?= htmlspecialchars($_SESSION["nombre"]) ?> · <a href="logout.php">Salir</a></p>
<h1>Administración</h1>` }, { n: 'logout.php', code: P`<?php
require_once "funciones.php";
logout();
header("Location: login.php");
exit;` } ] }
  ]
});

/* ───────────── M8 ───────────── */
M.push({
  id: 'm8', linea: 'roja', corto: 'Ficheros', t: 'Leer y escribir ficheros',
  ud: 'UD07', semana: 6, horas: 6, guia: '§12 y §9.9',
  meta: 'Guardar datos en ficheros de texto y CSV, leerlos línea a línea y procesar ficheros subidos.',
  teoria: [
    { h: 'Abrir, usar y cerrar', p: '<code>fopen(ruta, modo)</code> devuelve un recurso (o false). Modos: <code>r</code> leer; <code>w</code> escribir desde cero (borra lo que había); <code>a</code> añadir al final; <code>x</code> crear, falla si existe; <code>c</code> escribir sin truncar; con <code>+</code> también leer. Termina con <code>fclose</code>.',
      code: P`<?php
$fp = fopen("/tmp/datos.txt", "w");
fwrite($fp, "Julio\n");
fwrite($fp, "Noguera\n");
fclose($fp);

$fp = fopen("/tmp/datos.txt", "a");
fwrite($fp, "Maestre\n");
fclose($fp);

echo file_get_contents("/tmp/datos.txt");` },
    { h: 'Leer línea a línea', p: 'El bucle de la guía con <code>feof</code> funciona, pero da una vuelta de más con una línea vacía al final del fichero. La forma robusta es leer hasta que <code>fgets</code> devuelva false. Para ficheros pequeños, <code>file()</code> los devuelve como array de líneas.',
      code: P`<?php
file_put_contents("/tmp/notas.csv", "12345678Z, 8, DAW\n20021225R, 6, ASIR\n");

$fp = fopen("/tmp/notas.csv", "r");
while (($linea = fgets($fp)) !== false) {
    echo "Leído: " . trim($linea) . "\n";
}
fclose($fp);

$lineas = file("/tmp/notas.csv", FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES);
echo count($lineas) . " líneas";` },
    { h: 'CSV de verdad', p: '<code>fputcsv($fp, $campos)</code> escribe una línea CSV entrecomillando lo necesario y <code>fgetcsv($fp)</code> la lee ya troceada. Para cadenas sueltas tienes <code>str_getcsv</code>. Elige un separador y respétalo en todo el proyecto.',
      code: P`<?php
$fp = fopen("/tmp/alumnos.csv", "w");
fputcsv($fp, ["12345678Z", 8, "DAW"], escape: "");
fputcsv($fp, ["20021225R", 6.5, "ASIR"], escape: "");
fclose($fp);

$fp = fopen("/tmp/alumnos.csv", "r");
while (($campos = fgetcsv($fp, escape: "")) !== false) {
    echo "$campos[0] tiene un $campos[1] en $campos[2]\n";
}
fclose($fp);` },
    { h: 'Comprobaciones y seguridad', p: 'Antes de leer: <code>file_exists</code>, <code>is_readable</code>. Al subir ficheros: comprueba <code>$_FILES["f"]["error"] === UPLOAD_ERR_OK</code>, el tamaño y la extensión, guarda con un nombre que tú generes (nunca uses tal cual el nombre del usuario en la ruta) y fuera de carpetas ejecutables si puedes. <code>basename()</code> evita rutas como <code>../../</code>.' }
  ],
  trampas: [
    'Abrir con <code>w</code> cuando querías <code>a</code>: borras todo lo anterior.',
    'El bucle con <code>feof</code> procesa una línea vacía extra al final.',
    'No hacer <code>trim</code> a cada línea: el salto <code>\n</code> (o <code>\r\n</code> si viene de Windows) se queda pegado al último campo.',
    'Usar el nombre original del fichero subido como ruta de destino.'
  ],
  quiz: [
    { q: 'Quieres ir añadiendo alumnos a <code>notas.csv</code> sin perder los anteriores. ¿Qué modo usas?', o: ['w', 'a', 'r'], a: 1, why: 'a coloca el puntero al final y crea el fichero si no existe.' },
    { q: '¿Qué imprime?', code: P`<?php
file_put_contents("/tmp/t.txt", "uno\ndos\n");
$n = 0;
$fp = fopen("/tmp/t.txt", "r");
while (!feof($fp)) {
    $l = fgets($fp);
    $n++;
}
echo $n;`, o: ['2', '3'], a: 1, chk: true, why: 'Tras leer la segunda línea, feof aún no es true; la tercera vuelta lee false. Por eso es mejor while (($l = fgets($fp)) !== false).' },
    { q: '¿Qué imprime?', code: P`<?php
$campos = explode(",", "12345678Z, 8, DAW\r\n");
var_dump(trim($campos[2]) === "DAW", $campos[2] === " DAW");`, o: ['bool(true) bool(true)', 'bool(true) bool(false)', 'bool(false) bool(false)'], a: 1, chk: true, why: 'El último campo arrastra el espacio inicial y el salto \\r\\n; solo trim lo deja limpio.' }
  ],
  retos: [
    { id: 'm8r1', t: 'Registrar una línea', dif: 1, origen: 'Ejercicio FICHEROS',
      enun: 'Añade <code>$linea</code> al final del fichero (con salto de línea) y devuelve cuántas líneas no vacías tiene ahora el fichero. Usa <code>fopen</code>, <code>fwrite</code>, <code>fgets</code> y <code>fclose</code>.',
      starter: P`<?php
function registrar(string $ruta, string $linea): int {
    // 1. Abre en modo añadir y escribe
    // 2. Abre en modo lectura y cuenta
}
`,
      tests: [ { c: P`@unlink("/tmp/notas.csv"); echo registrar("/tmp/notas.csv", "12345678Z, 8, DAW");`, e: '1' },
               { c: P`@unlink("/tmp/notas.csv"); registrar("/tmp/notas.csv", "a"); registrar("/tmp/notas.csv", "b"); echo registrar("/tmp/notas.csv", "c");`, e: '3' },
               { c: P`@unlink("/tmp/x.txt"); registrar("/tmp/x.txt", "hola"); echo trim(file_get_contents("/tmp/x.txt"));`, e: 'hola' } ],
      pista: '<code>fwrite($fp, $linea . PHP_EOL)</code>. Para contar: <code>while (($l = fgets($fp)) !== false)</code> y <code>trim($l) !== ""</code>.',
      sol: P`<?php
function registrar(string $ruta, string $linea): int {
    $fp = fopen($ruta, "a");
    fwrite($fp, $linea . PHP_EOL);
    fclose($fp);

    $total = 0;
    $fp = fopen($ruta, "r");
    while (($l = fgets($fp)) !== false) {
        if (trim($l) !== "") {
            $total++;
        }
    }
    fclose($fp);
    return $total;
}
` },
    { id: 'm8r2', t: 'Medias por ciclo', dif: 2, origen: 'Ejercicio FICHEROS',
      enun: 'Recibes el contenido de un CSV con líneas <code>dni, nota, ciclo</code>. Devuelve un array <code>ciclo =&gt; media</code> (2 decimales), con el ciclo en mayúsculas y ordenado por ciclo. Ignora líneas que no tengan 3 campos. Puede venir con saltos de Windows.',
      starter: P`<?php
function mediasPorCiclo(string $csv): array {
    // ...
}
`,
      tests: [ { c: P`$csv = "20021225W, 8, DAW\n12548754C, 7, ASIR\n45785415Z, 5, SMR\n11111111H, 7, daw\n"; foreach (mediasPorCiclo($csv) as $c => $m) echo "$c:$m ";`, e: 'ASIR:7 DAW:7.5 SMR:5' },
               { c: P`$csv = "1, 6, DAW\r\n2, 7, DAW\r\n3, 9, DAW\r\n"; foreach (mediasPorCiclo($csv) as $c => $m) echo "$c:$m ";`, e: 'DAW:7.33' },
               { c: P`$csv = "linea rota\n1, 10, SMR"; foreach (mediasPorCiclo($csv) as $c => $m) echo "$c:$m ";`, e: 'SMR:10' },
               { c: P`echo count(mediasPorCiclo(""));`, e: '0' } ],
      pista: 'Dos arrays acumuladores: <code>$sumas[$ciclo]</code> y <code>$cuentas[$ciclo]</code>. Trocea cada línea con <code>array_map("trim", explode(",", $linea))</code>.',
      sol: P`<?php
function mediasPorCiclo(string $csv): array {
    $sumas = [];
    $cuentas = [];
    foreach (explode("\n", trim($csv)) as $linea) {
        $campos = array_map("trim", explode(",", $linea));
        if (count($campos) !== 3) {
            continue;
        }
        [$dni, $nota, $ciclo] = $campos;
        $ciclo = strtoupper($ciclo);
        $sumas[$ciclo] = ($sumas[$ciclo] ?? 0) + (float)$nota;
        $cuentas[$ciclo] = ($cuentas[$ciclo] ?? 0) + 1;
    }
    $medias = [];
    foreach ($sumas as $ciclo => $suma) {
        $medias[$ciclo] = round($suma / $cuentas[$ciclo], 2);
    }
    ksort($medias);
    return $medias;
}
` },
    { id: 'm8r3', t: 'Validar una línea antes de guardarla', dif: 2, origen: 'Ejercicio FICHEROS',
      enun: 'Una línea es válida si tiene 3 campos, el DNI es correcto (ya tienes <code>dniValido()</code>), la nota es numérica entre 0 y 10 y el ciclo es DAW, DAM, ASIR o SMR (en mayúsculas o minúsculas). Atención: el DNI de ejemplo del enunciado, 20021225W, tiene la letra incorrecta.',
      starter: P`<?php
` + DNI_FN + P`

function lineaValida(string $linea): bool {
    // ...
}
`,
      tests: [ { c: P`var_export(lineaValida("12345678Z, 8, DAW"));`, e: 'true' }, { c: P`var_export(lineaValida("12345678Z,6.5,asir"));`, e: 'true' }, { c: P`var_export(lineaValida("12345678Z, 11, DAW"));`, e: 'false' },
               { c: P`var_export(lineaValida("20021225W, 8, DAW"));`, e: 'false' }, { c: P`var_export(lineaValida("12345678Z, 8, ESO"));`, e: 'false' }, { c: P`var_export(lineaValida("12345678Z, 8"));`, e: 'false' } ],
      pista: '<code>[$dni, $nota, $ciclo] = $campos;</code> y después encadena las condiciones con <code>&amp;&amp;</code>.',
      sol: P`<?php
` + DNI_FN + P`

function lineaValida(string $linea): bool {
    $campos = array_map("trim", explode(",", $linea));
    if (count($campos) !== 3) {
        return false;
    }
    [$dni, $nota, $ciclo] = $campos;
    return dniValido($dni)
        && is_numeric($nota) && $nota >= 0 && $nota <= 10
        && in_array(strtoupper($ciclo), ["DAW", "DAM", "ASIR", "SMR"]);
}
` },
    { id: 'm8r4', t: 'Libro de visitas', dif: 2, nuevo: true,
      enun: '<code>firmar()</code> añade una línea <code>nombre|mensaje</code> al fichero y devuelve true; si nombre o mensaje quedan vacíos tras recortar, no escribe y devuelve false. Cambia por un espacio los saltos de línea y las barras <code>|</code>, que romperían el formato. <code>leerFirmas()</code> devuelve las firmas de la más reciente a la más antigua, cada una como <code>["nombre" =&gt; ..., "mensaje" =&gt; ...]</code>, o un array vacío si el fichero no existe.',
      starter: P`<?php
function firmar(string $ruta, string $nombre, string $mensaje): bool {
    // ...
}

function leerFirmas(string $ruta): array {
    // ...
}
`,
      tests: [ { c: P`@unlink("/tmp/libro.txt"); firmar("/tmp/libro.txt", "Ana", "Hola"); firmar("/tmp/libro.txt", "Luis", "Qué web"); foreach (leerFirmas("/tmp/libro.txt") as $f) echo $f["nombre"], ": ", $f["mensaje"], " / ";`, e: 'Luis: Qué web / Ana: Hola /' },
               { c: P`@unlink("/tmp/libro.txt"); var_export(firmar("/tmp/libro.txt", "  ", "Hola")); var_export(file_exists("/tmp/libro.txt"));`, e: 'falsefalse' },
               { c: P`@unlink("/tmp/libro.txt"); firmar("/tmp/libro.txt", "Eva", "línea1\nlínea2|x"); echo trim(file_get_contents("/tmp/libro.txt"));`, e: 'Eva|línea1 línea2 x' },
               { c: P`echo count(leerFirmas("/tmp/no_existe.txt"));`, e: '0' } ],
      pista: '<code>str_replace(["\r", "\n", "|"], " ", $texto)</code>, <code>file_put_contents(..., FILE_APPEND)</code>, <code>file()</code>, <code>explode("|", $linea, 2)</code> y <code>array_reverse</code>.',
      sol: P`<?php
function firmar(string $ruta, string $nombre, string $mensaje): bool {
    $nombre = trim(str_replace(["\r", "\n", "|"], " ", $nombre));
    $mensaje = trim(str_replace(["\r", "\n", "|"], " ", $mensaje));
    if ($nombre === "" || $mensaje === "") {
        return false;
    }
    file_put_contents($ruta, "$nombre|$mensaje" . PHP_EOL, FILE_APPEND | LOCK_EX);
    return true;
}

function leerFirmas(string $ruta): array {
    if (!file_exists($ruta)) {
        return [];
    }
    $firmas = [];
    foreach (file($ruta, FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES) as $linea) {
        [$nombre, $mensaje] = explode("|", $linea, 2);
        $firmas[] = ["nombre" => $nombre, "mensaje" => $mensaje];
    }
    return array_reverse($firmas);
}
` },
    { id: 'm8r5', t: 'Accesos por hora en un log', dif: 2, nuevo: true,
      enun: 'Cada línea del log tiene la forma <code>2026-12-01 09:15:02 GET /login.php</code>. Devuelve un array <code>hora =&gt; número de accesos</code> ordenado por hora. Ignora las líneas vacías o mal formadas.',
      starter: P`<?php
function accesosPorHora(string $log): array {
    // ...
}
`,
      tests: [ { c: P`$log = "2026-12-01 10:02:11 GET /index.php\n2026-12-01 09:15:02 GET /login.php\n2026-12-01 09:59:59 POST /login.php\n"; foreach (accesosPorHora($log) as $h => $n) echo "$h:$n ";`, e: '09:2 10:1' },
               { c: P`$log = "basura\n\n2026-12-01 23:00:00 GET /\n2026-12-02 23:30:00 GET /\n2026-12-02 00:10:00 GET /"; foreach (accesosPorHora($log) as $h => $n) echo "$h:$n ";`, e: '00:1 23:2' },
               { c: P`echo count(accesosPorHora(""));`, e: '0' } ],
      pista: 'El segundo trozo de <code>explode(" ", $linea)</code> es la hora completa; los dos primeros caracteres, la hora. Ordena con <code>ksort</code>.',
      sol: P`<?php
function accesosPorHora(string $log): array {
    $horas = [];
    foreach (explode("\n", trim($log)) as $linea) {
        $partes = explode(" ", trim($linea));
        if (count($partes) < 2 || !preg_match('/^\d{2}:\d{2}/', $partes[1])) {
            continue;
        }
        $hora = substr($partes[1], 0, 2);
        $horas[$hora] = ($horas[$hora] ?? 0) + 1;
    }
    ksort($horas);
    return $horas;
}
` },
    { id: 'm8r6', t: 'Inventario con stock bajo', dif: 2, nuevo: true,
      enun: 'Lee con <code>fgetcsv</code> un inventario con cabecera <code>producto,stock</code> y devuelve los productos por debajo del mínimo, de menor a mayor stock: <code>"raton (2), teclado (4)"</code>. Si no hay ninguno, <code>"Todo en orden"</code>; si el fichero no existe, <code>"Sin inventario"</code>.',
      starter: P`<?php
function stockBajo(string $ruta, int $minimo): string {
    // Salta la primera fila (cabecera)
}
`,
      tests: [ { c: P`file_put_contents("/tmp/inv.csv", "producto,stock\nteclado,4\nmonitor,12\nraton,2\nwebcam,9\n"); echo stockBajo("/tmp/inv.csv", 5);`, e: 'raton (2), teclado (4)' },
               { c: P`file_put_contents("/tmp/inv.csv", "producto,stock\nteclado,4\nmonitor,12\n"); echo stockBajo("/tmp/inv.csv", 1);`, e: 'Todo en orden' },
               { c: P`echo stockBajo("/tmp/no_hay.csv", 5);`, e: 'Sin inventario' } ],
      pista: 'Llama una vez a <code>fgetcsv</code> antes del bucle para saltar la cabecera. Guarda <code>producto =&gt; stock</code> y ordena con <code>asort</code>. En PHP 8.4 pasa <code>escape: ""</code> a fgetcsv.',
      sol: P`<?php
function stockBajo(string $ruta, int $minimo): string {
    if (!file_exists($ruta)) {
        return "Sin inventario";
    }
    $bajos = [];
    $fp = fopen($ruta, "r");
    fgetcsv($fp, escape: "");
    while (($fila = fgetcsv($fp, escape: "")) !== false) {
        if (count($fila) < 2) {
            continue;
        }
        [$producto, $stock] = $fila;
        if ((int)$stock < $minimo) {
            $bajos[$producto] = (int)$stock;
        }
    }
    fclose($fp);
    if (count($bajos) === 0) {
        return "Todo en orden";
    }
    asort($bajos);
    $partes = [];
    foreach ($bajos as $producto => $stock) {
        $partes[] = "$producto ($stock)";
    }
    return implode(", ", $partes);
}
` }
  ],
  proyectos: [
    { id: 'p8b', t: 'Libro de visitas con paginación', origen: 'Nuevo, propuesto', propuesto: true,
      enun: 'Una página con formulario de firma y la lista de firmas de 5 en 5, la más reciente primero, con enlaces "Anteriores" y "Siguientes" que usan <code>?pagina=2</code>. Reutiliza <code>firmar()</code> y <code>leerFirmas()</code>.',
      pasos: [ 'Lee la página con <code>filter_var($_GET["pagina"] ?? 1, FILTER_VALIDATE_INT)</code> y limita el valor al rango válido.', 'Corta con <code>array_slice($firmas, ($pagina - 1) * 5, 5)</code>.', 'Escapa nombre y mensaje al mostrarlos.', 'Tras firmar, redirige para que recargar no duplique la firma.' ] },
    { id: 'p8c', t: 'Estadísticas de un log de accesos', origen: 'Nuevo, propuesto', propuesto: true,
      enun: 'Sube un fichero de log con el formato del reto, guárdalo con nombre propio y muestra: accesos por hora en una gráfica de barras (Chart.js), las 5 páginas más visitadas y cuántas peticiones fueron POST.',
      pasos: [ 'Valida extensión <code>.log</code> o <code>.txt</code> y tamaño máximo.', 'Usa <code>accesosPorHora()</code> para la gráfica.', 'Para las páginas: el cuarto trozo de cada línea, <code>array_count_values</code> y <code>arsort</code>.', 'Rellena con 0 las horas sin accesos para que la gráfica tenga las 24 barras.' ] },
    { id: 'p8z', t: 'Tu ejercicio original', origen: 'Referencia', nota: true,
      enun: 'Debajo está tu ejercicio de registro de notas resuelto. Intenta hacerlo primero con <code>lineaValida()</code> y <code>mediasPorCiclo()</code>.', pasos: [] },
    { id: 'p8a', t: 'Registro de notas en CSV con gráfica', origen: 'Tu EJERCICIO FICHEROS',
      enun: 'Un formulario guarda en <code>notas.csv</code> el DNI, la nota media y el ciclo. Otro apartado permite subir un CSV, lo lee y muestra la media de cada ciclo con una gráfica de barras de Chart.js.',
      pasos: [ 'Reúne en <code>funciones.php</code>: <code>dniValido()</code>, <code>lineaValida()</code> y <code>mediasPorCiclo()</code> de los retos.', 'Formulario POST: valida, y si es correcto añade la línea con modo <code>a</code>.', 'Formulario de subida con <code>enctype="multipart/form-data"</code>; comprueba error, tamaño y extensión <code>.csv</code>.', 'Mueve el fichero a <code>subidas/</code> con un nombre generado por ti.', 'Calcula las medias y pásalas a JavaScript con <code>json_encode</code> para Chart.js.' ],
      archivos: [ { n: 'notas.php', code: P`<?php
require_once "funciones.php"; // dniValido(), lineaValida(), mediasPorCiclo()

const FICHERO = __DIR__ . "/notas.csv";
$mensaje = "";
$medias = [];

if (isset($_POST["guardar"])) {
    $linea = trim($_POST["dni"] ?? "") . ", " . trim($_POST["nota"] ?? "") . ", " . strtoupper(trim($_POST["ciclo"] ?? ""));
    if (lineaValida($linea)) {
        file_put_contents(FICHERO, $linea . PHP_EOL, FILE_APPEND | LOCK_EX);
        $mensaje = "Guardado: " . htmlspecialchars($linea);
    } else {
        $mensaje = "Revisa el DNI, la nota (0 a 10) y el ciclo.";
    }
}

if (isset($_POST["subir"])) {
    $f = $_FILES["csv"] ?? null;
    $ext = strtolower(pathinfo($f["name"] ?? "", PATHINFO_EXTENSION));
    if (!$f || $f["error"] !== UPLOAD_ERR_OK) {
        $mensaje = "No se ha podido subir el fichero.";
    } elseif ($ext !== "csv" || $f["size"] > 200000) {
        $mensaje = "Sube un .csv de menos de 200 KB.";
    } else {
        $destino = __DIR__ . "/subidas/" . date("Ymd_His") . ".csv";
        move_uploaded_file($f["tmp_name"], $destino);
        $medias = mediasPorCiclo(file_get_contents($destino));
    }
} elseif (file_exists(FICHERO)) {
    $medias = mediasPorCiclo(file_get_contents(FICHERO));
}
?>
<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="UTF-8">
<title>Registro de notas</title>
<script src="https://cdn.jsdelivr.net/npm/chart.js"></script>
</head>
<body>
<h1>Registro de notas</h1>
<?php if ($mensaje): ?><p><?= $mensaje ?></p><?php endif; ?>

<form method="post">
    <input name="dni" placeholder="DNI" required>
    <input name="nota" type="number" min="0" max="10" step="0.01" placeholder="Nota" required>
    <select name="ciclo"><option>DAW</option><option>DAM</option><option>ASIR</option><option>SMR</option></select>
    <button name="guardar">Guardar</button>
</form>

<form method="post" enctype="multipart/form-data">
    <input type="file" name="csv" accept=".csv">
    <button name="subir">Subir y calcular</button>
</form>

<?php if ($medias): ?>
    <table>
    <?php foreach ($medias as $ciclo => $media): ?>
        <tr><td><?= htmlspecialchars($ciclo) ?></td><td><?= $media ?></td></tr>
    <?php endforeach; ?>
    </table>
    <canvas id="grafica" width="500" height="260"></canvas>
    <script>
        new Chart(document.getElementById("grafica"), {
            type: "bar",
            data: {
                labels: <?= json_encode(array_keys($medias)) ?>,
                datasets: [{ label: "Nota media", data: <?= json_encode(array_values($medias)) ?>,
                             backgroundColor: ["#0a5cff", "#e6261f", "#00a05a", "#ffb400"] }]
            },
            options: { scales: { y: { min: 0, max: 10 } } }
        });
    </script>
<?php endif; ?>
</body>
</html>` } ] }
  ]
});

/* ───────────── M9 ───────────── */
M.push({
  id: 'm9', linea: 'verde', corto: 'POO', t: 'Programación orientada a objetos',
  ud: 'UD08', semana: 7, horas: 6, guia: '§14',
  meta: 'Modelar con clases: encapsulación, constructores de PHP 8, estáticos, herencia, abstractas e interfaces.',
  teoria: [
    { h: 'Clase, objeto y $this', p: 'Una clase es la plantilla; <code>new</code> crea un objeto. Con <code>-&gt;</code> accedes a propiedades y métodos, y dentro de la clase usas <code>$this</code>. Una clase por fichero, con el mismo nombre que la clase. Orden recomendado: propiedades, constructor, getters y setters, resto de métodos.',
      code: P`<?php
class Persona {
    private string $nombre;

    public function setNombre(string $nombre): void {
        $this->nombre = $nombre;
    }
    public function getNombre(): string {
        return $this->nombre;
    }
}
$julio = new Persona();
$julio->setNombre("Julio Noguera");
echo $julio->getNombre();` },
    { h: 'Visibilidad y constructor', p: '<code>public</code> se accede desde cualquier sitio; <code>protected</code>, desde la clase y sus hijas; <code>private</code>, solo desde la propia clase. Las propiedades suelen ser privadas o protegidas, con getters y setters públicos. El constructor es <code>__construct</code>; en PHP 8 la <em>promoción de propiedades</em> declara y asigna en una sola línea.',
      code: P`<?php
class Punto {
    public function __construct(
        private float $x = 0.0,
        private float $y = 0.0,
    ) {}
    public function distanciaAlOrigen(): float {
        return sqrt($this->x ** 2 + $this->y ** 2);
    }
}
echo (new Punto(3, 4))->distanciaAlOrigen();` },
    { h: 'Estáticos y constantes de clase', p: 'Lo <code>static</code> pertenece a la clase, no a cada objeto, y se comparte entre todas las instancias. Se accede con <code>::</code>: desde fuera <code>Producto::IVA</code>, desde dentro <code>self::$numProductos</code>.',
      code: P`<?php
class Producto {
    const IVA = 0.21;
    private static int $numProductos = 0;

    public function __construct(private string $codigo) {
        self::$numProductos++;
    }
    public static function total(): int {
        return self::$numProductos;
    }
}
new Producto("PS5");
new Producto("Switch");
echo Producto::total(), " productos, IVA ", Producto::IVA;` },
    { h: 'Herencia y sobrescritura', p: '<code>class Tv extends Producto</code>: la hija hereda lo público y lo protegido. Puede sobrescribir métodos y llamar a la versión del padre con <code>parent::metodo()</code>; en el constructor, <code>parent::__construct(...)</code>. <code>final</code> impide heredar una clase o sobrescribir un método.',
      code: P`<?php
class Producto {
    public function __construct(protected string $codigo) {}
    public function resumen(): string {
        return "Producto " . $this->codigo;
    }
}
class Tv extends Producto {
    public function __construct(string $codigo, private int $pulgadas) {
        parent::__construct($codigo);
    }
    public function resumen(): string {
        return parent::resumen() . " (TV de {$this->pulgadas}\")";
    }
}
echo (new Tv("samsung", 55))->resumen();` },
    { h: 'Abstractas e interfaces', p: 'Una clase <code>abstract</code> no se puede instanciar y obliga a sus hijas a implementar sus métodos abstractos. Una <code>interface</code> es un contrato de métodos públicos; una clase puede implementar varias. Con <code>instanceof</code>, <code>get_class</code>, <code>get_parent_class</code> y <code>method_exists</code> examinas objetos en tiempo de ejecución.',
      code: P`<?php
interface Automovil {
    public function getRuedas(): int;
}
abstract class Vehiculo implements Automovil {
    abstract public function getTipo(): string;
    public function describir(): string {
        return $this->getTipo() . " de " . $this->getRuedas() . " ruedas";
    }
}
class Moto extends Vehiculo {
    public function getTipo(): string { return "Moto"; }
    public function getRuedas(): int { return 2; }
}
$m = new Moto();
echo $m->describir(), "\n";
var_dump($m instanceof Automovil);
echo get_parent_class($m);` }
  ],
  trampas: [
    'Acceder a una propiedad <code>private</code> del padre desde la hija: no existe para ella. Usa <code>protected</code>.',
    'Olvidar <code>parent::__construct()</code> en la hija: las propiedades del padre quedan sin inicializar.',
    'Usar <code>$this</code> dentro de un método <code>static</code>.',
    'Escribir <code>$obj-&gt;$propiedad</code> (con $) cuando quieres <code>$obj-&gt;propiedad</code>.'
  ],
  quiz: [
    { q: '¿Qué imprime?', code: P`<?php
class A {
    private $x = "privada";
    protected $y = "protegida";
}
class B extends A {
    public function ver() {
        return isset($this->x) ? "ve x" : "no ve x";
    }
}
echo (new B())->ver();`, o: ['ve x', 'no ve x'], a: 1, chk: true, why: 'Las propiedades private no son accesibles desde las clases hijas.' },
    { q: '¿Qué imprime?', code: P`<?php
class C {
    public static int $n = 0;
    public function __construct() { self::$n++; }
}
new C(); new C(); new C();
echo C::$n;`, o: ['1', '3', '0'], a: 1, chk: true, why: 'La propiedad estática es una sola para toda la clase.' },
    { q: '¿Qué ocurre con <code>new CocheAbstract()</code> si la clase es <code>abstract</code>?', o: ['Crea un objeto vacío', 'Error: no se pueden instanciar clases abstractas', 'Crea el objeto con métodos sin implementar'], a: 1, why: 'Las abstractas solo sirven como base para heredar.' },
    { q: '¿Cuántas interfaces puede implementar una clase?', o: ['Una', 'Varias', 'Ninguna si ya hereda de otra'], a: 1, why: 'Herencia simple de clases, pero múltiple de interfaces.' }
  ],
  retos: [
    { id: 'm9r1', t: 'Cuenta bancaria', dif: 2,
      enun: 'Crea <code>CuentaBancaria</code> con el titular promovido en el constructor y un saldo privado que empieza en 0. <code>ingresar()</code> y <code>retirar()</code> devuelven false si la cantidad no es positiva o si no hay saldo suficiente. Añade <code>getSaldo()</code>, <code>getTitular()</code> y un contador estático <code>getNumCuentas()</code>.',
      starter: P`<?php
class CuentaBancaria {
    // ...
}
`,
      tests: [ { c: P`$c = new CuentaBancaria("Ana"); $c->ingresar(100); $c->retirar(30); echo $c->getTitular() . ": " . $c->getSaldo();`, e: 'Ana: 70' },
               { c: P`$c = new CuentaBancaria("Luis"); var_export($c->retirar(10));`, e: 'false' },
               { c: P`$c = new CuentaBancaria("Eva"); var_export($c->ingresar(-5)); echo " " . $c->getSaldo();`, e: 'false 0' },
               { c: P`$antes = CuentaBancaria::getNumCuentas(); new CuentaBancaria("X"); new CuentaBancaria("Y"); echo CuentaBancaria::getNumCuentas() - $antes;`, e: '2' },
               { c: P`$c = new CuentaBancaria("Z"); try { $c->saldo = 1000000; echo "pública"; } catch (Error $e) { echo "privada"; }`, e: 'privada' } ],
      pista: '<code>private float $saldo = 0;</code>, <code>private static int $numCuentas = 0;</code> y en el constructor <code>self::$numCuentas++</code>.',
      sol: P`<?php
class CuentaBancaria {
    private float $saldo = 0;
    private static int $numCuentas = 0;

    public function __construct(private string $titular) {
        self::$numCuentas++;
    }

    public function getTitular(): string {
        return $this->titular;
    }

    public function getSaldo(): float {
        return $this->saldo;
    }

    public static function getNumCuentas(): int {
        return self::$numCuentas;
    }

    public function ingresar(float $cantidad): bool {
        if ($cantidad <= 0) {
            return false;
        }
        $this->saldo += $cantidad;
        return true;
    }

    public function retirar(float $cantidad): bool {
        if ($cantidad <= 0 || $cantidad > $this->saldo) {
            return false;
        }
        $this->saldo -= $cantidad;
        return true;
    }
}
` },
    { id: 'm9r2', t: 'Producto y Tv', dif: 2,
      enun: 'Como en §14.6 de la guía: <code>Producto(codigo, precio)</code> con <code>resumen()</code> que devuelve <code>"roomba: 299.9 €"</code>, y <code>Tv</code> que hereda, añade <code>pulgadas</code> y amplía el resumen: <code>"samsung: 499.99 € | TV de 55 pulgadas"</code>.',
      starter: P`<?php
class Producto {
    // ...
}

class Tv extends Producto {
    // ...
}
`,
      tests: [ { c: P`echo (new Producto("roomba", 299.9))->resumen();`, e: 'roomba: 299.9 €' }, { c: P`echo (new Tv("samsung", 499.99, 55))->resumen();`, e: 'samsung: 499.99 € | TV de 55 pulgadas' },
               { c: P`var_export(new Tv("lg", 300, 42) instanceof Producto);`, e: 'true' }, { c: P`echo get_parent_class(new Tv("lg", 300, 42));`, e: 'Producto' } ],
      pista: 'Propiedades <code>protected</code> en el padre; en la hija, <code>parent::__construct($codigo, $precio)</code> y <code>parent::resumen() . " | ..."</code>.',
      sol: P`<?php
class Producto {
    public function __construct(
        protected string $codigo,
        protected float $precio,
    ) {}

    public function resumen(): string {
        return "{$this->codigo}: {$this->precio} €";
    }
}

class Tv extends Producto {
    public function __construct(string $codigo, float $precio, private int $pulgadas) {
        parent::__construct($codigo, $precio);
    }

    public function resumen(): string {
        return parent::resumen() . " | TV de {$this->pulgadas} pulgadas";
    }
}
` },
    { id: 'm9r3', t: 'Interfaz Figura', dif: 2,
      enun: 'Define la interfaz <code>Figura</code> con <code>area(): float</code> y <code>nombre(): string</code>. Implementa <code>Circulo(radio)</code> y <code>Rectangulo(base, altura)</code>, y la función <code>areaTotal(array $figuras)</code> que suma sus áreas redondeando a 2 decimales.',
      starter: P`<?php
interface Figura {
    // ...
}

// class Circulo ...
// class Rectangulo ...

function areaTotal(array $figuras): float {
    // ...
}
`,
      tests: [ { c: P`echo round((new Circulo(1))->area(), 2);`, e: '3.14' }, { c: P`echo areaTotal([new Circulo(2), new Rectangulo(3, 4)]);`, e: '24.57' },
               { c: P`echo (new Rectangulo(2, 5))->nombre();`, e: 'Rectángulo' }, { c: P`var_export(new Circulo(1) instanceof Figura);`, e: 'true' } ],
      pista: 'El área del círculo es <code>M_PI * $radio ** 2</code>. <code>areaTotal</code> no necesita saber qué figura es cada una: ese es el poder de la interfaz.',
      sol: P`<?php
interface Figura {
    public function area(): float;
    public function nombre(): string;
}

class Circulo implements Figura {
    public function __construct(private float $radio) {}
    public function area(): float { return M_PI * $this->radio ** 2; }
    public function nombre(): string { return "Círculo"; }
}

class Rectangulo implements Figura {
    public function __construct(private float $base, private float $altura) {}
    public function area(): float { return $this->base * $this->altura; }
    public function nombre(): string { return "Rectángulo"; }
}

function areaTotal(array $figuras): float {
    $total = 0;
    foreach ($figuras as $figura) {
        $total += $figura->area();
    }
    return round($total, 2);
}
` }
  ],
  proyectos: [
    { id: 'p9a', t: 'Carrito II orientado a objetos', origen: 'Ampliación de tu Carrito II',
      enun: 'Reescribe la lógica del carrito como clases para que la página solo coordine: un <code>Catalogo</code> con los precios y un <code>Carrito</code> que guarda líneas y calcula el total. El objeto se guarda en sesión.',
      pasos: [ 'Un fichero por clase y <code>require_once</code> de ambos antes de <code>session_start()</code> (para poder recuperar el objeto de la sesión).', '<code>Carrito</code> recibe el <code>Catalogo</code> en el constructor.', 'La página hace <code>$_SESSION["carrito"] ??= new Carrito(new Catalogo())</code>.', 'Prueba cada método en el laboratorio antes de llevarlo al servidor.' ],
      archivos: [ { n: 'Catalogo.php', code: P`<?php
class Catalogo {
    private array $precios = ["TV" => 450, "Ratón" => 15.5, "Teclado" => 30, "Monitor" => 180];

    public function existe(string $producto): bool {
        return isset($this->precios[$producto]);
    }
    public function precio(string $producto): float {
        return $this->precios[$producto];
    }
    public function todos(): array {
        return $this->precios;
    }
}` }, { n: 'Carrito.php', code: P`<?php
class Carrito {
    private array $lineas = [];

    public function __construct(private Catalogo $catalogo) {}

    public function comprar(string $producto): void {
        if ($this->catalogo->existe($producto)) {
            $this->lineas[$producto] = ($this->lineas[$producto] ?? 0) + 1;
        }
    }
    public function eliminar(string $producto): void {
        unset($this->lineas[$producto]);
    }
    public function lineas(): array {
        return $this->lineas;
    }
    public function total(): float {
        $total = 0;
        foreach ($this->lineas as $producto => $unidades) {
            $total += $this->catalogo->precio($producto) * $unidades;
        }
        return $total;
    }
}` } ] }
  ]
});

/* ───────────── M10 ───────────── */
M.push({
  id: 'm10', linea: 'verde', corto: 'PDO', t: 'Bases de datos con PDO',
  ud: 'UD09', semana: 8, horas: 10, guia: '§15',
  meta: 'Conectar con MySQL, hacer CRUD con sentencias preparadas y no dejar ni una puerta a la inyección SQL.',
  teoria: [
    { h: 'Por qué PDO', p: 'PDO ofrece la misma API para más de 12 motores (MySQL, PostgreSQL, SQLite...). Si mañana cambias de base de datos, cambias la conexión y poco más. MySQLi solo sirve para MySQL. Ambos admiten sentencias preparadas.' },
    { h: 'Conectar', p: 'El DSN indica motor, base de datos, servidor y juego de caracteres. Con <code>ERRMODE_EXCEPTION</code> cualquier error lanza una <code>PDOException</code> que capturas con try catch. En el Docker LAMP de la guía, el servidor se llama <code>db</code>. Guarda la conexión en un <code>conexion.php</code> y haz <code>require_once</code> donde la necesites.',
      code: P`<?php
$dsn = "mysql:host=db;port=3306;dbname=instituto;charset=utf8mb4";
try {
    $conexion = new PDO($dsn, "test", "test", [
        PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
    ]);
} catch (PDOException $e) {
    exit("Falló la conexión: " . $e->getMessage());
}` },
    { h: 'La inyección SQL', p: 'Si construyes el SQL pegando lo que escribe el usuario, el usuario está escribiendo tu SQL. Con un usuario como <code>\' OR \'1\'=\'1</code> la condición siempre es cierta. Ejecuta el ejemplo para ver la consulta que se construiría.',
      code: P`<?php
$usuario = "' OR '1'='1";
$sql = "SELECT * FROM usuarios WHERE usuario = '$usuario' AND password = '$usuario'";
echo $sql;
// Con exec() o query() esto devolvería TODOS los usuarios.` },
    { h: 'Sentencias preparadas', p: 'Escribe la plantilla con marcadores (<code>?</code> o <code>:nombre</code>), <code>prepare()</code>, asocia valores con <code>bindParam/bindValue</code> o pásalos a <code>execute([...])</code>. Los datos nunca se mezclan con el SQL. <code>lastInsertId()</code> da el id autoincremental creado y <code>rowCount()</code> las filas afectadas por un UPDATE o DELETE.',
      code: P`<?php
$sql = "INSERT INTO notas (dni, nota, ciclo) VALUES (:dni, :nota, :ciclo)";
$sentencia = $conexion->prepare($sql);
$sentencia->execute([
    ":dni" => $_POST["dni"],
    ":nota" => $_POST["nota"],
    ":ciclo" => $_POST["ciclo"],
]);
echo "Creado con id " . $conexion->lastInsertId();

$borrar = $conexion->prepare("DELETE FROM notas WHERE id = :id");
$borrar->execute([":id" => $_GET["id"] ?? 0]);
echo $borrar->rowCount() . " filas borradas";` },
    { h: 'Leer resultados', p: '<code>fetch()</code> devuelve una fila cada vez (o false al acabar) y <code>fetchAll()</code> todas en un array. El modo decide el formato: <code>FETCH_ASSOC</code> (claves con el nombre de columna), <code>FETCH_NUM</code>, <code>FETCH_BOTH</code> (por defecto, las dos) o <code>FETCH_OBJ</code> (objeto, <code>$fila-&gt;nombre</code>). En un <code>LIKE</code>, los <code>%</code> van en el valor, no en la plantilla. Y lo que sale de la base de datos también se escapa al mostrarlo.',
      code: P`<?php
$texto = $_GET["q"] ?? "";
$s = $conexion->prepare("SELECT dni, nota, ciclo FROM notas WHERE ciclo LIKE :ciclo ORDER BY nota DESC");
$s->execute([":ciclo" => "%" . $texto . "%"]);
foreach ($s->fetchAll(PDO::FETCH_ASSOC) as $fila) {
    echo htmlspecialchars($fila["dni"]) . ": " . $fila["nota"] . "<br>";
}` },
    { h: 'Cómo practicarás aquí', p: 'El PHP de esta página no tiene servidor MySQL, así que los retos de este módulo se corrigen <strong>revisando tu código</strong>: el corrector comprueba que usas prepare, marcadores, execute y el resto de buenas prácticas, y que no queda ninguna variable pegada dentro del SQL. El proyecto final lleva tu aplicación de notas a MySQL en tu Docker LAMP.' }
  ],
  trampas: [
    'Concatenar variables dentro del SQL, aunque "vengan validadas".',
    'Poner <code>\'%:texto%\'</code> en la plantilla: el marcador entre comillas deja de ser un marcador.',
    'Olvidar <code>ERRMODE_EXCEPTION</code> (en PHP 8 ya es el valor por defecto, pero decláralo) y no enterarte de los errores.',
    'Mostrar los datos de la base de datos sin <code>htmlspecialchars</code>: el XSS también se almacena.'
  ],
  quiz: [
    { q: '¿Qué imprime?', code: P`<?php
$u = "' OR '1'='1";
echo "WHERE usuario = '$u'";`, o: ["WHERE usuario = '' OR '1'='1'", "WHERE usuario = '\\' OR \\'1\\'=\\'1'", 'Error de sintaxis'], a: 0, chk: true, why: 'La comilla del usuario cierra la tuya y lo demás pasa a ser SQL: la condición siempre es cierta.' },
    { q: '¿Qué devuelve <code>lastInsertId()</code>?', o: ['El número de filas insertadas', 'El id autoincremental de la última fila insertada', 'true o false'], a: 1, why: 'Para filas afectadas se usa rowCount().' },
    { q: '¿Cuál es la forma correcta de buscar por nombre parcial?', o: ["LIKE '%:nombre%'", 'LIKE :nombre, con $valor = "%" . $texto . "%"', "LIKE '%$texto%'"], a: 1, why: 'Los comodines forman parte del valor; el marcador va solo, sin comillas.' },
    { q: 'Con <code>PDO::FETCH_OBJ</code>, ¿cómo lees la columna email?', o: ['$fila["email"]', '$fila->email', '$fila[1]'], a: 1, why: 'Cada fila es un objeto con una propiedad por columna.' }
  ],
  retos: [
    { id: 'm10r1', t: 'Conexión robusta', dif: 1, modo: 'patron',
      enun: 'Escribe la conexión a la base <code>instituto</code> del Docker LAMP (servidor <code>db</code>, usuario y contraseña <code>test</code>) con charset utf8mb4, modo de errores por excepción y captura de <code>PDOException</code>.',
      starter: P`<?php
// conexion.php
`,
      checks: [ { re: P`new\s+PDO\s*\(`, msg: 'Crea el objeto con new PDO(...)' }, { re: P`mysql:[^"']*host=db`, msg: 'El DSN debe apuntar a host=db' }, { re: P`dbname=instituto`, msg: 'El DSN debe incluir dbname=instituto' },
                { re: P`charset=utf8mb4`, msg: 'Añade charset=utf8mb4 al DSN' }, { re: P`ERRMODE_EXCEPTION`, msg: 'Activa PDO::ERRMODE_EXCEPTION' }, { re: P`catch\s*\(\s*\\?PDOException`, msg: 'Captura PDOException con try catch' } ],
      pista: 'Mira el ejemplo de la teoría: puedes pasar las opciones como cuarto argumento del constructor o con setAttribute.',
      sol: P`<?php
// conexion.php
$dsn = "mysql:host=db;port=3306;dbname=instituto;charset=utf8mb4";
try {
    $conexion = new PDO($dsn, "test", "test");
    $conexion->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
} catch (PDOException $e) {
    exit("Falló la conexión: " . $e->getMessage());
}
` },
    { id: 'm10r2', t: 'Arregla el INSERT inseguro', dif: 2, modo: 'patron',
      enun: 'Este código guarda una nota pegando los datos del formulario en el SQL. Reescríbelo con una sentencia preparada, sin ninguna variable dentro de la cadena SQL, y muestra el id generado.',
      starter: P`<?php
require_once "conexion.php";

$dni = $_POST["dni"];
$nota = $_POST["nota"];
$ciclo = $_POST["ciclo"];

$sql = "INSERT INTO notas (dni, nota, ciclo) VALUES ('$dni', $nota, '$ciclo')";
$conexion->exec($sql);
echo "Guardado con id " . $conexion->lastInsertId();
`,
      checks: [ { re: P`->\s*prepare\s*\(`, msg: 'Usa $conexion->prepare()' }, { re: P`VALUES\s*\(\s*(:\w+|\?)\s*,\s*(:\w+|\?)\s*,\s*(:\w+|\?)\s*\)`, msg: 'Los tres valores deben ser marcadores (:dni o ?)' },
                { re: P`->\s*execute\s*\(`, msg: 'Ejecuta con execute()' }, { re: P`->\s*exec\s*\(`, msg: 'Quita exec(): ejecuta SQL sin preparar', no: true },
                { re: P`["'][^"']*(SELECT|INSERT|UPDATE|DELETE)[^"']*\$\w+`, msg: 'No puede quedar ninguna variable dentro del texto SQL', no: true }, { re: P`lastInsertId\s*\(`, msg: 'Muestra el id con lastInsertId()' } ],
      pista: '<code>VALUES (:dni, :nota, :ciclo)</code> y después <code>execute([":dni" =&gt; $dni, ...])</code>.',
      sol: P`<?php
require_once "conexion.php";

$sql = "INSERT INTO notas (dni, nota, ciclo) VALUES (:dni, :nota, :ciclo)";
$sentencia = $conexion->prepare($sql);
$sentencia->execute([
    ":dni" => $_POST["dni"] ?? "",
    ":nota" => $_POST["nota"] ?? 0,
    ":ciclo" => $_POST["ciclo"] ?? "",
]);
echo "Guardado con id " . $conexion->lastInsertId();
` },
    { id: 'm10r3', t: 'Buscador con LIKE', dif: 2, modo: 'patron',
      enun: 'Busca en la tabla <code>alumnos</code> los que tienen un nombre que contiene <code>$_GET["q"]</code> (vacío si no llega), y muestra nombre y email de cada uno con <code>FETCH_ASSOC</code>, escapados.',
      starter: P`<?php
require_once "conexion.php";

$texto = // ...
`,
      checks: [ { re: P`\$_GET\s*\[\s*["']q["']\s*\]\s*\?\?`, msg: 'Lee $_GET["q"] con ?? y un valor por defecto' }, { re: P`->\s*prepare\s*\(`, msg: 'Usa prepare()' },
                { re: P`LIKE\s+(:\w+|\?)`, msg: 'Pon el marcador solo, sin comillas: LIKE :nombre' }, { re: P`["']%["']\s*\.|\.\s*["']%["']|"%\{?\$\w+\}?%"`, msg: 'Añade los % al valor en PHP' },
                { re: P`FETCH_ASSOC`, msg: 'Usa PDO::FETCH_ASSOC' }, { re: P`htmlspecialchars\s*\(`, msg: 'Escapa la salida con htmlspecialchars()' },
                { re: P`LIKE\s*["']?%`, msg: 'No pongas % en la plantilla SQL', no: true } ],
      pista: '<code>$s->execute([":nombre" =&gt; "%" . $texto . "%"]);</code>',
      sol: P`<?php
require_once "conexion.php";

$texto = $_GET["q"] ?? "";
$sentencia = $conexion->prepare("SELECT nombre, email FROM alumnos WHERE nombre LIKE :nombre");
$sentencia->execute([":nombre" => "%" . $texto . "%"]);

foreach ($sentencia->fetchAll(PDO::FETCH_ASSOC) as $fila) {
    echo htmlspecialchars($fila["nombre"]) . " (" . htmlspecialchars($fila["email"]) . ")<br>";
}
` },
    { id: 'm10r4', t: 'Actualizar y contar filas', dif: 2, modo: 'patron',
      enun: 'Cambia la nota del alumno cuyo id llega por <code>$_GET["id"]</code> (0 si no llega) al valor de <code>$_POST["nota"]</code>, con marcadores con nombre, y muestra cuántas filas se modificaron. Envuelve la operación en try catch.',
      starter: P`<?php
require_once "conexion.php";
`,
      checks: [ { re: P`UPDATE\s+\w+\s+SET\s+nota\s*=\s*:\w+\s+WHERE\s+id\s*=\s*:\w+`, msg: 'Plantilla: UPDATE tabla SET nota = :nota WHERE id = :id' }, { re: P`\$_GET\s*\[\s*["']id["']\s*\]\s*\?\?\s*0`, msg: 'Lee el id con $_GET["id"] ?? 0' },
                { re: P`->\s*prepare\s*\(`, msg: 'Usa prepare()' }, { re: P`->\s*(execute|bindParam|bindValue)\s*\(`, msg: 'Asocia valores y ejecuta' }, { re: P`rowCount\s*\(`, msg: 'Muestra rowCount()' },
                { re: P`try\s*\{[\s\S]*catch\s*\(\s*\\?PDOException`, msg: 'Captura PDOException' } ],
      pista: 'Si <code>rowCount()</code> devuelve 0, puede que el id no exista o que la nota ya tuviera ese valor.',
      sol: P`<?php
require_once "conexion.php";

$id = $_GET["id"] ?? 0;
$nota = $_POST["nota"] ?? 0;
try {
    $sentencia = $conexion->prepare("UPDATE notas SET nota = :nota WHERE id = :id");
    $sentencia->bindParam(":nota", $nota);
    $sentencia->bindParam(":id", $id);
    $sentencia->execute();
    echo $sentencia->rowCount() . " fila(s) actualizada(s)";
} catch (PDOException $e) {
    echo "No se pudo actualizar: " . $e->getMessage();
}
` }
  ],
  proyectos: [
    { id: 'p10a', t: 'Notas en MySQL: CRUD completo', origen: 'Evolución de tu ejercicio de ficheros',
      enun: 'Lleva el registro de notas del módulo 8 a una tabla MySQL: alta con validación, listado con medias por ciclo calculadas en SQL, borrado y edición. Cierra el bloque I con todo lo aprendido: formularios, validación, funciones, PDO y escape de salida.',
      pasos: [ 'Crea la tabla con el SQL de abajo desde phpMyAdmin o el cliente de tu Docker.', '<code>conexion.php</code> del reto 1.', 'Alta: valida con <code>lineaValida()</code> y usa el INSERT preparado del reto 2.', 'Medias: <code>SELECT ciclo, ROUND(AVG(nota), 2) AS media FROM notas GROUP BY ciclo</code>.', 'Borrar: formulario POST con el id y DELETE preparado; muestra rowCount.' ],
      archivos: [ { n: 'notas.sql', code: P`CREATE TABLE notas (
    id INT AUTO_INCREMENT PRIMARY KEY,
    dni CHAR(9) NOT NULL,
    nota DECIMAL(4,2) NOT NULL,
    ciclo VARCHAR(4) NOT NULL,
    creado TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);` }, { n: 'index.php', code: P`<?php
require_once "conexion.php";
require_once "funciones.php"; // lineaValida()

$mensaje = "";
if (isset($_POST["guardar"])) {
    $linea = trim($_POST["dni"] ?? "") . ", " . trim($_POST["nota"] ?? "") . ", " . trim($_POST["ciclo"] ?? "");
    if (lineaValida($linea)) {
        $s = $conexion->prepare("INSERT INTO notas (dni, nota, ciclo) VALUES (:dni, :nota, :ciclo)");
        $s->execute([":dni" => strtoupper(trim($_POST["dni"])), ":nota" => $_POST["nota"], ":ciclo" => strtoupper($_POST["ciclo"])]);
        $mensaje = "Guardado con id " . $conexion->lastInsertId();
    } else {
        $mensaje = "Datos no válidos";
    }
}
if (isset($_POST["borrar"])) {
    $s = $conexion->prepare("DELETE FROM notas WHERE id = :id");
    $s->execute([":id" => $_POST["borrar"]]);
    $mensaje = $s->rowCount() . " registro borrado";
}
$notas = $conexion->query("SELECT id, dni, nota, ciclo FROM notas ORDER BY ciclo, nota DESC")->fetchAll(PDO::FETCH_ASSOC);
$medias = $conexion->query("SELECT ciclo, ROUND(AVG(nota), 2) AS media FROM notas GROUP BY ciclo ORDER BY ciclo")->fetchAll(PDO::FETCH_ASSOC);
?>
<!DOCTYPE html>
<html lang="es"><head><meta charset="UTF-8"><title>Notas</title></head>
<body>
<p><?= htmlspecialchars($mensaje) ?></p>
<form method="post">
    <input name="dni" placeholder="DNI"> <input name="nota" placeholder="Nota"> <input name="ciclo" placeholder="Ciclo">
    <button name="guardar">Guardar</button>
</form>
<form method="post">
<table>
<?php foreach ($notas as $n): ?>
    <tr><td><?= htmlspecialchars($n["dni"]) ?></td><td><?= $n["nota"] ?></td><td><?= htmlspecialchars($n["ciclo"]) ?></td>
        <td><button name="borrar" value="<?= $n["id"] ?>">Borrar</button></td></tr>
<?php endforeach; ?>
</table>
</form>
<h2>Medias</h2>
<?php foreach ($medias as $m): ?>
    <p><?= htmlspecialchars($m["ciclo"]) ?>: <?= $m["media"] ?></p>
<?php endforeach; ?>
</body></html>` } ] }
  ]
});

window.CURSO = { modulos: M };
})();
