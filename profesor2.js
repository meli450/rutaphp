/* Segunda parte: UD06, UD07, prueba práctica, UD05, UD08 y UD09 */
(() => {
const P = String.raw;
const PR = window.PROFESOR;
const texto = el => el.textContent.replace(/ /g, ' ').replace(/\s+/g, ' ').trim();
const filas = d => [...d.querySelectorAll('tr')];
const celdas = tr => [...tr.children].filter(c => /^(TD|TH)$/.test(c.tagName));

/* ═══════════ UD06 ═══════════ */
const BUSQUEDA = P`// Código que da el profesor en "DATOS para ejercicio AULES": simula una consulta a una base de datos
function busqueda($nombreUsuario)
{
    $usuarios = [
        ['usuario' => 'estefania', 'password' => '1111', 'nombre' => 'Estefania Maestre', 'rol' => 'ROLE_ALUMNO'],
        ['usuario' => 'julio', 'password' => '2222', 'nombre' => 'Julio Noguera', 'rol' => 'ROLE_PROFE'],
        ['usuario' => 'jose', 'password' => '4444', 'nombre' => 'José Vicente', 'rol' => 'ROLE_ALUMNO'],
        ['usuario' => 'ana', 'password' => '333', 'nombre' => 'Ana Fuertes', 'rol' => 'ROLE_ALUMNO'],
        ['usuario' => 'admin', 'password' => '999', 'nombre' => 'Administrador', 'rol' => 'ROLE_PROFE'],
    ];
    $indice = array_search($nombreUsuario, array_column($usuarios, 'usuario'));
    return $indice !== false ? $usuarios[$indice] : [];
}`;

PR.ud06 = {
  teoria: [
    { h: 'Cookies como en los apuntes: crear, mostrar, actualizar y borrar', noProbar: true, p: '<code>setcookie(nombre, valor, expira, ruta, dominio, seguro, httponly)</code> o, en PHP moderno, <code>setcookie(nombre, valor, opciones)</code>. El nombre no puede tener espacios ni <code>;</code> y el contenido no puede pasar de 4 KB. Hay un límite de 20 cookies por dominio y 300 en el navegador. Para actualizar, se vuelve a enviar con otro valor; para borrar, se envía con una fecha pasada. <code>unset($_COOKIE["valor"])</code> solo la quita del array en esta ejecución, no del navegador. La alternativa en el cliente es <code>localStorage</code>.',
      code: P`<?php
// CREAR: dura 30 segundos
setcookie("valor", 1, time() + 30);
print_r($_COOKIE);           // la nueva aún no aparece: llega en la siguiente petición

// MOSTRAR
echo $_COOKIE['valor'] ?? "todavía no existe";

// ACTUALIZAR
setcookie('valor', 0);

// BORRAR
setcookie("valor", 1, time() - 30);  // tiempo negativo
unset($_COOKIE["valor"]);            // solo la quita del array de esta ejecución` },
    { h: 'El ejemplo de sesión de los apuntes', noProbar: true, p: 'Cuatro páginas: <code>login.php</code> (formulario), <code>autentificar.php</code> (guarda en <code>$_SESSION</code>), <code>final.php</code> (lee la sesión) y <code>borrar.php</code>. Cada visitante tiene un ID de sesión único que viaja en la cookie <code>PHPSESSID</code> (o en la URL si el cliente no acepta cookies). Formas de borrar: <code>unset($_SESSION["clave"])</code> borra una variable, <code>$_SESSION = array()</code> vacía todas y <code>session_destroy()</code> borra los datos del almacén.',
      code: P`<!-- login.php -->
<form action="autentificar.php" method="post">
    <input type="text" name="usuario"><br>
    <input type="text" name="apellido"><br>
    <input type="submit" value="Envia!">
</form>

<?php // autentificar.php
session_start();
$_SESSION['id_usuario'] = $_POST['usuario'];
$_SESSION['id_apellido'] = $_POST['apellido'];
?>
<a href="./final.php">Ir al final</a>

<?php // final.php
session_start();
echo "El usuario: " . $_SESSION['id_usuario'] . "<br>";
echo "El apellido: " . $_SESSION['id_apellido'];
?>
<a href="./borrar.php">Borrar variables de sesión</a>

<?php // borrar.php
session_start();
unset($_SESSION['id_usuario']);   // solo esa variable
// $_SESSION = array();           // todas
// session_destroy();             // todo el almacén del usuario` },
    { h: 'La función busqueda() del ejercicio Aules', p: 'Para Aules el profesor da esta función, que simula la consulta a una base de datos. <code>array_column($usuarios, "usuario")</code> saca solo la columna de nombres de usuario, <code>array_search</code> devuelve la posición del que buscamos (o <code>false</code>) y con esa posición se devuelve el usuario completo o un array vacío. En su solución, el archivo <code>bd.php</code> guarda el array y se carga con <code>include</code>; tras validar, se redirige con <code>header("Location: ./menu.php")</code>.',
      code: P`<?php
` + BUSQUEDA + P`

print_r(busqueda("julio"));
var_dump(busqueda("toni"));` }
  ],
  quiz: [
    { q: '¿Qué hace <code>unset($_COOKIE["valor"])</code>?', o: ['Borra la cookie del navegador', 'Solo la quita del array $_COOKIE durante esta ejecución', 'Nada, da error'], a: 1, why: 'Para borrarla del navegador hay que enviarla con una fecha pasada.' },
    { q: '¿Qué imprime?', code: P`<?php
$u = [["usuario" => "ana"], ["usuario" => "julio"]];
var_dump(array_search("ana", array_column($u, "usuario")));`, o: ['bool(true)', 'int(0)', 'bool(false)'], a: 1, chk: true, why: 'array_search devuelve la posición: 0. Por eso la función busqueda() compara con !== false.' }
  ],
  retos: [
    { id: 'pA1', prof: true, t: 'Aules: validar el acceso', dif: 2,
      enun: `Del ejercicio AULES: deberá comprobar que no haya ningún campo vacío (<code>empty()</code>), si no mostrará un mensaje en rojo del campo que falte. Deberá comprobar si está registrado en la BD; en caso de NO existir deberá redirigirse al login de inicio <code>header("Location: ./index.php");</code>. En caso de estar registrado deberá acceder al contenido.<br><small>Para la corrección: <code>validarAcceso(array $post): string</code> usando <code>busqueda()</code> (ya está en el editor). Devuelve <code>"Falta el usuario"</code> o <code>"Falta la contraseña"</code> si un campo está vacío (primero el usuario), <code>"./index.php"</code> si no existe o la contraseña no coincide, y <code>"./menu.php"</code> si es correcto.</small>`,
      starter: P`<?php
` + BUSQUEDA + P`

function validarAcceso(array $post): string {
    // ...
}
`,
      tests: [ { c: P`echo validarAcceso(["usuario" => "julio", "password" => "2222"]);`, e: './menu.php' }, { c: P`echo validarAcceso(["usuario" => "julio", "password" => "1111"]);`, e: './index.php' },
               { c: P`echo validarAcceso(["usuario" => "toni", "password" => "1234"]);`, e: './index.php' }, { c: P`echo validarAcceso(["usuario" => "", "password" => ""]);`, e: 'Falta el usuario' },
               { c: P`echo validarAcceso(["usuario" => "ana"]);`, e: 'Falta la contraseña' } ],
      pista: '<code>$datos = busqueda($post["usuario"]);</code> devuelve un array vacío si no existe. Compara <code>$datos["password"] ?? null</code> con la contraseña recibida.',
      sol: P`<?php
` + BUSQUEDA + P`

function validarAcceso(array $post): string {
    if (empty($post["usuario"])) {
        return "Falta el usuario";
    }
    if (empty($post["password"])) {
        return "Falta la contraseña";
    }
    $datos = busqueda($post["usuario"]);
    if (empty($datos) || $datos["password"] !== $post["password"]) {
        return "./index.php";
    }
    return "./menu.php";
}
` }
  ],
  proyectos: []
};

/* Enunciados literales de los proyectos de sesiones (para sustituir en los existentes) */
PR.enunciados = {
  p7a: 'La idea es simular una web que si es la primera vez que la visitas muestre un mensaje de "Bienvenida" en un cuadrado en azul, si ya la has visitado debe mostrar otro mensaje "ya estas de vuelta" de color Azul. La cookie deberá durar unos 10 segundos.<br><br>Se desea que cuente el número de visitas que realiza un usuario al visitar la página; este contador conserva su valor durante un año aún a pesar de que un usuario cierre el navegador y tarde días en volver a visitar la página.',
  p7b: 'Haz una página web que pase entre sus páginas el nombre del usuario y una variable (coste) que se irá incrementando en 10 cada vez que el usuario pasa entre las páginas (podemos pensar que esta variable representa el coste de las compras que ha hecho hasta ahora el usuario en la web). La sesión se cerrará cuando el usuario vuelva a la página de login.',
  p7c: 'Se desea hacer un carrito de compra que vaya añadiendo de forma dinámica los productos y su precio. En el caso de añadir un producto que ya esté en la cesta de la compra incrementará la cantidad. Cada producto deberá tener asociado un botón de borrar. El botón reset borrará todas las variables de sesión. Si el campo de producto o número está vacío deberá mostrar un mensaje en rojo indicando que debe rellenarse.',
  p7d: 'Se desea hacer un pequeño carro de compra, dispondremos de una serie de productos con un precio. También habrá un botón de eliminar variables de sesión. Los productos se compran de uno en uno, es decir, comprar 3 TV, luego 2 ratones... y vamos mostrando el precio final. También tenemos la opción de poder eliminar cada producto y así descontamos el precio final. Debe existir un enlace que al hacer click deberá generar un pdf de la factura. Es posible utilizar dompdf o fpdf como librerías.',
  p7e: 'Nos crearemos una base de datos (ficticia sin conexiones a BD) con dos usuarios (alumno y profesor) donde guardaremos el usuario, contraseña y su rol (ROLE_ALUMNO y ROLE_PROFE). Tendremos un formulario. Deberá comprobar que no haya ningún campo vacío (empty()), si no mostrará un mensaje en rojo del campo que falte. Deberá comprobar si está registrado en la BD, en caso de NO existir deberá redirigirse a login de inicio. header("Location: ./index.php"); En caso de estar registrado y tener acceso, se crearán variables de sesión con una duración de (5 minutos alumno y 10 para el profe). $_SESSION[\'caduca\']=time()+60; En caso de validarse correctamente deberá acceder al contenido. En la parte superior derecha deberá aparecer el nombre de usuario (alumno o profe) y el botón de salir de sesión. En la parte inferior, deberá mostrar las asignaturas del ciclo si eres un alumno (ROLE_ALUMNO) y otro menú diferente si eres profesor (ROLE_PROFESOR). Sería interesante que la dirección ./menu.php sólo puedan acceder los usuarios registrados, por temas de seguridad. En caso de clicar el botón de recordar usuario, deberá generarse una cookie "recordar" que tenga una duración de una hora que recuerde el login de usuario, así para la próxima vez que entre aparecerá su usuario sin tener que volver a escribirlo (la contraseña NO por temas de seguridad).',
  p7f: 'Crearemos una aplicación que contiene la lógica típica de trabajo con aplicaciones que requieren validación: entrar en sesión, ejecutar la aplicación y salir de sesión. Para la validación de usuarios utilizaremos un array "a piñón fijo" de datos de usuarios. Crearemos un script "funciones.php" con las funciones login(usuario, password) y logout(); login.php, que muestra el formulario, lo valida comprobando contraseña y estado, y entra en sesión (si no es correcto, mensaje de error; si no está activo, "Usuario bloqueado"; si es correcto, enlaza con aplicacion.php para rol U y admin.php para rol AD); aplicacion.php (si no está validado redirige a login.php; si lo está, muestra el nombre y un enlace para salir mediante logout.php); admin.php (si no es rol AD, "Error: no tienes permisos"); y logout.php, que cierra la sesión y redirige a login.php. Mejora opcional: con cookies, recordar el nombre del último usuario con un checkbox "Recordar mi nombre".',
  p8a: 'Se desea crear una miniaplicación de registro de notas. Existirá un formulario donde se almacenarán en formato .csv el dni, nota media y ciclo del alumno. Por ejemplo, "20021225w, 8, DAW". También debe haber un apartado que permita subir fichero y cargar los datos para mostrar las medias de los ciclos y las gráficas si fuera necesario (Chart.js: w3schools.com/js/js_graphics_chartjs.asp).'
};

/* ═══════════ UD07 ═══════════ */
PR.ud07 = {
  teoria: [
    { h: 'Todos los modos de fopen de los apuntes', p: '<code>r</code> lectura; <code>r+</code> lectura y escritura, puntero al principio; <code>w</code> escritura, sobrescribe o crea; <code>w+</code> igual pero también lee; <code>a</code> escritura al final, crea si no existe; <code>a+</code> lee y escribe al final; <code>x</code> crea y solo escribe, da E_WARNING si ya existe; <code>x+</code> igual con lectura; <code>c</code> escritura sin sobrescribir ni dar error, puntero al principio; <code>c+</code> igual con lectura. Con ficheros binarios (jpg, pdf, png) se añade <code>b</code>: <code>rb</code>, <code>wb</code>...' },
    { h: 'El formato del fichero notasalumnos.csv', p: 'El fichero de ejemplo del profesor tiene más de 1700 líneas con el formato <code>id,ciclo,nota</code>, por ejemplo <code>60560,VL2,4</code>. En su solución lee línea a línea con <code>fgets</code>, separa con <code>explode(",")</code>, acumula por ciclo el número de alumnos y la suma de notas, calcula la media, la guarda en <code>$_SESSION</code> y la pinta con Chart.js en <code>graficas.php</code>.' }
  ],
  quiz: [],
  retos: [
    { id: 'pFi1', prof: true, t: 'Medias del fichero notasalumnos.csv', dif: 2,
      enun: `Del ejercicio de ficheros: cargar los datos para mostrar las medias de los ciclos. El fichero de ejemplo del profesor (<code>notasalumnos.csv</code>) tiene el formato <code>id,ciclo,nota</code>.<br><small>Para la corrección: <code>mediasCsv(string $csv): array</code> devuelve, por ciclo y en el orden en que aparecen, <code>["alumnos" =&gt; n, "media" =&gt; x]</code> con la media redondeada a 2 decimales. Ignora líneas vacías.</small>`,
      starter: P`<?php
function mediasCsv(string $csv): array {
    // ...
}
`,
      tests: [ { c: P`$csv = "60560,VL2,4\n74461,VL2,7\n58803,DAW,3\n67614,VL2,3\n"; foreach (mediasCsv($csv) as $c => $d) echo "$c:{$d["alumnos"]}:{$d["media"]} ";`, e: 'VL2:3:4.67 DAW:1:3' },
               { c: P`$csv = "1,SMR,10\r\n\r\n2,SMR,5\r\n"; foreach (mediasCsv($csv) as $c => $d) echo "$c:{$d["alumnos"]}:{$d["media"]} ";`, e: 'SMR:2:7.5' },
               { c: P`echo count(mediasCsv(""));`, e: '0' } ],
      pista: 'Como el profesor: si no existe <code>$datos[$ciclo]</code>, inicialízalo; suma alumnos y notas; al final calcula la media de cada ciclo.',
      sol: P`<?php
function mediasCsv(string $csv): array {
    $datos = [];
    foreach (explode("\n", $csv) as $linea) {
        $campos = explode(",", trim($linea));
        if (count($campos) !== 3) {
            continue;
        }
        [$id, $ciclo, $nota] = $campos;
        if (!isset($datos[$ciclo])) {
            $datos[$ciclo] = ["alumnos" => 0, "suma" => 0];
        }
        $datos[$ciclo]["alumnos"]++;
        $datos[$ciclo]["suma"] += (float)$nota;
    }
    $medias = [];
    foreach ($datos as $ciclo => $d) {
        $medias[$ciclo] = ["alumnos" => $d["alumnos"], "media" => round($d["suma"] / $d["alumnos"], 2)];
    }
    return $medias;
}
` }
  ],
  proyectos: []
};

/* ═══════════ PRUEBA PRÁCTICA ═══════════ */
const sel = (d, s) => d.querySelectorAll(s).length;
const pintadas = (d, color) => filas(d).map(tr => celdas(tr).map(c => (c.getAttribute('style') || '').toLowerCase().includes(color) || (c.getAttribute('bgcolor') || '').toLowerCase() === color));
const esCruz = (d, n, color) => { const t = pintadas(d, color); const m = Math.floor(n / 2); return t.length === n && t.every(f => f.length === n) && t.every((f, i) => f.every((p, j) => p === (i === m || j === m))); };

PR.pp = {
  teoria: [],
  quiz: [],
  retos: [
    { id: 'pE1', prof: true, grupo: 'texto', t: 'Importación masiva de emails', dif: 2, origen: 'Examen ex_php_des, ejercicio 1 (2 puntos)',
      enun: `Se desea hacer un programa para generar una importación masiva de datos de alumnos para crear las cuentas de correo del instituto, por ello, tenemos que importar el fichero "datos.ex" donde se podrán apreciar los datos con los cuales vamos a trabajar. La idea es coger el nombre de un alumno, "BENITO PÉREZ GALDÓS" quedando de la siguiente manera "b.pérezgaldós@iesfuentesanluis.org", el fichero a generar "emails.jul" deberá tener los correos electrónicos uno debajo del otro. Hay que tener en cuenta que hay alumnos con nombres compuestos, un apellido… Así que se valorará la calidad del código.<br><small>Para la corrección: <code>generarEmail(string $nombre): string</code> (con 3 o más palabras, las dos últimas son los apellidos; con 2, la última; con 1, cadena vacía) y <code>generarFicheroEmails(string $origen, string $destino): int</code>, que devuelve cuántos correos ha escrito. Los nombres de las pruebas son inventados.</small>`,
      starter: P`<?php
function generarEmail(string $nombre): string {
    // mb_strtolower, preg_split, array_slice, mb_substr
}

function generarFicheroEmails(string $origen, string $destino): int {
    // ...
}
`,
      tests: [ { c: P`echo generarEmail("BENITO PÉREZ GALDÓS");`, e: 'b.pérezgaldós@iesfuentesanluis.org' }, { c: P`echo generarEmail("JOSÉ MARÍA PEÑA ÚBEDA");`, e: 'j.peñaúbeda@iesfuentesanluis.org' },
               { c: P`echo generarEmail("DENIS KOVAL");`, e: 'd.koval@iesfuentesanluis.org' }, { c: P`echo "[" . generarEmail("PEDRO") . "]";`, e: '[]' },
               { c: P`file_put_contents("/tmp/datos.ex", "BENITO PÉREZ GALDÓS\nDENIS KOVAL\n\n"); echo generarFicheroEmails("/tmp/datos.ex", "/tmp/emails.jul"), "|", trim(file_get_contents("/tmp/emails.jul"));`, e: '2|b.pérezgaldós@iesfuentesanluis.org\nd.koval@iesfuentesanluis.org' } ],
      pista: 'Las tildes obligan a usar <code>mb_strtolower</code> y <code>mb_substr</code>. Lee con <code>file($origen, FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES)</code>.',
      sol: P`<?php
function generarEmail(string $nombre): string {
    $partes = preg_split('/\s+/', trim(mb_strtolower($nombre)));
    if (count($partes) < 2) {
        return "";
    }
    $apellidos = count($partes) >= 3 ? array_slice($partes, -2) : array_slice($partes, -1);
    return mb_substr($partes[0], 0, 1) . "." . implode("", $apellidos) . "@iesfuentesanluis.org";
}

function generarFicheroEmails(string $origen, string $destino): int {
    $emails = [];
    foreach (file($origen, FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES) as $linea) {
        $email = generarEmail($linea);
        if ($email !== "") {
            $emails[] = $email;
        }
    }
    file_put_contents($destino, implode(PHP_EOL, $emails) . PHP_EOL);
    return count($emails);
}
` },
    { id: 'pE2', prof: true, grupo: 'juego', t: 'Carrera del caballo', dif: 2, origen: 'Examen ex_php_des, ejercicio 2 (3 puntos)',
      enun: `Se desea hacer una carrera con un caballo, cada vez que clicamos correr, el caballo se desplaza de 1 a 4 posiciones dentro del circuito (array de 20 posiciones), una vez llega al final deberá mostrar que ha terminado la carrera. El siguiente código <code>&amp;#9816</code> pintará el caballo en HTML.<br><small>Para la corrección: <code>correr(array &amp;$s, int $salto)</code> mueve el caballo (posiciones 0 a 19) y devuelve <code>"Has saltado: 3"</code>, o <code>"Has saltado: 3 ¡HAS GANADO!"</code> al llegar a la 19; después, <code>"La carrera ha terminado"</code>; con un salto fuera de 1 a 4, <code>"Salto no válido"</code>. <code>reiniciar()</code> lo devuelve a 0 y <code>circuito(int $pos)</code> devuelve una fila de 20 celdas <code>&lt;td&gt;</code> con el caballo en su posición. En la página, el salto sería <code>rand(1, 4)</code>.</small>`,
      starter: P`<?php
const META = 19;

function correr(array &$s, int $salto): string {
    // ...
}

function reiniciar(array &$s): void {
    // ...
}

function circuito(int $pos): string {
    // ...
}
`,
      tests: [ { c: P`$s = []; echo correr($s, 2), "|", $s["posicion"];`, e: 'Has saltado: 2|2' },
               { c: P`$s = []; foreach ([4, 4, 4, 4] as $t) correr($s, $t); echo correr($s, 4), "|", $s["posicion"];`, e: 'Has saltado: 4 ¡HAS GANADO!|19' },
               { c: P`$s = []; foreach ([4, 4, 4, 4, 4] as $t) correr($s, $t); echo correr($s, 1);`, e: 'La carrera ha terminado' },
               { c: P`$s = []; echo correr($s, 5);`, e: 'Salto no válido' },
               { c: P`$s = []; correr($s, 3); reiniciar($s); echo $s["posicion"];`, e: '0' },
               { c: P`$c = explode("<td", circuito(3)); echo count($c) - 1, "|", str_contains($c[4], "&#9816") ? "caballo en la 3" : "no";`, e: '20|caballo en la 3' } ],
      pista: 'Guarda <code>$s["posicion"]</code> con <code>??=</code> y usa <code>min(META, ...)</code> para no pasarte del final.',
      sol: P`<?php
const META = 19;

function correr(array &$s, int $salto): string {
    $s["posicion"] ??= 0;
    if ($s["posicion"] >= META) {
        return "La carrera ha terminado";
    }
    if ($salto < 1 || $salto > 4) {
        return "Salto no válido";
    }
    $s["posicion"] = min(META, $s["posicion"] + $salto);
    if ($s["posicion"] === META) {
        return "Has saltado: $salto ¡HAS GANADO!";
    }
    return "Has saltado: $salto";
}

function reiniciar(array &$s): void {
    $s["posicion"] = 0;
}

function circuito(int $pos): string {
    $html = "<table border='1'><tr>";
    for ($i = 0; $i <= META; $i++) {
        $html .= "<td style='width:30px;height:30px'>" . ($i === $pos ? "&#9816;" : "") . "</td>";
    }
    return $html . "</tr></table>";
}
` },
    { id: 'pE3', prof: true, grupo: 'dibujo', t: 'La cruz', dif: 3, modo: 'html', origen: 'Examen ex_php_des, ejercicio 3 (2,5 puntos)',
      enun: `Se desea hacer una cruz, en el caso que falte el campo del tamaño o esté fuera de rango deberá mostrar un mensaje. En estos ejemplos ha salido la cruz de 5 y de 7. El formulario tiene "Tamaño (1 a 25)", "Color" y un botón "Dibujar".<br><small>Para la corrección: campos <code>tam</code> y <code>color</code>, botón <code>dibujar</code>; pinta la cruz en una tabla de tam × tam con las celdas de la fila y la columna centrales del color elegido (en su <code>style</code>); si el tamaño falta o no está entre 1 y 25, muestra un mensaje que contenga "Tamaño".</small>`,
      starter: P`<?php
// $_POST["tam"], $_POST["color"], $_POST["dibujar"]
?>
<h1>LA CRUZ</h1>
<form method="post">

</form>
`,
      escenarios: [
        { nombre: 'Cruz de 5 en rojo', pre: P`$_POST = ["tam" => "5", "color" => "#ff0000", "dibujar" => ""];`, checks: [ { msg: 'Tabla 5 × 5 con la cruz en #ff0000', fn: d => esCruz(d, 5, '#ff0000') } ] },
        { nombre: 'Cruz de 7 en azul', pre: P`$_POST = ["tam" => "7", "color" => "#0000ff", "dibujar" => ""];`, checks: [ { msg: 'Tabla 7 × 7 con la cruz en #0000ff', fn: d => esCruz(d, 7, '#0000ff') } ] },
        { nombre: 'Sin tamaño', pre: P`$_POST = ["tam" => "", "color" => "#ff0000", "dibujar" => ""];`, checks: [ { msg: 'Muestra el mensaje y no pinta la cruz', fn: d => /tama[ñn]o/i.test(texto(d.body)) && !sel(d, 'td[style*="#ff0000"]') } ] },
        { nombre: 'Tamaño 30', pre: P`$_POST = ["tam" => "30", "color" => "#ff0000", "dibujar" => ""];`, checks: [ { msg: 'Muestra el mensaje y no pinta la cruz', fn: d => /tama[ñn]o/i.test(texto(d.body)) && !sel(d, 'td[style*="#ff0000"]') } ] },
        { nombre: 'Sin enviar', pre: P`$_POST = [];`, checks: [ { msg: 'Muestra el formulario sin avisos', fn: (d, out) => sel(d, '[name="tam"]') && sel(d, '[name="color"]') && !/Warning/.test(out) } ] }
      ],
      pista: 'Valida con <code>filter_var($tam, FILTER_VALIDATE_INT, ["options" =&gt; ["min_range" =&gt; 1, "max_range" =&gt; 25]])</code>. La celda se pinta si <code>$i == $mitad || $j == $mitad</code>, con <code>$mitad = intdiv($n, 2)</code>.',
      sol: P`<?php
$tam = $_POST["tam"] ?? "";
$color = $_POST["color"] ?? "#ff0000";
if (!preg_match('/^#[0-9a-f]{6}$/i', $color)) {
    $color = "#ff0000";
}
$n = false;
$error = "";
if (isset($_POST["dibujar"])) {
    $n = filter_var($tam, FILTER_VALIDATE_INT, ["options" => ["min_range" => 1, "max_range" => 25]]);
    if ($n === false) {
        $error = "Tamaño no válido: debe estar entre 1 y 25";
    }
}
?>
<h1>LA CRUZ</h1>
<form method="post">
    Tamaño (1 a 25): <input type="number" name="tam" value="<?= htmlspecialchars($tam) ?>"><br>
    Color: <input type="color" name="color" value="<?= $color ?>"><br>
    <button name="dibujar">Dibujar</button>
</form>
<?php
if ($error !== "") {
    echo "<p style='color:red'>$error</p>";
} elseif ($n !== false) {
    $mitad = intdiv($n, 2);
    echo "<table>";
    for ($i = 0; $i < $n; $i++) {
        echo "<tr>";
        for ($j = 0; $j < $n; $j++) {
            if ($i === $mitad || $j === $mitad) {
                echo "<td style='width:24px;height:24px;border-radius:50%;background:$color'></td>";
            } else {
                echo "<td style='width:24px;height:24px'></td>";
            }
        }
        echo "</tr>";
    }
    echo "</table>";
}
` },
    { id: 'pE4', prof: true, grupo: 'juego', t: 'Tragaperras', dif: 2, origen: 'Examen ex_php_des, ejercicio 4 (2,5 puntos)',
      enun: `Queremos ser la competencia directa de la página de apuestas 888, por tanto vamos a desarrollar una máquina tragaperras, en la cual habrá dos botones «meter moneda» y «jugar». <strong>Meter moneda</strong> irá incrementando el número de partidas que le quedan por jugar. <strong>Jugar</strong> lanza una partida donde genera aleatoriamente diferentes frutas, en caso de salir todas iguales ganas la partida. Sólo debe regenerar las frutas cuando se clique este botón. Cada partida que se juegue irá decrementando el número de monedas. Sólo se puede jugar si el número de monedas es mayor a 0. En caso de ganar deberá irse a otra página web indicando que has ganado.<br><small>Para la corrección: <code>meterMoneda(array &amp;$s): int</code> devuelve las monedas; <code>jugar(array &amp;$s, array $frutas): string</code> devuelve <code>"No te quedan partidas"</code> sin monedas, <code>"ganador.php"</code> si las frutas son iguales y si no <code>"Te quedan N partidas"</code>, guardando las frutas en <code>$s["frutas"]</code>. En la página, las frutas saldrían de <code>array_rand</code>.</small>`,
      starter: P`<?php
function meterMoneda(array &$s): int {
    // ...
}

function jugar(array &$s, array $frutas): string {
    // ...
}
`,
      tests: [ { c: P`$s = []; echo jugar($s, ["fresa", "uva", "uva"]);`, e: 'No te quedan partidas' },
               { c: P`$s = []; meterMoneda($s); meterMoneda($s); meterMoneda($s); echo meterMoneda($s), " | ", jugar($s, ["fresa", "uva", "uva"]);`, e: '4 | Te quedan 3 partidas' },
               { c: P`$s = []; meterMoneda($s); echo jugar($s, ["uva", "uva", "uva"]), " | ", $s["monedas"];`, e: 'ganador.php | 0' },
               { c: P`$s = []; meterMoneda($s); jugar($s, ["fresa", "uva", "limón"]); echo implode(",", $s["frutas"]), " | ", jugar($s, ["uva", "uva", "uva"]);`, e: 'fresa,uva,limón | No te quedan partidas' } ],
      pista: 'Todas iguales: <code>count(array_unique($frutas)) === 1</code>. En la página real: <code>header("Location: ganador.php"); exit;</code>.',
      sol: P`<?php
function meterMoneda(array &$s): int {
    $s["monedas"] = ($s["monedas"] ?? 0) + 1;
    return $s["monedas"];
}

function jugar(array &$s, array $frutas): string {
    if (($s["monedas"] ?? 0) <= 0) {
        return "No te quedan partidas";
    }
    $s["monedas"]--;
    $s["frutas"] = $frutas;
    if (count(array_unique($frutas)) === 1) {
        return "ganador.php";
    }
    return "Te quedan {$s["monedas"]} partidas";
}
` },
    { id: 'pE5', prof: true, grupo: 'juego', t: 'Ruleta de la suerte', dif: 3, origen: 'Examen ex_des_sintaxis (3 puntos)',
      enun: `Se desea hacer el juego de una ruleta de la suerte, donde introduciremos números (dentro del input tipo text); en caso de detectar uno repetido debe mostrarlo como que ya está almacenado. Como máximo puedes introducir 8 números. Una vez hayamos introducido los números deseados tenemos 6 intentos, cuando acertemos se mostrarán los aciertos. Una vez finalice el número de intentos debe mostrarse el número de aciertos.<br><small>Para la corrección: <code>introducirNumero(array &amp;$s, string $entrada)</code> acepta del 0 al 36 (si no, <code>"Introduce un número del 0 al 36"</code>) y responde <code>"El número 12 ya está almacenado"</code>, <code>"Ya has introducido 8 números"</code> o <code>"Número 12 almacenado"</code>. <code>jugarRuleta(array &amp;$s, int $sale)</code> responde <code>"¡Felicidades! Has acertado el número: 1."</code> o <code>"Lo siento, no has acertado el número: 12."</code>, seguido de <code>" Te quedan 5 intentos"</code> o, en el último, <code>" Fin del juego. Aciertos: 2"</code>; sin números, <code>"Primero introduce tus números"</code>; acabado, <code>"Fin del juego. Aciertos: 2"</code>.</small>`,
      starter: P`<?php
function introducirNumero(array &$s, string $entrada): string {
    // ...
}

function jugarRuleta(array &$s, int $sale): string {
    // ...
}
`,
      tests: [ { c: P`$s = []; echo introducirNumero($s, "12");`, e: 'Número 12 almacenado' }, { c: P`$s = []; introducirNumero($s, "12"); echo introducirNumero($s, "12");`, e: 'El número 12 ya está almacenado' },
               { c: P`$s = []; echo introducirNumero($s, "40"), " | ", introducirNumero($s, "hola");`, e: 'Introduce un número del 0 al 36 | Introduce un número del 0 al 36' },
               { c: P`$s = []; foreach ([2, 5, 18, 10, 3, 7, 15, 20] as $n) introducirNumero($s, (string)$n); echo introducirNumero($s, "9");`, e: 'Ya has introducido 8 números' },
               { c: P`$s = []; introducirNumero($s, "1"); echo jugarRuleta($s, 1), " | ", jugarRuleta($s, 12);`, e: '¡Felicidades! Has acertado el número: 1. Te quedan 5 intentos | Lo siento, no has acertado el número: 12. Te quedan 4 intentos' },
               { c: P`$s = []; introducirNumero($s, "7"); foreach ([1, 7, 2, 3, 4] as $b) jugarRuleta($s, $b); echo jugarRuleta($s, 7), " | ", jugarRuleta($s, 7);`, e: '¡Felicidades! Has acertado el número: 7. Fin del juego. Aciertos: 2 | Fin del juego. Aciertos: 2' },
               { c: P`$s = []; echo jugarRuleta($s, 3);`, e: 'Primero introduce tus números' } ],
      pista: '<code>$s["numeros"] ??= []</code>, <code>$s["intentos"] ??= 6</code>, <code>$s["aciertos"] ??= 0</code>. Compara siempre como enteros con <code>in_array(..., true)</code>.',
      sol: P`<?php
function introducirNumero(array &$s, string $entrada): string {
    $s["numeros"] ??= [];
    $entrada = trim($entrada);
    if (!ctype_digit($entrada) || (int)$entrada > 36) {
        return "Introduce un número del 0 al 36";
    }
    $n = (int)$entrada;
    if (in_array($n, $s["numeros"], true)) {
        return "El número $n ya está almacenado";
    }
    if (count($s["numeros"]) >= 8) {
        return "Ya has introducido 8 números";
    }
    $s["numeros"][] = $n;
    return "Número $n almacenado";
}

function jugarRuleta(array &$s, int $sale): string {
    if (empty($s["numeros"])) {
        return "Primero introduce tus números";
    }
    $s["intentos"] ??= 6;
    $s["aciertos"] ??= 0;
    if ($s["intentos"] === 0) {
        return "Fin del juego. Aciertos: {$s["aciertos"]}";
    }
    $s["intentos"]--;
    if (in_array($sale, $s["numeros"], true)) {
        $s["aciertos"]++;
        $mensaje = "¡Felicidades! Has acertado el número: $sale.";
    } else {
        $mensaje = "Lo siento, no has acertado el número: $sale.";
    }
    if ($s["intentos"] === 0) {
        return "$mensaje Fin del juego. Aciertos: {$s["aciertos"]}";
    }
    return "$mensaje Te quedan {$s["intentos"]} intentos";
}
` },
    { id: 'pE6', prof: true, grupo: 'juego', t: 'Hundir la flota', dif: 3, origen: 'Examen ex_des_sintaxis (3 puntos)',
      enun: `Se desea hacer el clásico juego de hundir la flota donde tendremos una tabla de 8x8, en cada casilla se encuentra oculto un portaviones (4), submarino (3), destructor (2), fragata (1) y en caso de no haber nada en esa celda se considera un 0. La idea es lanzar un torpedo (tenemos 5) donde si colisiona con un navío nos apuntaremos un hundimiento; es importante recordar que hacemos lanzamiento en función de <u>su posición</u> y no comparando su valor. NOTA: para hacer los formularios en línea sería recomendable poner <code>&lt;form style="display:inline-block; margin:2px" method="post" action=""&gt;</code>.<br><small>Para la corrección: <code>iniciarFlota(array &amp;$s, array $tablero)</code> y <code>lanzarTorpedo(array &amp;$s, int $fila, int $col)</code>, que responde <code>"Has pulsado el botón en la fila: 4, columna: 5, navío tipo: 1. NÚMERO HUNDIMIENTOS: 1"</code>; <code>"Ya has disparado en esa casilla"</code> y <code>"Casilla fuera del tablero"</code> no gastan torpedo; sin torpedos, <code>"No te quedan torpedos. NÚMERO HUNDIMIENTOS: N"</code>.</small>`,
      starter: P`<?php
function iniciarFlota(array &$s, array $tablero): void {
    // ...
}

function lanzarTorpedo(array &$s, int $fila, int $col): string {
    // ...
}
`,
      tests: [ { c: P`$t = array_fill(0, 8, array_fill(0, 8, 0)); $t[4][5] = 1; $s = []; iniciarFlota($s, $t); echo lanzarTorpedo($s, 4, 5);`, e: 'Has pulsado el botón en la fila: 4, columna: 5, navío tipo: 1. NÚMERO HUNDIMIENTOS: 1' },
               { c: P`$t = array_fill(0, 8, array_fill(0, 8, 0)); $s = []; iniciarFlota($s, $t); echo lanzarTorpedo($s, 0, 0);`, e: 'Has pulsado el botón en la fila: 0, columna: 0, navío tipo: 0. NÚMERO HUNDIMIENTOS: 0' },
               { c: P`$t = array_fill(0, 8, array_fill(0, 8, 0)); $s = []; iniciarFlota($s, $t); lanzarTorpedo($s, 1, 1); echo lanzarTorpedo($s, 1, 1), " | ", lanzarTorpedo($s, 8, 0), " | ", $s["torpedos"];`, e: 'Ya has disparado en esa casilla | Casilla fuera del tablero | 4' },
               { c: P`$t = array_fill(0, 8, array_fill(0, 8, 0)); $t[0][0] = 4; $t[2][3] = 3; $s = []; iniciarFlota($s, $t); foreach ([[0, 0], [2, 3], [5, 5], [6, 6], [7, 7]] as [$f, $c]) lanzarTorpedo($s, $f, $c); echo lanzarTorpedo($s, 1, 1);`, e: 'No te quedan torpedos. NÚMERO HUNDIMIENTOS: 2' } ],
      pista: 'El botón de cada casilla envía su posición (<code>value="4-5"</code>); aquí recibes ya la fila y la columna. Guarda los disparos como <code>"$fila-$col"</code>.',
      sol: P`<?php
function iniciarFlota(array &$s, array $tablero): void {
    $s["tablero"] = $tablero;
    $s["torpedos"] = 5;
    $s["hundimientos"] = 0;
    $s["disparos"] = [];
}

function lanzarTorpedo(array &$s, int $fila, int $col): string {
    if ($s["torpedos"] === 0) {
        return "No te quedan torpedos. NÚMERO HUNDIMIENTOS: {$s["hundimientos"]}";
    }
    if (!isset($s["tablero"][$fila][$col])) {
        return "Casilla fuera del tablero";
    }
    if (in_array("$fila-$col", $s["disparos"], true)) {
        return "Ya has disparado en esa casilla";
    }
    $s["disparos"][] = "$fila-$col";
    $s["torpedos"]--;
    $tipo = $s["tablero"][$fila][$col];
    if ($tipo > 0) {
        $s["hundimientos"]++;
    }
    return "Has pulsado el botón en la fila: $fila, columna: $col, navío tipo: $tipo. NÚMERO HUNDIMIENTOS: {$s["hundimientos"]}";
}
` },
    { id: 'pE7', prof: true, grupo: 'dibujo', t: 'Gráfica aleatoria', dif: 2, modo: 'html', origen: 'Examen ex_des_sintaxis (2 puntos)',
      enun: `Queremos construir una gráfica que controle la cantidad de veces que sale un dado, por ello, en el caso que salga un 1 corresponderá a la primera columna, en caso de salir un 2 a la segunda... se tiene que almacenar el número de veces que aparece. Se debe hacer uso de array para almacenar la información. Luego deberá mostrarse el total de veces que han salido los dados. Nota (CSS del enunciado): <code>div { background-color: blue; height: 50px; color: white; display: flex; justify-content: center; align-items: center; margin: 1px; }</code><br><small>Para la corrección: simula 20 tiradas con <code>rand(1, 6)</code>, pinta un <code>&lt;div&gt;</code> por cara (6) con el número de veces dentro y un ancho proporcional, y al final <code>Total: 20</code>.</small>`,
      starter: P`<style>
div { background-color: blue; height: 50px; color: white; display: flex; justify-content: center; align-items: center; margin: 1px; }
</style>
<?php
// Simula 20 tiradas y pinta la gráfica
`,
      checks: [
        { msg: 'Usa rand y un array para contar', fn: (d, o, code) => /rand\s*\(|random_int/.test(code) && /array_fill|\[\s*\]|array\s*\(/.test(code) },
        { msg: '6 barras (div) con un número dentro', fn: d => [...d.querySelectorAll('div')].filter(x => /^\d+$/.test(texto(x))).length === 6 },
        { msg: 'Cada barra tiene un ancho proporcional a su número', fn: d => { const b = [...d.querySelectorAll('div')].filter(x => /^\d+$/.test(texto(x))); const r = b.filter(x => +texto(x) > 0).map(x => { const w = (x.getAttribute('style') || '').match(/width\s*:\s*(\d+)/); return w ? +w[1] / +texto(x) : NaN; }).filter(v => !isNaN(v) && isFinite(v)); return b.length === 6 && b.every(x => /width/.test(x.getAttribute('style') || '')) && (r.length < 2 || r.every(v => Math.abs(v - r[0]) < 0.5)); } },
        { msg: 'Las barras suman 20 y se muestra "Total: 20"', fn: d => { const b = [...d.querySelectorAll('div')].filter(x => /^\d+$/.test(texto(x))).map(x => +texto(x)); return b.reduce((a, x) => a + x, 0) === 20 && /Total:?\s*20\b/i.test(d.body.textContent.replace(/(\d)(?=[A-Za-z])/g, '$1 ')); } }
      ],
      pista: '<code>$veces = array_fill(1, 6, 0);</code> y en el bucle <code>$veces[rand(1, 6)]++;</code>. Ancho: <code>style="width: " . ($n * 40) . "px"</code>.',
      sol: P`<style>
div { background-color: blue; height: 50px; color: white; display: flex; justify-content: center; align-items: center; margin: 1px; }
</style>
<?php
$veces = array_fill(1, 6, 0);
for ($i = 0; $i < 20; $i++) {
    $veces[rand(1, 6)]++;
}
foreach ($veces as $cara => $n) {
    $ancho = $n * 40;
    echo "<div style=\"width: {$ancho}px\" title=\"Cara $cara\">$n</div>";
}
echo "<p>Total: " . array_sum($veces) . "</p>";
` },
    { id: 'pE8', prof: true, grupo: 'texto', t: 'Registro de secretaría', dif: 2, origen: 'Examen ex_des_sintaxis (2 puntos)',
      enun: `Se nos contrata para realizar una aplicación donde se registre a todos los usuarios en el sistema, por ello, pediremos mediante un formulario el nombre, apellido, dni/nie y un radio button donde indique si está matriculado o no (sí o no). Hay que contemplar que hay alumnos con nombres compuestos y también con un único apellido. Se deberá generar un fichero de texto "registro.ex" donde se deberá tener el siguiente formato y con saltos de línea entre cada alumno.<br><code>rafael;nadal pareda;12345678V;sí;r.nadalpareda@alu.edu.gva.es</code><br><small>Para la corrección: <code>lineaRegistro(array $post): string</code> con las claves <code>nombre</code>, <code>apellido</code>, <code>dni</code> y <code>matriculado</code> ("si" o "no"); devuelve "" si falta algo. <code>guardarRegistro(string $ruta, array $post): bool</code> añade la línea al fichero.</small>`,
      starter: P`<?php
function lineaRegistro(array $post): string {
    // ...
}

function guardarRegistro(string $ruta, array $post): bool {
    // ...
}
`,
      tests: [ { c: P`echo lineaRegistro(["nombre" => "Rafael", "apellido" => "Nadal Pareda", "dni" => "12345678v", "matriculado" => "si"]);`, e: 'rafael;nadal pareda;12345678V;sí;r.nadalpareda@alu.edu.gva.es' },
               { c: P`echo lineaRegistro(["nombre" => "Juan Carlos", "apellido" => "Ferrero", "dni" => "X1234567L", "matriculado" => "no"]);`, e: 'juan carlos;ferrero;X1234567L;no;j.ferrero@alu.edu.gva.es' },
               { c: P`echo "[" . lineaRegistro(["nombre" => "Ana", "apellido" => "", "dni" => "1", "matriculado" => "si"]) . "]";`, e: '[]' },
               { c: P`@unlink("/tmp/registro.ex"); guardarRegistro("/tmp/registro.ex", ["nombre" => "Ana", "apellido" => "Gil", "dni" => "1A", "matriculado" => "si"]); var_export(guardarRegistro("/tmp/registro.ex", ["nombre" => "Eva"])); echo "|", trim(file_get_contents("/tmp/registro.ex"));`, e: 'false|ana;gil;1A;sí;a.gil@alu.edu.gva.es' } ],
      pista: 'Nombre y apellidos en minúsculas con <code>mb_strtolower</code>; el correo es la primera letra del nombre, un punto y los apellidos sin espacios.',
      sol: P`<?php
function lineaRegistro(array $post): string {
    $nombre = mb_strtolower(trim($post["nombre"] ?? ""));
    $apellido = mb_strtolower(trim(preg_replace('/\s+/', " ", $post["apellido"] ?? "")));
    $dni = strtoupper(trim($post["dni"] ?? ""));
    $matriculado = $post["matriculado"] ?? "";
    if ($nombre === "" || $apellido === "" || $dni === "" || !in_array($matriculado, ["si", "no"], true)) {
        return "";
    }
    $email = mb_substr($nombre, 0, 1) . "." . str_replace(" ", "", $apellido) . "@alu.edu.gva.es";
    return "$nombre;$apellido;$dni;" . ($matriculado === "si" ? "sí" : "no") . ";$email";
}

function guardarRegistro(string $ruta, array $post): bool {
    $linea = lineaRegistro($post);
    if ($linea === "") {
        return false;
    }
    file_put_contents($ruta, $linea . PHP_EOL, FILE_APPEND);
    return true;
}
` }
  ],
  proyectos: [
    { id: 'ppx1', t: 'Examen de práctica "ex_php_des"', origen: 'Prueba práctica del profesor', propuesto: true,
      enun: 'Hazlo entero en tu Docker y con tiempo, como el día del examen: 1. importación de emails desde <code>datos.ex</code> a <code>emails.jul</code> (2 puntos); 2. carrera del caballo con botones correr y reset (3 puntos); 3. la cruz con tamaño y color (2,5 puntos); 4. tragaperras con «meter moneda» y «jugar» que lleva a otra página al ganar (2,5 puntos). Los retos de esta estación son la lógica de cada ejercicio.',
      pasos: [ 'Lee los cuatro enunciados completos en los retos y elige el orden.', 'Monta primero la parte con sesión (caballo y tragaperras) y su botón de reinicio.', 'Prueba los emails con nombres compuestos y con un solo apellido.', 'Valida el tamaño de la cruz vacío y fuera de rango.' ] },
    { id: 'ppx2', t: 'Examen de práctica "ex_des_sintaxis"', origen: 'Prueba práctica del profesor', propuesto: true,
      enun: 'Los cuatro ejercicios del segundo examen: ruleta de la suerte (3 puntos), hundir la flota (3 puntos), gráfica aleatoria (2 puntos) y registro de secretaría en <code>registro.ex</code> (2 puntos).',
      pasos: [ 'Ruleta: input de texto, botones Insertar números, Jugar y Reiniciar.', 'Flota: tabla 8 × 8 de botones con formularios en línea, cada uno con su posición.', 'Gráfica: botones Lanzar y Reiniciar, contadores en sesión.', 'Registro: formulario con radio sí/no y <code>FILE_APPEND</code>.' ] }
  ]
};

/* ═══════════ UD05 ═══════════ */
PR.ud05 = {
  teoria: [
    { h: 'Ejemplo de parámetros variables de los apuntes', p: 'Antes de <code>...$args</code> se usaban <code>func_num_args()</code> y <code>func_get_arg($i)</code>. Estas funciones no se pueden pasar como parámetro a otra función: si lo necesitas, guarda antes su resultado en una variable. Los argumentos con nombre se tienen que poner después de los que no lo tienen.',
      code: P`<?php
function sumaParametros() {
    if (func_num_args() == 0) {
        return false;
    }
    $suma = 0;
    for ($i = 0; $i < func_num_args(); $i++) {
        $suma += func_get_arg($i);
    }
    return $suma;
}
echo sumaParametros(1, 5, 9), "\n";   // 15

function nombrePorDefecto($nombre, $apellido = "Noguera") {
    return "Me llamo $nombre apellido $apellido";
}
echo nombrePorDefecto("Julio"), "\n";
echo nombrePorDefecto("Estefania", "Pereda");` }
  ],
  quiz: [],
  retos: [
    { id: 'pFn1', prof: true, t: 'esPar, arrayAleatorio y arrayPares', dif: 1,
      enun: `Crea las siguientes funciones:<br>• Una función que averigüe si un número es par: <code>esPar(int $num): bool</code><br>• Una función que devuelva un array de tamaño $tam con números aleatorios comprendidos entre $min y $max: <code>arrayAleatorio(int $tam, int $min, int $max): array</code><br>• Una función que reciba un $array por referencia y devuelva la cantidad de números pares que hay almacenados: <code>arrayPares(array &amp;$array): int</code><br>Para probar las funciones, haz uso tanto de paso de argumentos posicionales como argumentos con nombre.`,
      starter: P`<?php
function esPar(int $num): bool {
    // ...
}

function arrayAleatorio(int $tam, int $min, int $max): array {
    // ...
}

function arrayPares(array &$array): int {
    // ...
}
`,
      tests: [ { c: P`var_export(esPar(4)); echo " "; var_export(esPar(7)); echo " "; var_export(esPar(num: -2));`, e: 'true false true' },
               { c: P`$a = arrayAleatorio(10, 1, 6); echo count($a), "|", (min($a) >= 1 && max($a) <= 6) ? "ok" : "fuera de rango";`, e: '10|ok' },
               { c: P`echo implode(",", arrayAleatorio(tam: 3, min: 5, max: 5));`, e: '5,5,5' },
               { c: P`$v = [1, 2, 3, 4, 6]; echo arrayPares($v);`, e: '3' }, { c: P`$v = []; echo arrayPares($v);`, e: '0' } ],
      pista: 'Reutiliza <code>esPar()</code> dentro de <code>arrayPares()</code>.',
      sol: P`<?php
function esPar(int $num): bool {
    return $num % 2 === 0;
}

function arrayAleatorio(int $tam, int $min, int $max): array {
    $resultado = [];
    for ($i = 0; $i < $tam; $i++) {
        $resultado[] = rand($min, $max);
    }
    return $resultado;
}

function arrayPares(array &$array): int {
    $pares = 0;
    foreach ($array as $numero) {
        if (esPar($numero)) {
            $pares++;
        }
    }
    return $pares;
}
` },
    { id: 'pFn2', prof: true, t: 'mayor y concatenar', dif: 2,
      enun: `Crea las siguientes funciones:<br>• Una función que devuelva el mayor de todos los números recibidos como parámetros: <code>function mayor(): int</code>. Utiliza las funciones <code>func_get_args()</code>, etc... No puedes usar la función <code>max()</code>.<br>• Una función que concatene todos los parámetros recibidos separándolos con un espacio: <code>function concatenar(...$palabras): string</code>. Utiliza el operador <code>...</code>.`,
      starter: P`<?php
function mayor(): int {
    // ...
}

function concatenar(...$palabras): string {
    // ...
}
`,
      tests: [ { c: P`echo mayor(3, 9, -2);`, e: '9' }, { c: P`echo mayor(-5, -1);`, e: '-1' }, { c: P`echo concatenar("hola", "que", "tal");`, e: 'hola que tal' }, { c: P`echo "[" . concatenar() . "]";`, e: '[]' }, { c: P`echo concatenar(...["PHP", "mola"]);`, e: 'PHP mola' } ],
      requerido: [ { re: P`func_get_args|func_get_arg|func_num_args`, msg: 'mayor() usa func_get_args()' } ],
      prohibido: [ { re: P`\bmax\s*\(`, msg: 'No se usa max()' } ],
      pista: '<code>$nums = func_get_args(); $mayor = $nums[0];</code> y compara. Para concatenar, <code>implode(" ", $palabras)</code>.',
      sol: P`<?php
function mayor(): int {
    $nums = func_get_args();
    $mayor = $nums[0];
    foreach ($nums as $n) {
        if ($n > $mayor) {
            $mayor = $n;
        }
    }
    return $mayor;
}

function concatenar(...$palabras): string {
    return implode(" ", $palabras);
}
` },
    { id: 'pFn3', prof: true, t: 'Funciones de dígitos', dif: 2,
      enun: `Añade las siguientes funciones:<br>• <code>digitos(int $num): int</code> → devuelve la cantidad de dígitos de un número.<br>• <code>digitoN(int $num, int $pos): int</code> → devuelve el dígito que ocupa, empezando por la izquierda, la posición $pos.<br>• <code>quitaPorDetras(int $num, int $cant): int</code> → le quita por detrás (derecha) $cant dígitos.<br>• <code>quitaPorDelante(int $num, int $cant): int</code> → le quita por delante (izquierda) $cant dígitos.<br>Para probar las funciones, haz uso tanto de paso de argumentos posicionales como argumentos con nombre.<br><small>Para la corrección: la primera posición es la 0, como en los arrays; si quitas todos los dígitos, el resultado es 0.</small>`,
      starter: P`<?php
function digitos(int $num): int {
    // ...
}

function digitoN(int $num, int $pos): int {
    // ...
}

function quitaPorDetras(int $num, int $cant): int {
    // ...
}

function quitaPorDelante(int $num, int $cant): int {
    // ...
}
`,
      tests: [ { c: P`echo digitos(12345), " ", digitos(7), " ", digitos(0);`, e: '5 1 1' }, { c: P`echo digitoN(12345, 0), " ", digitoN(num: 9876, pos: 2);`, e: '1 7' },
               { c: P`echo quitaPorDetras(12345, 2), " ", quitaPorDetras(num: 12345, cant: 0);`, e: '123 12345' }, { c: P`echo quitaPorDelante(12345, 2), " ", quitaPorDelante(cant: 5, num: 12345);`, e: '345 0' } ],
      pista: 'Con cadenas: <code>strlen((string)$num)</code>, <code>((string)$num)[$pos]</code> y <code>substr</code>. Con matemáticas: <code>intdiv($num, 10 ** $cant)</code> quita por detrás y <code>$num % 10 ** (digitos - cant)</code> por delante.',
      sol: P`<?php
function digitos(int $num): int {
    return strlen((string)abs($num));
}

function digitoN(int $num, int $pos): int {
    return (int)((string)abs($num))[$pos];
}

function quitaPorDetras(int $num, int $cant): int {
    return intdiv($num, 10 ** $cant);
}

function quitaPorDelante(int $num, int $cant): int {
    $quedan = digitos($num) - $cant;
    return $quedan <= 0 ? 0 : $num % (10 ** $quedan);
}
` }
  ],
  proyectos: []
};

/* ═══════════ UD08 ═══════════ */
PR.ud08 = {
  teoria: [
    { h: 'Getters, setters y visibilidad en la herencia', p: 'Un getter consulta una propiedad y un setter la modifica validando el valor. No hace falta crearlos para todo: expón solo las operaciones que el resto del programa necesite. Una propiedad <code>private</code> del padre sigue siendo del padre: la hija no puede leerla directamente, pero sí puede usar los métodos públicos del padre que la manejan.',
      code: P`<?php
declare(strict_types=1);

class Persona {
    private string $nombre;

    public function setNombre(string $nombre): void {
        $nombre = trim($nombre);
        if ($nombre === '') {
            throw new InvalidArgumentException('El nombre no puede estar vacío');
        }
        $this->nombre = $nombre;
    }
    public function getNombre(): string {
        return $this->nombre;
    }
}

class Padre {
    public string $publica = 'Pública';
    protected string $protegida = 'Protegida';
    private string $privada = 'Privada';
    public function mostrarPrivada(): string { return $this->privada; }
}
class Hija extends Padre {
    public function mostrarProtegida(): string { return $this->protegida; }
}

$p = new Persona();
$p->setNombre("Ada");
echo $p->getNombre(), "\n";
$h = new Hija();
echo $h->publica, " ", $h->mostrarProtegida(), " ", $h->mostrarPrivada();` },
    { h: 'Polimorfismo: el ejemplo de los profesionales', p: 'Varias clases cumplen la misma interfaz y cada una implementa el método a su manera; una función trabaja con todas sin saber cuál es cuál.',
      code: P`<?php
declare(strict_types=1);

interface Profesional {
    public function cortar(): string;
}
class Sastre implements Profesional {
    public function __construct(private string $nombre) {}
    public function cortar(): string { return "{$this->nombre} (Sastre): corta la tela siguiendo el patrón."; }
}
class Pescador implements Profesional {
    public function __construct(private string $nombre) {}
    public function cortar(): string { return "{$this->nombre} (Pescador): filetea el pescado en la lonja."; }
}
class Cirujano implements Profesional {
    public function __construct(private string $nombre) {}
    public function cortar(): string { return "{$this->nombre} (Cirujano): hace una incisión con el bisturí."; }
}

function iniciarJornada(array $equipo): void {
    foreach ($equipo as $persona) {
        echo $persona->cortar() . "\n";
    }
}
iniciarJornada([new Sastre("Elena"), new Pescador("Vicente"), new Cirujano("Dra. Navarro")]);` },
    { h: '¿Interfaz o clase abstracta?', p: 'Una <strong>interfaz</strong> define un contrato que pueden cumplir clases no relacionadas, una clase puede implementar varias, declara métodos y constantes pero no estado, y no aporta implementación. Una <strong>clase abstracta</strong> es la base común de una familia de clases, solo se puede extender una, puede tener propiedades y métodos ya implementados y aporta comportamiento compartido. <code>final</code> controla la herencia (no se puede extender o sobrescribir) y <code>readonly</code> controla la reasignación de propiedades: no los confundas. Con <code>::</code>, <code>self</code> es la clase donde se escribe el código, <code>parent</code> la clase padre y <code>static</code> la clase llamada en tiempo de ejecución.' },
    { h: 'Métodos mágicos y comparar objetos', p: 'Además de <code>__construct</code>, <code>__destruct</code> y <code>__toString</code>: <code>__invoke()</code> se ejecuta al llamar al objeto como función; <code>__get</code>/<code>__set</code>/<code>__isset</code>/<code>__unset</code> al acceder a propiedades inaccesibles o inexistentes; <code>__call</code>/<code>__callStatic</code> al llamar a métodos inexistentes; <code>__clone</code> al clonar. No abuses: ocultan errores. Al comparar objetos, <code>==</code> es true si son de la misma clase con los mismos valores y <code>===</code> solo si son la misma instancia.',
      code: P`<?php
class Saludo {
    public function __construct(private string $nombre) {}
    public function __toString(): string { return 'Hola, ' . $this->nombre; }
    public function __invoke(): string { return 'Se ha llamado al objeto como una función'; }
}
$saludo = new Saludo('Ada');
echo $saludo, "\n", $saludo(), "\n";

class Datos {
    private array $valores = [];
    public function __set(string $nombre, mixed $valor): void { $this->valores[$nombre] = $valor; }
    public function __get(string $nombre): mixed { return $this->valores[$nombre] ?? null; }
}
$d = new Datos();
$d->color = 'azul';
echo $d->color, "\n";

$a = new stdClass(); $a->numero = 5;
$b = new stdClass(); $b->numero = 5;
$c = $a;
var_dump($a == $b, $a === $b, $a === $c);` },
    { h: 'Introspección y buenas prácticas', p: 'Funciones para examinar objetos: <code>get_class</code>, <code>get_parent_class</code>, <code>class_exists</code>, <code>interface_exists</code>, <code>trait_exists</code>, <code>method_exists</code>, <code>property_exists</code> (que exista no significa que sea accesible), <code>get_class_methods</code>, <code>get_object_vars</code> e <code>is_subclass_of</code>. Buenas prácticas de los apuntes: una responsabilidad por clase, encapsula el estado, valida los datos aunque tengan tipo, objetos siempre en estado válido desde el constructor, prefiere composición a herencia cuando encaje, programa contra interfaces, evita getters y setters innecesarios y el estado estático, sigue PSR-12 y usa excepciones para los errores.',
      code: P`<?php
class Producto {
    public function __construct(private string $codigo) {}
    public function getCodigo(): string { return $this->codigo; }
}
$p = new Producto('P-01');
echo get_class($p), "\n";
var_dump(method_exists($p, 'getCodigo'), property_exists($p, 'codigo'));
print_r(get_class_methods($p));` }
  ],
  quiz: [
    { q: '¿Qué imprime?', code: P`<?php
$a = new stdClass(); $a->n = 5;
$b = new stdClass(); $b->n = 5;
var_dump($a == $b, $a === $b);`, o: ['bool(true) bool(true)', 'bool(true) bool(false)', 'bool(false) bool(false)'], a: 1, chk: true, why: '== compara clase y valores; === exige que sea la misma instancia.' },
    { q: '¿Qué método mágico se ejecuta con <code>$objeto()</code>?', o: ['__call', '__invoke', '__get'], a: 1, why: '__invoke se ejecuta al usar el objeto como si fuera una función.' }
  ],
  retos: [
    { id: 'pO1', prof: true, t: 'Gimnasio de los Tamagotchis', dif: 1, origen: 'POO I, ejercicio 1',
      enun: `Tenemos una guardería de mascotas virtuales y necesitas controlar sus estadísticas básicas antes de que se rebelen. Crea una clase <code>Tamagotchi</code> con tres propiedades públicas tipadas: <code>public string $nombre;</code> <code>public int $hambre;</code> (de 0 a 100) y <code>public int $energia;</code> (de 0 a 100). Añade los siguientes métodos (recuerda devolver datos con return, sin usar echo dentro de la clase):<br>• <code>comer(): void</code> reduce $this-&gt;hambre en 30 puntos (sin bajar de 0) y sube $this-&gt;energia en 10.<br>• <code>hacerCrossfit(): void</code> sube $this-&gt;hambre en 40 puntos y reduce $this-&gt;energia en 50.<br>• <code>estaDeMalHumor(): bool</code> devuelve true si el hambre es mayor de 70 o la energía es menor de 20.<br>Misión: instancia dos Tamagotchis, pon a uno a hacer crossfit hasta que esté de mal humor, dale de comer al otro, e imprime su estado desde fuera de la clase.`,
      starter: P`<?php
declare(strict_types=1);

class Tamagotchi
{
    // ...
}
`,
      tests: [ { c: P`$t = new Tamagotchi(); $t->nombre = "Pocholo"; $t->hambre = 50; $t->energia = 40; $t->comer(); echo $t->hambre, " ", $t->energia;`, e: '20 50' },
               { c: P`$t = new Tamagotchi(); $t->nombre = "Brutus"; $t->hambre = 10; $t->energia = 30; $t->comer(); echo $t->hambre, " ", $t->energia;`, e: '0 40' },
               { c: P`$t = new Tamagotchi(); $t->nombre = "A"; $t->hambre = 20; $t->energia = 80; $t->hacerCrossfit(); echo $t->hambre, " ", $t->energia, " "; var_export($t->estaDeMalHumor());`, e: '60 30 false' },
               { c: P`$t = new Tamagotchi(); $t->nombre = "B"; $t->hambre = 50; $t->energia = 60; $t->hacerCrossfit(); var_export($t->estaDeMalHumor());`, e: 'true' } ],
      pista: '<code>$this-&gt;hambre = max(0, $this-&gt;hambre - 30);</code>',
      sol: P`<?php
declare(strict_types=1);

class Tamagotchi
{
    public string $nombre;
    public int $hambre;
    public int $energia;

    public function comer(): void
    {
        $this->hambre = max(0, $this->hambre - 30);
        $this->energia = min(100, $this->energia + 10);
    }

    public function hacerCrossfit(): void
    {
        $this->hambre = min(100, $this->hambre + 40);
        $this->energia = max(0, $this->energia - 50);
    }

    public function estaDeMalHumor(): bool
    {
        return $this->hambre > 70 || $this->energia < 20;
    }
}

$bicho1 = new Tamagotchi();
$bicho1->nombre = 'Pocholo';
$bicho1->hambre = 40;
$bicho1->energia = 60;
$bicho1->hacerCrossfit();

$bicho2 = new Tamagotchi();
$bicho2->nombre = 'Brutus';
$bicho2->hambre = 80;
$bicho2->energia = 50;
$bicho2->comer();

echo "{$bicho1->nombre}: hambre {$bicho1->hambre}, energía {$bicho1->energia}\n";
echo "{$bicho2->nombre}: hambre {$bicho2->hambre}, energía {$bicho2->energia}\n";
` },
    { id: 'pO2', prof: true, t: 'Máquina expendedora tacaña', dif: 2, origen: 'POO I, ejercicio 2',
      enun: `Vas a programar una máquina expendedora de oficina que no fía y se bloquea si intentas engañarla. Crea una clase <code>MaquinaExpendedora</code> con <code>private float $creditoInsertado = 0.0;</code> <code>private int $latasDisponibles = 5;</code> <code>private float $precioLata = 1.50;</code> Implementa:<br>• <code>meterMoneda(float $cantidad): void</code>: solo acepta monedas válidas (0.50, 1.00, 2.00). Si meten otra cosa, lanza una <code>InvalidArgumentException</code> con un mensaje sarcástico. Si es válida, la suma al crédito.<br>• <code>comprarLata(): float</code>: si no quedan latas o el crédito es menor al precio, lanza una <code>InvalidArgumentException</code>. Si todo está bien, resta 1 lata, calcula el cambio, deja el crédito a 0.0 y devuelve el cambio.<br>• <code>consultarPantalla(): string</code>: devuelve un texto indicando el crédito actual y cuántas latas quedan.<br>Misión: intenta meter una moneda falsa de 0.03 (captura el error con try / catch), luego mete 2.00 euros, saca una lata e imprime el cambio.`,
      starter: P`<?php
declare(strict_types=1);

class MaquinaExpendedora
{
    // ...
}
`,
      tests: [ { c: P`$m = new MaquinaExpendedora(); try { $m->meterMoneda(0.03); echo "aceptada"; } catch (InvalidArgumentException $e) { echo "rechazada"; }`, e: 'rechazada' },
               { c: P`$m = new MaquinaExpendedora(); $m->meterMoneda(2.00); echo $m->comprarLata();`, e: '0.5' },
               { c: P`$m = new MaquinaExpendedora(); $m->meterMoneda(1.00); try { $m->comprarLata(); echo "vendida"; } catch (InvalidArgumentException $e) { echo "sin saldo"; }`, e: 'sin saldo' },
               { c: P`$m = new MaquinaExpendedora(); for ($i = 0; $i < 5; $i++) { $m->meterMoneda(2.00); $m->comprarLata(); } $m->meterMoneda(2.00); try { $m->comprarLata(); echo "vendida"; } catch (InvalidArgumentException $e) { echo "agotada"; }`, e: 'agotada' },
               { c: P`$m = new MaquinaExpendedora(); $m->meterMoneda(1.00); $m->meterMoneda(0.50); $p = $m->consultarPantalla(); echo str_contains($p, "1.5") && str_contains($p, "5") ? "ok" : $p;`, e: 'ok' },
               { c: P`echo (new ReflectionProperty("MaquinaExpendedora", "creditoInsertado"))->isPrivate() ? "private" : "no";`, e: 'private' } ],
      pista: 'Las monedas válidas en un array y <code>in_array($cantidad, $monedas, true)</code>.',
      sol: P`<?php
declare(strict_types=1);

class MaquinaExpendedora
{
    private float $creditoInsertado = 0.0;
    private int $latasDisponibles = 5;
    private float $precioLata = 1.50;

    public function meterMoneda(float $cantidad): void
    {
        $monedasValidas = [0.50, 1.00, 2.00];
        if (!in_array($cantidad, $monedasValidas, true)) {
            throw new InvalidArgumentException("¿{$cantidad}€? ¡Aquí solo aceptamos dinero de verdad!");
        }
        $this->creditoInsertado += $cantidad;
    }

    public function comprarLata(): float
    {
        if ($this->latasDisponibles <= 0) {
            throw new InvalidArgumentException('No quedan latas. Vuelve mañana.');
        }
        if ($this->creditoInsertado < $this->precioLata) {
            throw new InvalidArgumentException('Saldo insuficiente. No fiamos.');
        }
        $this->latasDisponibles--;
        $cambio = $this->creditoInsertado - $this->precioLata;
        $this->creditoInsertado = 0.0;
        return $cambio;
    }

    public function consultarPantalla(): string
    {
        return "Crédito: {$this->creditoInsertado}€ | Latas restantes: {$this->latasDisponibles}";
    }
}
` },
    { id: 'pO3', prof: true, t: 'Ficha de personaje de rol', dif: 2, origen: 'POO I, ejercicio 3',
      enun: `Estás creando el motor de un RPG. Una vez que el jugador elige su nombre y su clase (Mago, Bárbaro, Bardo...), ya no puede cambiarlos a mitad de partida, pero su vida y su oro sí cambian. Crea una clase <code>Heroe</code> usando promoción de propiedades en el constructor con <code>public readonly string $nombre</code>, <code>public readonly string $clase</code>, <code>private int $puntosVida = 100</code> y <code>private int $monedasOro = 50</code>. Añade:<br>• Validación en el cuerpo de <code>__construct()</code>: si $nombre (con trim()) está vacío, lanza <code>InvalidArgumentException</code>.<br>• <code>recibirGolpe(int $dano): void</code>: resta $dano a $puntosVida. Si la vida baja de 0, fíjala en 0.<br>• <code>saquearCofre(int $oro): void</code>: suma $oro si es positivo; si es negativo o cero, lanza <code>InvalidArgumentException</code>.<br>• <code>getEstado(): string</code>: devuelve algo como <code>"Legolas (Arquero) - HP: 85 | Oro: 120"</code>.<br>Misión: crea tu héroe, haz que reciba un golpe crítico de 120 de daño, saquea un cofre e intenta cambiarle <code>$heroe-&gt;clase = 'Paladín'</code> desde fuera para ver cómo PHP te frena los pies.`,
      starter: P`<?php
declare(strict_types=1);

class Heroe
{
    // ...
}
`,
      tests: [ { c: P`$h = new Heroe("Legolas", "Arquero"); $h->recibirGolpe(15); $h->saquearCofre(70); echo $h->getEstado();`, e: 'Legolas (Arquero) - HP: 85 | Oro: 120' },
               { c: P`$h = new Heroe("Gimli", "Bárbaro"); $h->recibirGolpe(120); echo $h->getEstado();`, e: 'Gimli (Bárbaro) - HP: 0 | Oro: 50' },
               { c: P`try { new Heroe("   ", "Mago"); echo "creado"; } catch (InvalidArgumentException $e) { echo "rechazado"; }`, e: 'rechazado' },
               { c: P`$h = new Heroe("Ana", "Bardo"); try { $h->saquearCofre(0); echo "saqueado"; } catch (InvalidArgumentException $e) { echo "rechazado"; }`, e: 'rechazado' },
               { c: P`$h = new Heroe("Ana", "Bardo"); try { $h->clase = "Paladín"; echo "cambiada"; } catch (Error $e) { echo "readonly"; }`, e: 'readonly' } ],
      pista: 'La validación va en el cuerpo del constructor; <code>max(0, $this-&gt;puntosVida - $dano)</code> evita la vida negativa.',
      sol: P`<?php
declare(strict_types=1);

class Heroe
{
    public function __construct(
        public readonly string $nombre,
        public readonly string $clase,
        private int $puntosVida = 100,
        private int $monedasOro = 50
    ) {
        if (trim($this->nombre) === '') {
            throw new InvalidArgumentException('Un héroe necesita un nombre épico.');
        }
    }

    public function recibirGolpe(int $dano): void
    {
        $this->puntosVida = max(0, $this->puntosVida - $dano);
    }

    public function saquearCofre(int $oro): void
    {
        if ($oro <= 0) {
            throw new InvalidArgumentException('El cofre estaba vacío o maldito.');
        }
        $this->monedasOro += $oro;
    }

    public function getEstado(): string
    {
        return "{$this->nombre} ({$this->clase}) - HP: {$this->puntosVida} | Oro: {$this->monedasOro}";
    }
}
` },
    { id: 'pO4', prof: true, t: 'La guarida del villano y sus secuaces', dif: 2, origen: 'POO I, ejercicio 4',
      enun: `El Dr. Malito tiene un plan maestro secreto que nadie más puede leer, pero comparte el presupuesto de la guarida con sus secuaces de confianza. Crea la clase padre <code>Villano</code> con <code>protected string $alias</code>, <code>protected float $presupuestoMalvado</code>, <code>private string $claveNuclear = '1234-BUM'</code>, un constructor que reciba alias y presupuesto, <code>gastarPresupuesto(float $cantidad): void</code> que resta dinero y <code>activarPlanFinal(string $clave): string</code>, que devuelve <code>"¡Muajaja! Plan activado por {$this-&gt;alias}"</code> si la clave coincide o <code>"Acceso denegado, intruso"</code>. Crea la clase hija <code>Secuaz extends Villano</code>: añade <code>private string $especialidad</code> en su constructor, llamando a <code>parent::__construct(...)</code>; un método <code>comprarGadget(string $objeto, float $coste): string</code> que resta el coste del presupuesto y devuelve <code>"El secuaz {$this-&gt;alias} ({$this-&gt;especialidad}) compró {$objeto}"</code>; y <code>intentarRobarClave(): string</code>, donde comprobarás que no puede leer <code>$this-&gt;claveNuclear</code> y tendrás que usar el método del padre.`,
      starter: P`<?php
declare(strict_types=1);

class Villano
{
    // ...
}

class Secuaz extends Villano
{
    // ...
}
`,
      tests: [ { c: P`$v = new Villano("Dr. Malito", 1000); echo $v->activarPlanFinal("1234-BUM"), " | ", $v->activarPlanFinal("0000");`, e: '¡Muajaja! Plan activado por Dr. Malito | Acceso denegado, intruso' },
               { c: P`$s = new Secuaz("Mini-Yo", 500, "Hacker"); $r = $s->comprarGadget("Láser", 200); echo str_starts_with($r, "El secuaz Mini-Yo (Hacker) compró Láser") ? "ok" : $r;`, e: 'ok' },
               { c: P`$s = new Secuaz("X", 500, "Demoliciones"); $s->comprarGadget("Dinamita", 200); $s->gastarPresupuesto(50); echo (new ReflectionProperty("Villano", "presupuestoMalvado"))->getValue($s);`, e: '250' },
               { c: P`echo (new ReflectionProperty("Villano", "claveNuclear"))->isPrivate() ? "private" : "no", " ", (new ReflectionProperty("Villano", "alias"))->isProtected() ? "protected" : "no";`, e: 'private protected' },
               { c: P`echo (new Secuaz("Y", 1, "Hacker"))->intentarRobarClave();`, e: 'Acceso denegado, intruso' } ],
      pista: 'En <code>intentarRobarClave()</code>, devuelve <code>$this-&gt;activarPlanFinal("...")</code> con una clave cualquiera: es lo único que la hija puede hacer con la clave del padre.',
      sol: P`<?php
declare(strict_types=1);

class Villano
{
    private string $claveNuclear = '1234-BUM';

    public function __construct(
        protected string $alias,
        protected float $presupuestoMalvado
    ) {}

    public function gastarPresupuesto(float $cantidad): void
    {
        $this->presupuestoMalvado -= $cantidad;
    }

    public function activarPlanFinal(string $clave): string
    {
        if ($clave === $this->claveNuclear) {
            return "¡Muajaja! Plan activado por {$this->alias}";
        }
        return 'Acceso denegado, intruso';
    }
}

class Secuaz extends Villano
{
    public function __construct(string $alias, float $presupuestoMalvado, private string $especialidad)
    {
        parent::__construct($alias, $presupuestoMalvado);
    }

    public function comprarGadget(string $objeto, float $coste): string
    {
        $this->presupuestoMalvado -= $coste;
        return "El secuaz {$this->alias} ({$this->especialidad}) compró {$objeto}";
    }

    public function intentarRobarClave(): string
    {
        // return $this->claveNuclear;  // Error: es private de Villano
        return $this->activarPlanFinal('0000-INTENTO');
    }
}
` },
    { id: 'pO5', prof: true, t: 'La bomba de tiempo de Misión Imposible', dif: 2, origen: 'POO I, ejercicio 5',
      enun: `Estás programando el famoso mensaje que se autodestruye cuando el agente termina de leerlo. Crea una clase <code>MensajeAutodestructivo</code>: en su constructor recibe <code>private string $agente</code> y <code>private string $mision</code>. Al instanciarse imprime <code>"[TRANSMISIÓN ENTRADA] Agente {$this-&gt;agente}, su misión es: {$this-&gt;mision}\\n"</code>. Tiene un método <code>leerDetalles(): void</code> que imprime <code>"[LEYENDO] Memorizando planos secretos...\\n"</code>. En <code>__destruct()</code> imprime <code>"[BOOM] El mensaje para {$this-&gt;agente} se ha autodestruido.\\n"</code>. Misión: crea dos mensajes ($mision1 para Ethan Hunt y $mision2 para James Bond), haz que ambos lean los detalles, destruye manualmente $mision1 con <code>unset($mision1)</code> antes de que termine el archivo, imprime <code>"El agente Bond se va a tomar un Martini...\\n"</code> y mira en qué momento explota cada mensaje.`,
      starter: P`<?php
declare(strict_types=1);

class MensajeAutodestructivo
{
    // ...
}
`,
      tests: [ { c: P`$a = new MensajeAutodestructivo("Ethan Hunt", "Infiltrarse en el Kremlin"); $a->leerDetalles(); unset($a); echo "fin";`, e: '[TRANSMISIÓN ENTRADA] Agente Ethan Hunt, su misión es: Infiltrarse en el Kremlin\n[LEYENDO] Memorizando planos secretos...\n[BOOM] El mensaje para Ethan Hunt se ha autodestruido.\nfin' },
               { c: P`$m1 = new MensajeAutodestructivo("Ethan Hunt", "A"); $m2 = new MensajeAutodestructivo("James Bond", "B"); unset($m1); echo "El agente Bond se va a tomar un Martini...\n"; unset($m2);`, e: '[TRANSMISIÓN ENTRADA] Agente Ethan Hunt, su misión es: A\n[TRANSMISIÓN ENTRADA] Agente James Bond, su misión es: B\n[BOOM] El mensaje para Ethan Hunt se ha autodestruido.\nEl agente Bond se va a tomar un Martini...\n[BOOM] El mensaje para James Bond se ha autodestruido.' } ],
      pista: 'Los textos llevan <code>\\n</code> al final (o <code>PHP_EOL</code>). <code>__destruct</code> no recibe parámetros ni devuelve nada.',
      sol: P`<?php
declare(strict_types=1);

class MensajeAutodestructivo
{
    public function __construct(
        private string $agente,
        private string $mision
    ) {
        echo "[TRANSMISIÓN ENTRADA] Agente {$this->agente}, su misión es: {$this->mision}\n";
    }

    public function leerDetalles(): void
    {
        echo "[LEYENDO] Memorizando planos secretos...\n";
    }

    public function __destruct()
    {
        echo "[BOOM] El mensaje para {$this->agente} se ha autodestruido.\n";
    }
}
` },
    { id: 'pO6', prof: true, t: 'El escuadrón suicida de mascotas', dif: 2, origen: 'POO II, ejercicio 1',
      enun: `Eres el entrenador de un equipo de criaturas mutantes. Crea una clase <code>Criatura</code> con la constante tipada <code>public const string LIGA = 'Mutantes de Barrio';</code> y en el constructor <code>public readonly string $nombre</code>, <code>public readonly string $especie</code> y <code>private int $poder</code> (validando que sea mayor de 0; si no, <code>InvalidArgumentException</code>), y el método <code>getPoder(): int</code>. Crea una clase <code>Escuadron</code> con <code>private array $reclutas = [];</code> y los métodos <code>reclutar(Criatura $criatura): void</code>, <code>calcularPoderTotal(): int</code>, <code>obtenerMasFuerte(): ?Criatura</code> (null si está vacío) y <code>filtrarPorEspecie(string $especie): array</code>. Misión: crea 4 criaturas (2 "Mapache", 1 "Pato" y 1 "Tostadora"), imprime el poder total, el líder más fuerte y los mapaches.`,
      starter: P`<?php
declare(strict_types=1);

class Criatura
{
    // ...
}

class Escuadron
{
    // ...
}
`,
      tests: [ { c: P`echo Criatura::LIGA;`, e: 'Mutantes de Barrio' },
               { c: P`try { new Criatura("X", "Pato", 0); echo "creada"; } catch (InvalidArgumentException $e) { echo "rechazada"; }`, e: 'rechazada' },
               { c: P`$e = new Escuadron(); $e->reclutar(new Criatura('Rocket', 'Mapache', 85)); $e->reclutar(new Criatura('Bandido', 'Mapache', 60)); $e->reclutar(new Criatura('Donald Furioso', 'Pato', 120)); $e->reclutar(new Criatura('Tosty 3000', 'Tostadora', 95)); echo $e->calcularPoderTotal(), " | ", $e->obtenerMasFuerte()->nombre, " | ", implode(",", array_map(fn($c) => $c->nombre, $e->filtrarPorEspecie("Mapache")));`, e: '360 | Donald Furioso | Rocket,Bandido' },
               { c: P`var_export((new Escuadron())->obtenerMasFuerte());`, e: 'NULL' } ],
      pista: 'En <code>obtenerMasFuerte()</code> empieza por el primero y quédate con el de mayor <code>getPoder()</code>.',
      sol: P`<?php
declare(strict_types=1);

class Criatura
{
    public const string LIGA = 'Mutantes de Barrio';

    public function __construct(
        public readonly string $nombre,
        public readonly string $especie,
        private int $poder
    ) {
        if ($this->poder <= 0) {
            throw new InvalidArgumentException("El poder de {$this->nombre} debe ser positivo.");
        }
    }

    public function getPoder(): int
    {
        return $this->poder;
    }
}

class Escuadron
{
    private array $reclutas = [];

    public function reclutar(Criatura $criatura): void
    {
        $this->reclutas[] = $criatura;
    }

    public function calcularPoderTotal(): int
    {
        $total = 0;
        foreach ($this->reclutas as $criatura) {
            $total += $criatura->getPoder();
        }
        return $total;
    }

    public function obtenerMasFuerte(): ?Criatura
    {
        if (empty($this->reclutas)) {
            return null;
        }
        $lider = $this->reclutas[0];
        foreach ($this->reclutas as $criatura) {
            if ($criatura->getPoder() > $lider->getPoder()) {
                $lider = $criatura;
            }
        }
        return $lider;
    }

    public function filtrarPorEspecie(string $especie): array
    {
        $filtrados = [];
        foreach ($this->reclutas as $criatura) {
            if ($criatura->especie === $especie) {
                $filtrados[] = $criatura;
            }
        }
        return $filtrados;
    }
}
` },
    { id: 'pO7', prof: true, t: 'La batalla de bandas musicales', dif: 3, origen: 'POO II, ejercicio 2',
      enun: `Estás programando el jurado automático de un festival de música. Crea una clase abstracta <code>Artista</code> con constructor <code>public readonly string $nombre</code> y <code>protected int $carisma</code> (de 1 a 10), el método <code>final public function saludarPublico(): string</code> que devuelve <code>"¡Buenas noches! Somos {$this-&gt;nombre}"</code> y los métodos abstractos <code>actuar(): string</code> y <code>calcularPuntuacion(): int</code>. Clases hijas: <code>BandaHeavy</code> (añade <code>private int $decibelios</code>; actuar() devuelve <code>"¡Solo de guitarra a {$this-&gt;decibelios} dB!"</code>; puntuación <code>$this-&gt;carisma * 10 + (int)($this-&gt;decibelios / 10)</code>) y <code>CantautorIndie</code> (añade <code>private bool $tieneUkelele</code>; actuar() devuelve <code>"Canción triste mirando al suelo"</code>; puntuación <code>$this-&gt;carisma * 12</code>, más 15 si tiene ukelele). Crea <code>Festival</code>, que recibe un array de artistas en su constructor (<code>private array $cartel</code>), con <code>celebrarConcierto(): void</code> (cada artista saluda, actúa y muestra su puntuación) y <code>obtenerGanador(): Artista</code>.`,
      starter: P`<?php
declare(strict_types=1);

abstract class Artista
{
    // ...
}

// class BandaHeavy ...
// class CantautorIndie ...
// class Festival ...
`,
      tests: [ { c: P`echo (new BandaHeavy("Metallica de Barrio", 8, 130))->calcularPuntuacion(), " ", (new CantautorIndie("Sufjan", 7, true))->calcularPuntuacion(), " ", (new CantautorIndie("Sufjan", 7, false))->calcularPuntuacion();`, e: '93 99 84' },
               { c: P`$b = new BandaHeavy("Metallica de Barrio", 8, 130); echo $b->saludarPublico(), " | ", $b->actuar();`, e: '¡Buenas noches! Somos Metallica de Barrio | ¡Solo de guitarra a 130 dB!' },
               { c: P`$f = new Festival([new BandaHeavy("Metallica de Barrio", 8, 130), new CantautorIndie("Sufjan el Triste", 7, true), new BandaHeavy("Los Decibelios Rotos", 9, 140)]); echo $f->obtenerGanador()->nombre;`, e: 'Los Decibelios Rotos' },
               { c: P`$f = new Festival([new BandaHeavy("A", 8, 130), new CantautorIndie("B", 7, true)]); ob_start(); $f->celebrarConcierto(); $o = ob_get_clean(); echo substr_count($o, "¡Buenas noches!"), "|", str_contains($o, "93") && str_contains($o, "Canción triste") ? "ok" : "no";`, e: '2|ok' },
               { c: P`try { new Artista("x", 1); } catch (Error $e) { echo "abstracta"; } echo " ", (new ReflectionMethod("Artista", "saludarPublico"))->isFinal() ? "final" : "no";`, e: 'abstracta final' } ],
      pista: 'En las hijas, <code>parent::__construct($nombre, $carisma)</code>. Festival no necesita saber de qué tipo es cada artista: llama a sus métodos y PHP elige el de cada clase.',
      sol: P`<?php
declare(strict_types=1);

abstract class Artista
{
    public function __construct(
        public readonly string $nombre,
        protected int $carisma
    ) {}

    final public function saludarPublico(): string
    {
        return "¡Buenas noches! Somos {$this->nombre}";
    }

    abstract public function actuar(): string;
    abstract public function calcularPuntuacion(): int;
}

class BandaHeavy extends Artista
{
    public function __construct(string $nombre, int $carisma, private int $decibelios)
    {
        parent::__construct($nombre, $carisma);
    }

    public function actuar(): string
    {
        return "¡Solo de guitarra a {$this->decibelios} dB!";
    }

    public function calcularPuntuacion(): int
    {
        return $this->carisma * 10 + (int)($this->decibelios / 10);
    }
}

class CantautorIndie extends Artista
{
    public function __construct(string $nombre, int $carisma, private bool $tieneUkelele)
    {
        parent::__construct($nombre, $carisma);
    }

    public function actuar(): string
    {
        return 'Canción triste mirando al suelo';
    }

    public function calcularPuntuacion(): int
    {
        return $this->carisma * 12 + ($this->tieneUkelele ? 15 : 0);
    }
}

class Festival
{
    public function __construct(private array $cartel) {}

    public function celebrarConcierto(): void
    {
        foreach ($this->cartel as $artista) {
            echo $artista->saludarPublico() . "\n";
            echo "  " . $artista->actuar() . "\n";
            echo "  Puntuación: " . $artista->calcularPuntuacion() . "\n";
        }
    }

    public function obtenerGanador(): Artista
    {
        $ganador = $this->cartel[0];
        foreach ($this->cartel as $artista) {
            if ($artista->calcularPuntuacion() > $ganador->calcularPuntuacion()) {
                $ganador = $artista;
            }
        }
        return $ganador;
    }
}
` },
    { id: 'pO8', prof: true, t: 'El hospital de supervillanos', dif: 3, origen: 'POO II, ejercicio 3',
      enun: `En la enfermería de la guarida entran villanos heridos de todo tipo. Crea dos interfaces: <code>Curable</code> con <code>recibirCura(): string</code> y <code>Recargable</code> con <code>enchufarACorriente(): string</code>. Crea un trait <code>HistorialClinico</code> con <code>private array $registros = []</code>, <code>anotar(string $evento): void</code> y <code>verHistorial(): array</code>. Crea dos clases que usen el trait: <code>VillanoClasico implements Curable</code> (recibe <code>public string $alias</code>; recibirCura() anota "Vendaje aplicado" y devuelve <code>"Tirita puesta a {$this-&gt;alias}"</code>) y <code>VillanoCiborg implements Curable, Recargable</code> (recibe <code>public string $modelo</code> y <code>private int $bateria = 15</code>; implementa ambos métodos anotando cada acción y subiendo la batería a 100 al enchufarlo). Crea la función <code>pasarRondaMedica(array $salaEspera): void</code>: recorre los pacientes, si es Curable ejecuta recibirCura(), si además es Recargable ejecuta enchufarACorriente() y al final imprime su historial con verHistorial().`,
      starter: P`<?php
declare(strict_types=1);

interface Curable
{
}

interface Recargable
{
}

trait HistorialClinico
{
}

// class VillanoClasico ...
// class VillanoCiborg ...

function pasarRondaMedica(array $salaEspera): void
{
}
`,
      tests: [ { c: P`$v = new VillanoClasico("Dr. Malito"); echo $v->recibirCura(), " | ", implode(",", $v->verHistorial());`, e: 'Tirita puesta a Dr. Malito | Vendaje aplicado' },
               { c: P`$c = new VillanoCiborg("T-800"); $c->recibirCura(); $c->enchufarACorriente(); echo count($c->verHistorial());`, e: '2' },
               { c: P`var_export(new VillanoCiborg("T") instanceof Recargable); echo " "; var_export(new VillanoClasico("J") instanceof Recargable);`, e: 'true false' },
               { c: P`echo implode(",", class_uses(new VillanoClasico("J")));`, e: 'HistorialClinico' },
               { c: P`ob_start(); pasarRondaMedica([new VillanoClasico("Joker"), new VillanoCiborg("T-1000")]); $o = ob_get_clean(); echo str_contains($o, "Tirita puesta a Joker") && str_contains($o, "Vendaje aplicado") ? "ok" : $o;`, e: 'ok' } ],
      pista: '<code>class VillanoCiborg implements Curable, Recargable { use HistorialClinico; ... }</code>',
      sol: P`<?php
declare(strict_types=1);

interface Curable
{
    public function recibirCura(): string;
}

interface Recargable
{
    public function enchufarACorriente(): string;
}

trait HistorialClinico
{
    private array $registros = [];

    public function anotar(string $evento): void
    {
        $this->registros[] = $evento;
    }

    public function verHistorial(): array
    {
        return $this->registros;
    }
}

class VillanoClasico implements Curable
{
    use HistorialClinico;

    public function __construct(public string $alias) {}

    public function recibirCura(): string
    {
        $this->anotar('Vendaje aplicado');
        return "Tirita puesta a {$this->alias}";
    }
}

class VillanoCiborg implements Curable, Recargable
{
    use HistorialClinico;

    public function __construct(public string $modelo, private int $bateria = 15) {}

    public function recibirCura(): string
    {
        $this->anotar('Chapa y pintura soldada');
        return "Soldadura aplicada al ciborg {$this->modelo}";
    }

    public function enchufarACorriente(): string
    {
        $this->bateria = 100;
        $this->anotar('Batería cargada al 100%');
        return "{$this->modelo} recargado al {$this->bateria}%";
    }
}

function pasarRondaMedica(array $salaEspera): void
{
    foreach ($salaEspera as $paciente) {
        if ($paciente instanceof Curable) {
            echo $paciente->recibirCura() . "\n";
        }
        if ($paciente instanceof Recargable) {
            echo $paciente->enchufarACorriente() . "\n";
        }
        echo 'Historial: ' . implode(' | ', $paciente->verHistorial()) . "\n";
    }
}
` },
    { id: 'pO9', prof: true, t: 'El carrito del mercado negro galáctico', dif: 3, origen: 'POO II, ejercicio 4',
      enun: `Estás programando la cesta de la compra de un contrabandista espacial. Crea una <code>readonly class Artefacto</code> con constructor <code>public string $codigo</code>, <code>public string $nombre</code>, <code>public float $precioBase</code> y <code>public bool $esIlegal</code>, y <code>__toString()</code> que devuelve <code>"[{$this-&gt;codigo}] {$this-&gt;nombre} - {$this-&gt;precioBase} créditos"</code> más <code>" (CONTRABANDO)"</code> si es ilegal. Crea una clase <code>NaveContrabadista</code> con la constante <code>public const float TASA_CONTRABANDO = 1.50;</code>, <code>private array $bodega = [];</code>, <code>cargarMercancia(Artefacto $item): void</code>, <code>calcularValorTotal(): float</code> (los ilegales se multiplican por la tasa), <code>contarIlegales(): int</code> y <code>__toString()</code> que construye el ticket de carga con cada artefacto, el número de ilegales y el valor total. Misión: carga 3 artefactos (2 legales y 1 ilegal) y haz <code>echo $nave;</code>.<br><small>El enunciado escribe NaveContrabadista y la solución del profesor NaveContrabandista: vale cualquiera de los dos.</small>`,
      starter: P`<?php
declare(strict_types=1);

readonly class Artefacto
{
    // ...
}

class NaveContrabadista
{
    // ...
}
`,
      tests: [ { c: P`echo new Artefacto("A-01", "Raciones de combate", 50.0, false), " | ", new Artefacto("X-99", "Cristal Kyber robado", 1000.0, true);`, e: '[A-01] Raciones de combate - 50 créditos | [X-99] Cristal Kyber robado - 1000 créditos (CONTRABANDO)' },
               { c: P`$c = class_exists("NaveContrabandista") ? "NaveContrabandista" : "NaveContrabadista"; $n = new $c(); $n->cargarMercancia(new Artefacto("A-01", "Raciones", 50.0, false)); $n->cargarMercancia(new Artefacto("A-02", "Condensador", 300.0, false)); $n->cargarMercancia(new Artefacto("X-99", "Kyber", 1000.0, true)); echo $n->calcularValorTotal(), " ", $n->contarIlegales(), " ", $c::TASA_CONTRABANDO;`, e: '1850 1 1.5' },
               { c: P`$c = class_exists("NaveContrabandista") ? "NaveContrabandista" : "NaveContrabadista"; $n = new $c(); $n->cargarMercancia(new Artefacto("X-99", "Kyber", 1000.0, true)); $t = (string)$n; echo str_contains($t, "[X-99] Kyber - 1000 créditos (CONTRABANDO)") && str_contains($t, "1500") ? "ok" : $t;`, e: 'ok' },
               { c: P`$a = new Artefacto("B", "b", 1.0, false); try { $a->nombre = "c"; echo "cambiado"; } catch (Error $e) { echo "readonly"; }`, e: 'readonly' } ],
      pista: 'Dentro del <code>__toString()</code> de la nave, al concatenar <code>"{$item}"</code> PHP llama al <code>__toString()</code> del artefacto.',
      sol: P`<?php
declare(strict_types=1);

readonly class Artefacto
{
    public function __construct(
        public string $codigo,
        public string $nombre,
        public float $precioBase,
        public bool $esIlegal
    ) {}

    public function __toString(): string
    {
        $etiqueta = $this->esIlegal ? ' (CONTRABANDO)' : '';
        return "[{$this->codigo}] {$this->nombre} - {$this->precioBase} créditos{$etiqueta}";
    }
}

class NaveContrabandista
{
    public const float TASA_CONTRABANDO = 1.50;
    private array $bodega = [];

    public function cargarMercancia(Artefacto $item): void
    {
        $this->bodega[] = $item;
    }

    public function calcularValorTotal(): float
    {
        $total = 0.0;
        foreach ($this->bodega as $item) {
            $total += $item->esIlegal ? $item->precioBase * self::TASA_CONTRABANDO : $item->precioBase;
        }
        return $total;
    }

    public function contarIlegales(): int
    {
        $contador = 0;
        foreach ($this->bodega as $item) {
            if ($item->esIlegal) {
                $contador++;
            }
        }
        return $contador;
    }

    public function __toString(): string
    {
        $ticket = "=== MANIFIESTO DE CARGA GALÁCTICA ===\n";
        foreach ($this->bodega as $item) {
            $ticket .= " * {$item}\n";
        }
        $ticket .= "Artículos ilegales: " . $this->contarIlegales() . "\n";
        $ticket .= "Valor total (con tasas): " . $this->calcularValorTotal() . " créditos\n";
        return $ticket;
    }
}
` }
  ],
  proyectos: []
};

/* ═══════════ UD09 ═══════════ */
PR.ud09 = {
  teoria: [
    { h: 'Cómo lo hace el profesor: conexión, setFetchMode y fetch', noProbar: true, p: 'En sus apuntes el DSN es <code>mysql:dbname=dbname;host=db:3306</code> con usuario y contraseña <code>test</code>, activa las excepciones con <code>setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION)</code> y cierra con <code>$conexion = null</code>. Para leer prepara la consulta, fija el modo con <code>setFetchMode</code>, ejecuta y recorre con <code>while ($fila = $sentencia-&gt;fetch())</code> o con <code>fetchAll()</code>. Para un solo registro, un <code>fetch()</code> sin bucle. Los drivers disponibles se ven con <code>PDO::getAvailableDrivers()</code>.',
      code: P`<?php
$dsn = 'mysql:dbname=dbname;host=db:3306';
try {
    $conexion = new PDO($dsn, 'test', 'test');
    $conexion->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
} catch (PDOException $e) {
    echo 'Falló la conexión: ' . $e->getMessage();
}

$sentencia = $conexion->prepare("SELECT * FROM miTabla");
$sentencia->setFetchMode(PDO::FETCH_ASSOC);
$sentencia->execute();
while ($fila = $sentencia->fetch()) {
    echo "Id: " . $fila["id"] . " Nombre: " . $fila["nombre"] . "<br>";
}

// Un solo registro
$sentencia = $conexion->prepare("SELECT * FROM miTabla WHERE id = :id");
$sentencia->bindParam(':id', $id);
$sentencia->setFetchMode(PDO::FETCH_OBJ);
$sentencia->execute();
$fila = $sentencia->fetch();
echo $fila->nombre;

$conexion = null;   // cierra la conexión` }
  ],
  quiz: [],
  retos: [],
  proyectos: []
};
})();
