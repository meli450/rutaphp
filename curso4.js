/* Estación 11: preparación de la prueba práctica.
   Patrón extraído de los exámenes "ex_php_des" y "ex_des_sintaxis". Todos los ejercicios son variantes inventadas;
   los nombres de alumnos son ficticios. */
(() => {
const P = String.raw;

const TILDES = P`function quitarTildes(string $s): string {
    return strtr($s, ["á" => "a", "é" => "e", "í" => "i", "ó" => "o", "ú" => "u", "ü" => "u", "ñ" => "n"]);
}`;
const EMAIL = TILDES + P`

function emailAlumno(string $nombreCompleto, string $dominio = "alu.edu.gva.es"): string {
    $partes = preg_split('/\s+/', trim(mb_strtolower($nombreCompleto)));
    if (count($partes) < 2) {
        return "";
    }
    $apellidos = count($partes) >= 3 ? array_slice($partes, -2) : array_slice($partes, -1);
    $inicial = mb_substr($partes[0], 0, 1);
    return quitarTildes($inicial . "." . implode("", $apellidos)) . "@" . $dominio;
}`;
const DOC = P`function documentoValido(string $doc): bool {
    $doc = strtoupper(trim($doc));
    if (strlen($doc) !== 9) {
        return false;
    }
    $doc = strtr($doc[0], "XYZ", "012") . substr($doc, 1);
    $numero = substr($doc, 0, 8);
    return ctype_digit($numero) && "TRWAGMYFPDXBNJZSQVHLCKE"[(int)$numero % 23] === $doc[8];
}`;
const MAPA = P`$t = [[0, 0, 3, 0], [0, 1, 0, 0], [0, 0, 0, 4], [2, 0, 0, 0]];`;
const TIRADAS = P`$tiradas = [3, 1, 6, 6, 2, 3, 6, 4, 1, 6, 5, 6];`;

const filas = d => [...d.querySelectorAll('.barra')];
const tx = el => el.textContent.replace(/\s+/g, ' ').trim();

window.CURSO.modulos.push({
  id: 'm11', linea: 'ambar', corto: 'Examen', t: 'Preparación de la prueba práctica',
  ud: 'Bloque I', semana: 6, horas: 8, guia: 'exámenes de prácticas',
  meta: 'Lo que piden tus exámenes: juegos con estado en sesión, botones por celda, aleatoriedad, nombres con tildes, ficheros con formato y dibujos validados. Con un simulacro de 4 ejercicios al estilo real.',
  teoria: [
    { h: 'Cómo son tus exámenes', p: 'Los dos exámenes que has subido siguen el mismo molde: <strong>4 ejercicios de 2 a 3 puntos</strong>, y casi siempre de estos tipos:<br>• <strong>Juego con estado</strong> (3 puntos): carrera del caballo, tragaperras, ruleta, hundir la flota. Necesitas sesión, varios botones, números aleatorios, un tablero o circuito pintado con bucles y un botón de reiniciar.<br>• <strong>Texto y ficheros</strong> (2 puntos): leer <code>datos.ex</code> y generar <code>emails.jul</code>, o guardar registros en <code>registro.ex</code> con un formato exacto. La trampa está en los nombres compuestos, los apellidos únicos y las tildes. Además se valora la calidad del código.<br>• <strong>Dibujo validado</strong> (2 o 2,5 puntos): una cruz de tamaño y color elegidos, o una gráfica de barras con los resultados de un dado. Hay que validar el campo (vacío o fuera de rango) y pintar con bucles.<br>Estrategia: lee los cuatro, empieza por el que veas más claro, separa la lógica en funciones pequeñas (lo que practicas aquí), valida siempre las entradas y deja el botón de reiniciar funcionando desde el principio.' },
    { h: 'Esqueleto de un juego con sesión', noProbar: true, p: 'Todos los juegos se escriben igual: arrancar la sesión, inicializar el estado si no existe, procesar el botón pulsado, y pintar. Los botones comparten <code>name</code> y se distinguen por <code>value</code>. Tras procesar un POST conviene redirigir a la misma página (patrón POST, redirección, GET) para que recargar con F5 no repita la jugada.',
      code: P`<?php
session_start();

// 1. Estado inicial (solo la primera vez o tras reiniciar)
if (!isset($_SESSION["posicion"]) || isset($_POST["reset"])) {
    $_SESSION["posicion"] = 0;
    $_SESSION["mensaje"] = "";
}

// 2. Procesar la acción
if (isset($_POST["correr"]) && $_SESSION["posicion"] < 19) {
    $salto = rand(1, 4);
    $_SESSION["posicion"] = min(19, $_SESSION["posicion"] + $salto);
    $_SESSION["mensaje"] = "Has saltado: $salto";
}
if ($_SERVER["REQUEST_METHOD"] === "POST") {
    header("Location: " . $_SERVER["PHP_SELF"]);   // evita repetir la jugada con F5
    exit;
}

// 3. Pintar
echo "<h2>" . $_SESSION["mensaje"] . "</h2><table border='1'><tr>";
for ($i = 0; $i < 20; $i++) {
    echo "<td style='width:30px;height:30px'>" . ($i === $_SESSION["posicion"] ? "&#9816;" : "") . "</td>";
}
echo "</tr></table>";
if ($_SESSION["posicion"] === 19) echo "<h2 style='color:green'>¡HAS GANADO!</h2>";
?>
<form method="post">
    <button name="correr">Correr</button>
    <button name="reset">Reiniciar</button>
</form>` },
    { h: 'Un botón por casilla y formularios en línea', noProbar: true, p: 'Para tableros (hundir la flota, buscaminas) cada casilla es un botón que envía su <strong>posición</strong>, no su contenido: <code>value="3-5"</code>, y en PHP <code>[$f, $c] = explode("-", $_POST["disparo"])</code>. El contenido real queda oculto en la sesión. Como un formulario es un bloque, si quieres varios en la misma línea usa <code>style="display:inline-block; margin:2px"</code>, como sugiere tu examen.',
      code: P`<form method="post">
<table>
<?php for ($f = 0; $f < 8; $f++): ?>
    <tr>
    <?php for ($c = 0; $c < 8; $c++): ?>
        <td>
        <?php if (in_array("$f-$c", $_SESSION["disparos"])): ?>
            <?= $_SESSION["tablero"][$f][$c] > 0 ? "&#128165;" : "~" ?>
        <?php else: ?>
            <button name="disparo" value="<?= "$f-$c" ?>">X</button>
        <?php endif; ?>
        </td>
    <?php endfor; ?>
    </tr>
<?php endfor; ?>
</table>
</form>

<form method="post" style="display:inline-block; margin:2px"><button name="jugar">Jugar</button></form>
<form method="post" style="display:inline-block; margin:2px"><button name="reset">Reiniciar</button></form>` },
    { h: 'Aleatoriedad', p: '<code>rand(1, 6)</code> o <code>random_int(1, 6)</code> (más segura) dan un entero entre dos valores, ambos incluidos. <code>array_rand($array)</code> devuelve una <strong>clave</strong> al azar, no un valor. <code>shuffle()</code> desordena un array, <code>range(1, 36)</code> crea uno con una secuencia y <code>array_fill(1, 6, 0)</code> uno de contadores. Truco para probar: escribe funciones que reciban la tirada como parámetro y llama a <code>rand</code> solo en la página. Así puedes comprobarlas con valores fijos, como en los retos de esta estación.',
      code: P`<?php
$frutas = ["fresa", "uva", "limón", "cereza"];
$jugada = [];
for ($i = 0; $i < 3; $i++) {
    $jugada[] = $frutas[array_rand($frutas)];
}
echo implode(" | ", $jugada), "\n";
echo count(array_unique($jugada)) === 1 ? "¡Premio!" : "Sigue probando", "\n";

$veces = array_fill(1, 6, 0);
for ($i = 0; $i < 20; $i++) {
    $veces[random_int(1, 6)]++;
}
print_r($veces);
$bombo = range(1, 36);
shuffle($bombo);
echo "Primeras bolas: ", implode(", ", array_slice($bombo, 0, 5));` },
    { h: 'Texto con tildes: las funciones mb_', p: 'En UTF-8 la á, la é o la ñ ocupan 2 bytes. Las funciones clásicas trabajan por bytes: <code>strtolower("ÁNGEL")</code> deja la Á en mayúscula, <code>$s[0]</code> de "Ángela" te da medio carácter y <code>strlen("año")</code> vale 4. Para nombres reales usa las versiones multibyte: <code>mb_strtolower</code>, <code>mb_strtoupper</code>, <code>mb_substr</code>, <code>mb_strlen</code> y <code>mb_str_split</code>. Para quitar tildes, <code>strtr</code> con un array de cambios. Aquí las funciones mb_ básicas están emuladas; en tu Docker vienen con la extensión mbstring.',
      code: P`<?php
$nombre = "ÁNGELA PEÑA";
echo strtolower($nombre), "\n";          // la Á y la Ñ no cambian
echo mb_strtolower($nombre), "\n";       // ángela peña
echo strlen("Peña"), " bytes, ", mb_strlen("Peña"), " letras\n";
echo mb_substr("Ángela", 0, 1), "\n";    // Á entera
echo strtr("ángela peña", ["á" => "a", "ñ" => "n"]);` },
    { h: 'Leer y generar ficheros de texto', p: '<code>file($ruta, FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES)</code> lee un fichero en un array de líneas limpias: es la forma más corta de procesar <code>datos.ex</code>. Para escribir el resultado, junta las líneas con <code>implode(PHP_EOL, $lineas)</code> y guárdalas con <code>file_put_contents</code> (añade <code>FILE_APPEND</code> si quieres ir sumando registros). La extensión del fichero (.ex, .jul) da igual: es texto plano.',
      code: P`<?php
file_put_contents("/tmp/datos.ex", "LUCÍA FERRER\n\nMARCOS IBÁÑEZ SOLER\n");
$lineas = file("/tmp/datos.ex", FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES);
print_r($lineas);

$salida = array_map(fn($l) => mb_strtolower($l), $lineas);
file_put_contents("/tmp/emails.jul", implode(PHP_EOL, $salida) . PHP_EOL);
echo file_get_contents("/tmp/emails.jul");

file_put_contents("/tmp/registro.ex", "otra línea" . PHP_EOL, FILE_APPEND);` },
    { h: 'Validar el tamaño, el color y redirigir', noProbar: true, p: 'Un <code>&lt;input type="number"&gt;</code> llega como string y puede venir vacío: valídalo con <code>filter_var</code> y rango. Un <code>&lt;input type="color"&gt;</code> llega como <code>#rrggbb</code>: compruébalo antes de meterlo en un <code>style</code>. Para mandar al usuario a otra página (has ganado), <code>header("Location: premio.php")</code> y <code>exit</code>, antes de cualquier salida. Los símbolos se pintan con entidades HTML: <code>&amp;#9816;</code> es ♘ y <code>&amp;#9679;</code> es ●.',
      code: P`<?php
$tam = filter_var($_GET["tam"] ?? "", FILTER_VALIDATE_INT, ["options" => ["min_range" => 1, "max_range" => 25]]);
$color = $_GET["color"] ?? "#ff0000";
if (!preg_match('/^#[0-9a-f]{6}$/i', $color)) {
    $color = "#ff0000";
}
if ($tam === false) {
    echo "<p style='color:red'>El tamaño debe estar entre 1 y 25</p>";
} else {
    // ... pintar con dos bucles usando $tam y $color
}

if ($ganado) {
    header("Location: premio.php");
    exit;
}` },
    { h: 'DNI y NIE', p: 'Un NIE empieza por X, Y o Z. Para comprobar su letra se cambia esa primera letra por 0, 1 o 2 y se valida como un DNI de 8 cifras. Con <code>strtr($doc[0], "XYZ", "012")</code> haces el cambio en una línea.',
      code: P`<?php
` + DOC + P`

foreach (["12345678Z", "X1234567L", "Y1234567X", "Z1234567A"] as $d) {
    echo $d, ": ", documentoValido($d) ? "válido" : "no válido", "\n";
}` }
  ],
  trampas: [
    'Pintar el contenido de la casilla en el <code>value</code> del botón: se ve en el código fuente y te lo cuentan como hacer trampa. Envía la posición.',
    'Llamar a <code>rand</code> al cargar la página: cada recarga cambia el resultado. Genera solo cuando se pulsa el botón y guárdalo en sesión.',
    'Olvidar el reinicio o dejar que el juego siga tras terminar (más monedas de las que hay, disparos sin torpedos).',
    'Usar <code>strtolower</code> o <code>$nombre[0]</code> con nombres con tildes.',
    'Dar por hecho que todos tienen nombre y dos apellidos. Prueba con un apellido y con nombres compuestos.',
    'Escribir el fichero con <code>"\\n"</code> dentro de comillas simples: se escribe la barra y la n.'
  ],
  quiz: [
    { q: '¿Qué imprime?', code: P`<?php
echo strtolower("ÁNGEL");`, o: ['ángel', 'Ángel', 'ÁNGEL'], a: 1, chk: true, why: 'strtolower solo cambia letras ASCII; la Á son dos bytes que no toca. Usa mb_strtolower.' },
    { q: '¿Qué imprime?', code: P`<?php
$v = array_fill(1, 3, 0);
$v[2]++;
$v[2]++;
echo implode(",", $v), " ", array_key_first($v);`, o: ['0,2,0 1', '0,0,2 0', '2,0,0 1'], a: 0, chk: true, why: 'array_fill(1, 3, 0) crea las claves 1, 2 y 3. Ideal para contar las caras de un dado.' },
    { q: 'En hundir la flota, ¿qué debe enviar el botón de cada casilla?', o: ['El valor del barco que hay en ella', 'Su posición, por ejemplo value="3-5"', 'Nada: se calcula con JavaScript'], a: 1, why: 'El tablero real vive en la sesión; el botón solo dice dónde disparas.' },
    { q: '¿Para qué sirve redirigir a la misma página después de procesar un POST?', o: ['Para que la página cargue más rápido', 'Para que al pulsar F5 no se repita la última jugada', 'Para borrar la sesión'], a: 1, why: 'Tras la redirección la página se carga por GET, y recargarla no reenvía el formulario.' },
    { q: '¿Qué devuelve <code>array_rand(["fresa", "uva", "limón"])</code>?', o: ['Una fruta al azar', 'Una clave al azar: 0, 1 o 2', 'El array desordenado'], a: 1, why: 'array_rand devuelve claves. La fruta es $frutas[array_rand($frutas)].' }
  ],
  retos: [
    { id: 'm11r1', t: 'Correos sin tildes', dif: 2, nuevo: true, grupo: 'texto', origen: 'Importación de emails (examen)',
      enun: 'Genera el correo de un alumno a partir de su nombre completo en mayúsculas: inicial del nombre, un punto, los apellidos pegados, todo en minúsculas y <strong>sin tildes ni eñes</strong> (los servidores de correo no las aceptan). Si tiene 3 o más palabras, las dos últimas son los apellidos; si tiene 2, la última. Con una sola palabra, devuelve cadena vacía. <code>"BENITO PÉREZ GALDÓS"</code> pasa a <code>"b.perezgaldos@alu.edu.gva.es"</code>.',
      starter: P`<?php
` + TILDES + P`

function emailAlumno(string $nombreCompleto, string $dominio = "alu.edu.gva.es"): string {
    // mb_strtolower, preg_split('/\s+/', ...), array_slice, mb_substr
}
`,
      tests: [ { c: P`echo emailAlumno("BENITO PÉREZ GALDÓS");`, e: 'b.perezgaldos@alu.edu.gva.es' }, { c: P`echo emailAlumno("JOSÉ MARÍA PEÑA ÚBEDA");`, e: 'j.penaubeda@alu.edu.gva.es' },
               { c: P`echo emailAlumno("ÁNGELA RUIZ");`, e: 'a.ruiz@alu.edu.gva.es' }, { c: P`echo emailAlumno("  luna   ESTÉVEZ ", "iesfsl.org");`, e: 'l.estevez@iesfsl.org' }, { c: P`echo "[" . emailAlumno("PEDRO") . "]";`, e: '[]' } ],
      pista: 'Pasa a minúsculas con <code>mb_strtolower</code> antes de quitar tildes. La inicial de "ángela" con <code>$s[0]</code> sería medio carácter: usa <code>mb_substr($s, 0, 1)</code>.',
      sol: P`<?php
` + EMAIL + `
` },
    { id: 'm11r2', t: 'Del fichero de nombres al de correos', dif: 2, nuevo: true, grupo: 'texto', origen: 'Importación de emails (examen)',
      enun: 'Lee el fichero <code>$origen</code> (un nombre por línea, puede haber líneas vacías), genera el correo de cada alumno con <code>emailAlumno()</code> (ya la tienes) y escríbelos en <code>$destino</code> uno debajo de otro, sobrescribiendo lo que hubiera. Salta los nombres que no generen correo. Devuelve cuántos correos has escrito, o -1 si el fichero de origen no existe.',
      starter: P`<?php
` + EMAIL + P`

function exportarEmails(string $origen, string $destino): int {
    // ...
}
`,
      tests: [ { c: P`file_put_contents("/tmp/nombres.ex", "BENITO PÉREZ GALDÓS\n\nÁNGELA RUIZ\nPEDRO\n"); echo exportarEmails("/tmp/nombres.ex", "/tmp/emails.jul"), "|", trim(file_get_contents("/tmp/emails.jul"));`, e: '2|b.perezgaldos@alu.edu.gva.es\na.ruiz@alu.edu.gva.es' },
               { c: P`file_put_contents("/tmp/emails.jul", "viejo"); file_put_contents("/tmp/n2.ex", "LUCÍA FERRER"); exportarEmails("/tmp/n2.ex", "/tmp/emails.jul"); echo trim(file_get_contents("/tmp/emails.jul"));`, e: 'l.ferrer@alu.edu.gva.es' },
               { c: P`echo exportarEmails("/tmp/no_existe.ex", "/tmp/x.jul");`, e: '-1' } ],
      pista: '<code>file($origen, FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES)</code>, un array de correos y <code>file_put_contents($destino, implode(PHP_EOL, $correos) . PHP_EOL)</code>.',
      sol: P`<?php
` + EMAIL + P`

function exportarEmails(string $origen, string $destino): int {
    if (!file_exists($origen)) {
        return -1;
    }
    $correos = [];
    foreach (file($origen, FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES) as $linea) {
        $email = emailAlumno($linea);
        if ($email !== "") {
            $correos[] = $email;
        }
    }
    file_put_contents($destino, implode(PHP_EOL, $correos) . PHP_EOL);
    return count($correos);
}
` },
    { id: 'm11r3', t: 'Alta en la biblioteca', dif: 2, nuevo: true, grupo: 'texto', origen: 'Registro de secretaría (examen)',
      enun: 'Recibes el POST de un formulario (<code>nombre</code>, <code>apellidos</code>, <code>documento</code> y <code>socio</code> con "si" o "no"). Devuelve la línea para el fichero: <code>"nadal parera, rafael;12345678Z;socio;r.nadalparera@biblio.edu.gva.es"</code> (apellidos y nombre en minúsculas, espacios repetidos reducidos a uno; documento en mayúsculas; correo con la inicial y los apellidos pegados, sin tildes). Errores, por orden: <code>"Error: nombre y apellidos son obligatorios"</code>, <code>"Error: documento no válido"</code> (acepta DNI y NIE) y <code>"Error: indica si es socio"</code>.',
      starter: P`<?php
` + TILDES + P`

` + DOC + P`

function lineaBiblioteca(array $post): string {
    // ...
}
`,
      tests: [ { c: P`echo lineaBiblioteca(["nombre" => "Rafael", "apellidos" => "Nadal  Parera", "documento" => "12345678z", "socio" => "si"]);`, e: 'nadal parera, rafael;12345678Z;socio;r.nadalparera@biblio.edu.gva.es' },
               { c: P`echo lineaBiblioteca(["nombre" => "Ángela", "apellidos" => "Ruiz", "documento" => "X1234567L", "socio" => "no"]);`, e: 'ruiz, ángela;X1234567L;no socio;a.ruiz@biblio.edu.gva.es' },
               { c: P`echo lineaBiblioteca(["nombre" => " ", "apellidos" => "Ruiz", "documento" => "12345678Z", "socio" => "si"]);`, e: 'Error: nombre y apellidos son obligatorios' },
               { c: P`echo lineaBiblioteca(["nombre" => "Eva", "apellidos" => "Gil", "documento" => "12345678A", "socio" => "si"]);`, e: 'Error: documento no válido' },
               { c: P`echo lineaBiblioteca(["nombre" => "Eva", "apellidos" => "Gil", "documento" => "Y1234567X"]);`, e: 'Error: indica si es socio' } ],
      pista: '<code>preg_replace(\'/\\s+/\', " ", $apellidos)</code> reduce los espacios. Para el correo, <code>str_replace(" ", "", $apellidos)</code>.',
      sol: P`<?php
` + TILDES + P`

` + DOC + P`

function lineaBiblioteca(array $post): string {
    $nombre = mb_strtolower(trim($post["nombre"] ?? ""));
    $apellidos = mb_strtolower(trim(preg_replace('/\s+/', " ", $post["apellidos"] ?? "")));
    $documento = strtoupper(trim($post["documento"] ?? ""));
    $socio = $post["socio"] ?? "";

    if ($nombre === "" || $apellidos === "") {
        return "Error: nombre y apellidos son obligatorios";
    }
    if (!documentoValido($documento)) {
        return "Error: documento no válido";
    }
    if (!in_array($socio, ["si", "no"], true)) {
        return "Error: indica si es socio";
    }
    $email = quitarTildes(mb_substr($nombre, 0, 1) . "." . str_replace(" ", "", $apellidos)) . "@biblio.edu.gva.es";
    return "$apellidos, $nombre;$documento;" . ($socio === "si" ? "socio" : "no socio") . ";$email";
}
` },
    { id: 'm11r4', t: 'Carrera de caracoles', dif: 2, nuevo: true, grupo: 'juego', origen: 'Carrera del caballo (examen)',
      enun: 'Varios caracoles corren por turnos hasta la casilla 15. <code>iniciarCarrera()</code> pone a todos en la casilla 0 y el turno en el caracol 1. <code>avanzar($s, $tirada)</code> mueve al caracol del turno (la tirada debe estar entre 1 y 4, si no <code>"Tirada no válida"</code>) sin pasarse de la meta, y devuelve <code>"Caracol 1 en la casilla 3"</code> o <code>"¡Gana el caracol 2!"</code>. Después pasa el turno al siguiente (del último vuelve al 1). Sin carrera: <code>"Primero inicia la carrera"</code>; con ganador: <code>"La carrera ya ha terminado"</code>. En la página real, la tirada sería <code>rand(1, 4)</code>.',
      starter: P`<?php
const META = 15;

function iniciarCarrera(array &$s, int $caracoles): void {
    // $s["pos"] = array_fill(1, $caracoles, 0) ...
}

function avanzar(array &$s, int $tirada): string {
    // ...
}
`,
      tests: [ { c: P`$s = []; iniciarCarrera($s, 2); echo avanzar($s, 3), " | ", avanzar($s, 4), " | ", avanzar($s, 2);`, e: 'Caracol 1 en la casilla 3 | Caracol 2 en la casilla 4 | Caracol 1 en la casilla 5' },
               { c: P`$s = []; iniciarCarrera($s, 1); avanzar($s, 4); avanzar($s, 4); avanzar($s, 4); echo avanzar($s, 4);`, e: '¡Gana el caracol 1!' },
               { c: P`$s = []; iniciarCarrera($s, 1); foreach ([4, 4, 4, 4] as $t) avanzar($s, $t); echo avanzar($s, 1), " | ", $s["pos"][1];`, e: 'La carrera ya ha terminado | 15' },
               { c: P`$s = []; iniciarCarrera($s, 3); echo avanzar($s, 5);`, e: 'Tirada no válida' },
               { c: P`$s = []; echo avanzar($s, 2);`, e: 'Primero inicia la carrera' } ],
      pista: 'Guarda <code>$s["pos"]</code>, <code>$s["turno"]</code> y <code>$s["ganador"]</code>. El siguiente turno es <code>$turno % count($s["pos"]) + 1</code>, y <code>min(META, ...)</code> evita pasarse.',
      sol: P`<?php
const META = 15;

function iniciarCarrera(array &$s, int $caracoles): void {
    $s["pos"] = array_fill(1, $caracoles, 0);
    $s["turno"] = 1;
    $s["ganador"] = null;
}

function avanzar(array &$s, int $tirada): string {
    if (!isset($s["pos"])) {
        return "Primero inicia la carrera";
    }
    if ($s["ganador"] !== null) {
        return "La carrera ya ha terminado";
    }
    if ($tirada < 1 || $tirada > 4) {
        return "Tirada no válida";
    }
    $c = $s["turno"];
    $s["pos"][$c] = min(META, $s["pos"][$c] + $tirada);
    if ($s["pos"][$c] === META) {
        $s["ganador"] = $c;
        return "¡Gana el caracol $c!";
    }
    $s["turno"] = $c % count($s["pos"]) + 1;
    return "Caracol $c en la casilla {$s["pos"][$c]}";
}
` },
    { id: 'm11r5', t: 'Máquina de dados', dif: 2, nuevo: true, grupo: 'juego', origen: 'Tragaperras (examen)',
      enun: '<code>meterMoneda()</code> suma un crédito y devuelve los que hay. <code>jugar($s, $dados)</code>: sin créditos devuelve <code>"Mete una moneda"</code>; si hay, gasta uno y, si todos los dados son iguales, devuelve <code>"premio.php"</code> (la página a la que redirigirías); si no, <code>"Sin premio, te quedan N"</code>. En la página real, los dados saldrían de <code>rand</code> solo al pulsar Jugar.',
      starter: P`<?php
function meterMoneda(array &$s): int {
    // ...
}

function jugar(array &$s, array $dados): string {
    // ...
}
`,
      tests: [ { c: P`$s = []; echo jugar($s, [1, 2, 3]);`, e: 'Mete una moneda' }, { c: P`$s = []; meterMoneda($s); echo meterMoneda($s), " | ", jugar($s, [1, 2, 3]);`, e: '2 | Sin premio, te quedan 1' },
               { c: P`$s = []; meterMoneda($s); echo jugar($s, [5, 5, 5]);`, e: 'premio.php' }, { c: P`$s = []; meterMoneda($s); jugar($s, [1, 1, 2]); echo jugar($s, [3, 3, 3]), "|", $s["creditos"];`, e: 'Mete una moneda|0' } ],
      pista: 'Todos iguales es lo mismo que <code>count(array_unique($dados)) === 1</code>.',
      sol: P`<?php
function meterMoneda(array &$s): int {
    $s["creditos"] = ($s["creditos"] ?? 0) + 1;
    return $s["creditos"];
}

function jugar(array &$s, array $dados): string {
    if (($s["creditos"] ?? 0) <= 0) {
        return "Mete una moneda";
    }
    $s["creditos"]--;
    if (count(array_unique($dados)) === 1) {
        return "premio.php";
    }
    return "Sin premio, te quedan {$s["creditos"]}";
}
` },
    { id: 'm11r6', t: 'Bingo de 8 números', dif: 3, nuevo: true, grupo: 'juego', origen: 'Ruleta de la suerte (examen)',
      enun: '<code>anotarNumero($s, $entrada)</code> guarda números del 1 al 36 escritos en un input (si no, <code>"Escribe un número del 1 al 36"</code>), avisa si está repetido (<code>"El 12 ya está almacenado"</code>), admite como máximo 8 (<code>"Ya tienes 8 números"</code>) y si todo va bien devuelve <code>"Guardado el 12 (1/8)"</code>. <code>tirarBola($s, $bola)</code> da 6 intentos: responde <code>"¡Acierto con el 7!"</code> o <code>"Ha salido el 9."</code>, seguido de <code>" Quedan 5"</code> o, en el último, <code>" Fin: 2 aciertos"</code>. Sin números: <code>"Primero elige tus números"</code>; sin intentos: <code>"Fin: 2 aciertos"</code>.',
      starter: P`<?php
function anotarNumero(array &$s, string $entrada): string {
    // ...
}

function tirarBola(array &$s, int $bola): string {
    // ...
}
`,
      tests: [ { c: P`$s = []; echo anotarNumero($s, "12");`, e: 'Guardado el 12 (1/8)' }, { c: P`$s = []; anotarNumero($s, "12"); echo anotarNumero($s, " 12 ");`, e: 'El 12 ya está almacenado' },
               { c: P`$s = []; echo anotarNumero($s, "40"), " | ", anotarNumero($s, "abc");`, e: 'Escribe un número del 1 al 36 | Escribe un número del 1 al 36' },
               { c: P`$s = []; foreach (range(1, 8) as $n) anotarNumero($s, (string)$n); echo anotarNumero($s, "9");`, e: 'Ya tienes 8 números' },
               { c: P`$s = []; anotarNumero($s, "7"); echo tirarBola($s, 7), " | ", tirarBola($s, 9);`, e: '¡Acierto con el 7! Quedan 5 | Ha salido el 9. Quedan 4' },
               { c: P`$s = []; anotarNumero($s, "7"); foreach ([1, 7, 2, 3, 4] as $b) tirarBola($s, $b); echo tirarBola($s, 7), " | ", tirarBola($s, 7);`, e: '¡Acierto con el 7! Fin: 2 aciertos | Fin: 2 aciertos' },
               { c: P`$s = []; echo tirarBola($s, 3);`, e: 'Primero elige tus números' } ],
      pista: 'Inicializa con <code>??=</code>: <code>$s["numeros"] ??= []</code>, <code>$s["intentos"] ??= 6</code>. Compara con <code>in_array($n, $s["numeros"], true)</code> después de convertir a entero.',
      sol: P`<?php
function anotarNumero(array &$s, string $entrada): string {
    $s["numeros"] ??= [];
    $entrada = trim($entrada);
    if (!ctype_digit($entrada) || (int)$entrada < 1 || (int)$entrada > 36) {
        return "Escribe un número del 1 al 36";
    }
    $n = (int)$entrada;
    if (in_array($n, $s["numeros"], true)) {
        return "El $n ya está almacenado";
    }
    if (count($s["numeros"]) >= 8) {
        return "Ya tienes 8 números";
    }
    $s["numeros"][] = $n;
    return "Guardado el $n (" . count($s["numeros"]) . "/8)";
}

function tirarBola(array &$s, int $bola): string {
    if (empty($s["numeros"])) {
        return "Primero elige tus números";
    }
    $s["intentos"] ??= 6;
    $s["aciertos"] ??= 0;
    if ($s["intentos"] === 0) {
        return "Fin: {$s["aciertos"]} aciertos";
    }
    $s["intentos"]--;
    if (in_array($bola, $s["numeros"], true)) {
        $s["aciertos"]++;
        $mensaje = "¡Acierto con el $bola!";
    } else {
        $mensaje = "Ha salido el $bola.";
    }
    return $s["intentos"] === 0 ? "$mensaje Fin: {$s["aciertos"]} aciertos" : "$mensaje Quedan {$s["intentos"]}";
}
` },
    { id: 'm11r7', t: 'Caza del tesoro', dif: 3, nuevo: true, grupo: 'juego', origen: 'Hundir la flota (examen)',
      enun: 'El mapa es un array 2D con monedas escondidas (0 si no hay nada). <code>nuevaPartida()</code> guarda el mapa y da 5 palas. <code>cavar($s, $fila, $col)</code> trabaja con la <strong>posición</strong>: fuera del mapa devuelve <code>"Fuera del mapa"</code> y si ya cavaste ahí <code>"Ya cavaste en 1,1"</code> (en ninguno de los dos casos gasta pala). Si no, gasta una pala y responde <code>"¡Cofre con 3 monedas!"</code> o <code>"Nada."</code>, seguido de <code>" Quedan 4"</code> o, con la última pala, <code>" Fin: 10 monedas"</code>. Sin palas: <code>"Sin palas. Total: 10 monedas"</code>.',
      starter: P`<?php
function nuevaPartida(array &$s, array $mapa): void {
    // ...
}

function cavar(array &$s, int $fila, int $col): string {
    // ...
}
`,
      tests: [ { c: MAPA + P` $s = []; nuevaPartida($s, $t); echo cavar($s, 0, 2), " | ", cavar($s, 0, 0);`, e: '¡Cofre con 3 monedas! Quedan 4 | Nada. Quedan 3' },
               { c: MAPA + P` $s = []; nuevaPartida($s, $t); cavar($s, 1, 1); echo cavar($s, 1, 1), " | ", cavar($s, 9, 0), " | ", $s["palas"];`, e: 'Ya cavaste en 1,1 | Fuera del mapa | 4' },
               { c: MAPA + P` $s = []; nuevaPartida($s, $t); foreach ([[0, 2], [1, 1], [0, 0], [3, 0]] as [$f, $c]) cavar($s, $f, $c); echo cavar($s, 2, 3), " | ", cavar($s, 0, 1);`, e: '¡Cofre con 4 monedas! Fin: 10 monedas | Sin palas. Total: 10 monedas' } ],
      pista: 'Guarda las casillas cavadas como <code>"$fila-$col"</code> en un array y comprueba con <code>isset($s["mapa"][$fila][$col])</code> si la posición existe.',
      sol: P`<?php
function nuevaPartida(array &$s, array $mapa): void {
    $s["mapa"] = $mapa;
    $s["cavadas"] = [];
    $s["palas"] = 5;
    $s["monedas"] = 0;
}

function cavar(array &$s, int $fila, int $col): string {
    if ($s["palas"] === 0) {
        return "Sin palas. Total: {$s["monedas"]} monedas";
    }
    if (!isset($s["mapa"][$fila][$col])) {
        return "Fuera del mapa";
    }
    if (in_array("$fila-$col", $s["cavadas"], true)) {
        return "Ya cavaste en $fila,$col";
    }
    $s["cavadas"][] = "$fila-$col";
    $s["palas"]--;
    $monedas = $s["mapa"][$fila][$col];
    $s["monedas"] += $monedas;
    $mensaje = $monedas > 0 ? "¡Cofre con $monedas monedas!" : "Nada.";
    return $s["palas"] === 0 ? "$mensaje Fin: {$s["monedas"]} monedas" : "$mensaje Quedan {$s["palas"]}";
}
` },
    { id: 'm11r8', t: 'El aspa', dif: 2, nuevo: true, grupo: 'dibujo', origen: 'La cruz (examen)',
      enun: 'Devuelve un aspa (una X) de <code>$n</code> filas hecha con asteriscos y espacios, una fila por línea y sin espacios al final de cada línea. El tamaño debe ser impar y estar entre 3 y 25; si no, <code>"Tamaño no válido"</code>. Así puedes centrarte en la lógica; en el examen pintarías lo mismo con celdas de colores.',
      starter: P`<?php
function aspa(int $n): string {
    // ...
}
`,
      tests: [ { c: P`echo aspa(5);`, e: '*   *\n * *\n  *\n * *\n*   *' }, { c: P`echo aspa(3);`, e: '* *\n *\n* *' }, { c: P`echo aspa(4), " | ", aspa(27), " | ", aspa(1);`, e: 'Tamaño no válido | Tamaño no válido | Tamaño no válido' } ],
      pista: 'En la fila <code>$i</code> hay asterisco en las columnas <code>$i</code> y <code>$n - 1 - $i</code>. Recorta cada fila con <code>rtrim</code>.',
      sol: P`<?php
function aspa(int $n): string {
    if ($n < 3 || $n > 25 || $n % 2 === 0) {
        return "Tamaño no válido";
    }
    $filas = [];
    for ($i = 0; $i < $n; $i++) {
        $fila = "";
        for ($j = 0; $j < $n; $j++) {
            $fila .= ($j === $i || $j === $n - 1 - $i) ? "*" : " ";
        }
        $filas[] = rtrim($fila);
    }
    return implode("\n", $filas);
}
` },
    { id: 'm11r9', t: 'Gráfica de un dado trucado', dif: 2, nuevo: true, grupo: 'dibujo', modo: 'html', origen: 'Gráfica aleatoria (examen)',
      enun: 'Cuenta cuántas veces sale cada cara en <code>$tiradas</code> usando un array de contadores (sin una variable por cara) y pinta una barra por cara, de la 1 a la 6: un <code>&lt;div class="barra"&gt;</code> con un ancho de 50 px por cada vez que sale y el número de veces como texto. Al final, un párrafo <code>"Total: 12"</code>. En el examen las tiradas saldrían de <code>rand(1, 6)</code> con un botón Lanzar.',
      starter: P`<?php
` + TIRADAS + P`

// 1. Cuenta con un array (array_fill)
// 2. Pinta las 6 barras y el total
`,
      checks: [
        { msg: 'Hay 6 barras', fn: d => filas(d).length === 6 },
        { msg: 'Cada barra muestra las veces que sale su cara: 2, 1, 2, 1, 1, 5', fn: d => filas(d).map(tx).join(',') === '2,1,2,1,1,5' },
        { msg: 'El ancho es de 50 px por tirada', fn: d => { const v = [2, 1, 2, 1, 1, 5]; return filas(d).every((b, i) => new RegExp('width\\s*:\\s*' + v[i] * 50 + 'px').test(b.getAttribute('style') || '')); } },
        { msg: 'Se muestra el total: 12', fn: (d, out) => /Total:\s*12\b/.test(d.body.textContent) }
      ],
      pista: '<code>$veces = array_fill(1, 6, 0);</code> y <code>foreach ($tiradas as $t) $veces[$t]++;</code>. El total es <code>array_sum($veces)</code>.',
      sol: P`<?php
` + TIRADAS + P`

$veces = array_fill(1, 6, 0);
foreach ($tiradas as $t) {
    $veces[$t]++;
}
echo "<style>.barra { background: blue; color: white; height: 40px; margin: 2px; display: flex; align-items: center; justify-content: center }</style>";
foreach ($veces as $cara => $n) {
    $ancho = $n * 50;
    echo "<div class=\"barra\" style=\"width: {$ancho}px\" title=\"Cara $cara\">$n</div>";
}
echo "<p>Total: " . array_sum($veces) . "</p>";
` },
    { id: 'm11r10', t: 'DNI y NIE', dif: 1, nuevo: true, grupo: 'texto', origen: 'Registro de secretaría (examen)',
      enun: 'Amplía el validador de DNI del módulo 4 para que acepte también NIE: si empieza por X, Y o Z se sustituye por 0, 1 o 2 y se valida igual. Acepta minúsculas y espacios alrededor.',
      starter: P`<?php
function documentoValido(string $doc): bool {
    // ...
}
`,
      tests: [ { c: P`var_export(documentoValido("12345678Z"));`, e: 'true' }, { c: P`var_export(documentoValido(" x1234567l "));`, e: 'true' }, { c: P`var_export(documentoValido("Y1234567X"));`, e: 'true' },
               { c: P`var_export(documentoValido("Z1234567A"));`, e: 'false' }, { c: P`var_export(documentoValido("X12345678"));`, e: 'false' }, { c: P`var_export(documentoValido("1234567Z"));`, e: 'false' } ],
      pista: '<code>strtr($doc[0], "XYZ", "012") . substr($doc, 1)</code> cambia solo la primera letra.',
      sol: P`<?php
` + DOC + `
` }
  ],
  proyectos: [
    { id: 'p11a', t: 'Caza del tesoro jugable', origen: 'Solución de referencia (variante de Hundir la flota)',
      enun: 'La versión completa del reto, lista para tu Docker: mapa aleatorio de 6 × 6 guardado en sesión, un botón por casilla que envía su posición, casillas ya cavadas a la vista, contador de palas y botón de nueva partida. Úsala como plantilla para cualquier juego de tablero del examen.',
      pasos: [ 'Lee primero el esqueleto de la teoría.', 'Copia <code>nuevaPartida()</code> y <code>cavar()</code> del reto en <code>funciones.php</code>.', 'Observa que el contenido del mapa nunca llega al HTML hasta que se cava.', 'Cámbialo a hundir la flota: barcos de 1 a 4 y "hundimientos" en lugar de monedas.' ],
      archivos: [ { n: 'tesoro.php', code: P`<?php
session_start();
require_once "funciones.php"; // nuevaPartida() y cavar()

function mapaAleatorio(int $lado): array {
    $mapa = array_fill(0, $lado, array_fill(0, $lado, 0));
    for ($k = 0; $k < 6; $k++) {                    // 6 cofres
        $mapa[rand(0, $lado - 1)][rand(0, $lado - 1)] = rand(1, 4);
    }
    return $mapa;
}

if (!isset($_SESSION["mapa"]) || isset($_POST["nueva"])) {
    nuevaPartida($_SESSION, mapaAleatorio(6));
    $_SESSION["mensaje"] = "Tienes 5 palas";
}
if (isset($_POST["cavar"])) {
    [$f, $c] = array_map("intval", explode("-", $_POST["cavar"]));
    $_SESSION["mensaje"] = cavar($_SESSION, $f, $c);
}
if ($_SERVER["REQUEST_METHOD"] === "POST") {
    header("Location: tesoro.php");
    exit;
}
?>
<!DOCTYPE html>
<html lang="es">
<head><meta charset="UTF-8"><title>Caza del tesoro</title>
<style>td { width: 42px; height: 42px; text-align: center } button { width: 40px; height: 40px }</style></head>
<body>
<h2><?= htmlspecialchars($_SESSION["mensaje"]) ?></h2>
<form method="post">
<table>
<?php foreach ($_SESSION["mapa"] as $f => $fila): ?>
    <tr>
    <?php foreach ($fila as $c => $monedas): ?>
        <td>
        <?php if (in_array("$f-$c", $_SESSION["cavadas"])): ?>
            <?= $monedas > 0 ? "&#128176;$monedas" : "&#183;" ?>
        <?php else: ?>
            <button name="cavar" value="<?= "$f-$c" ?>" <?= $_SESSION["palas"] === 0 ? "disabled" : "" ?>>?</button>
        <?php endif; ?>
        </td>
    <?php endforeach; ?>
    </tr>
<?php endforeach; ?>
</table>
<p>Palas: <?= $_SESSION["palas"] ?> · Monedas: <?= $_SESSION["monedas"] ?></p>
<button name="nueva" style="width:auto">Nueva partida</button>
</form>
</body>
</html>` } ] },
    { id: 'p11b', t: 'Carrera de caracoles con circuito', origen: 'Nuevo, propuesto (variante de la carrera del caballo)', propuesto: true,
      enun: 'Tres caracoles en tres carriles de 15 casillas, un botón Avanzar que tira <code>rand(1, 4)</code> para el caracol del turno, el mensaje de la última tirada, el ganador en verde y Reiniciar.',
      pasos: [ 'Reutiliza <code>iniciarCarrera()</code> y <code>avanzar()</code> del reto.', 'Pinta una fila de la tabla por caracol, con la entidad &amp;#128012; en su casilla.', 'Desactiva Avanzar cuando haya ganador.', 'Aplica el patrón POST, redirección, GET.' ] },
    { id: 'p11c', t: 'Máquina de dados con página de premio', origen: 'Nuevo, propuesto (variante de la tragaperras)', propuesto: true,
      enun: 'Botones "Meter moneda" y "Jugar". Jugar tira 3 dados (dibújalos con las entidades &amp;#9856; a &amp;#9861;) solo cuando se pulsa, gasta un crédito y, si salen iguales, redirige a <code>premio.php</code>, que muestra el premio y un enlace para volver.',
      pasos: [ 'Usa <code>meterMoneda()</code> y <code>jugar()</code> del reto.', 'Guarda los últimos dados en sesión para que no cambien al recargar.', '<code>premio.php</code> debe comprobar en sesión que de verdad has ganado.', 'Deshabilita Jugar si no hay créditos.' ] },
    { id: 'p11d', t: 'Aspa de colores con formulario', origen: 'Nuevo, propuesto (variante de la cruz)', propuesto: true,
      enun: 'Formulario con tamaño (number) y color (color). Valida que el tamaño exista y sea impar entre 3 y 25, y que el color tenga formato <code>#rrggbb</code>. Pinta el aspa con una tabla de celdas circulares (<code>border-radius: 50%</code>) del color elegido, conservando los valores del formulario.',
      pasos: [ 'La lógica de qué celdas se pintan es la del reto <em>El aspa</em>.', 'Muestra los errores en rojo junto al formulario.', 'Añade la opción de elegir entre cruz y aspa con un select.' ] },
    { id: 'p11e', t: 'Exportador de correos desde un fichero subido', origen: 'Nuevo, propuesto (variante de la importación de emails)', propuesto: true,
      enun: 'Sube un fichero de nombres, genera <code>emails.jul</code> con <code>exportarEmails()</code>, muéstralos en una tabla (nombre original y correo) y ofrece un enlace para descargar el fichero generado. Marca en rojo los nombres que no generan correo y los correos repetidos.',
      pasos: [ 'Valida la subida con lo del módulo 6.', 'Detecta repetidos con <code>array_count_values</code>.', 'Si dos alumnos generan el mismo correo, añade un número: <code>b.perezgaldos2@...</code>.' ] }
  ]
});
})();
