/* Ejercicios y teoría del profesor (Aules, DWES 2º DAW, IES Font de Sant Lluís).
   Enunciados literales; debajo de cada uno, "Para la corrección" indica lo mínimo que necesita el corrector. */
(() => {
const P = String.raw;
const PR = window.PROFESOR = {};

/* utilidades de comprobación */
const texto = el => el.textContent.replace(/\u00a0/g, ' ').replace(/\s+/g, ' ').trim();
const lineas = out => { const d = new DOMParser().parseFromString(out.replace(/<br\s*\/?>/gi, '\n').replace(/<\/(p|div|h\d|li|tr)>/gi, '\n'), 'text/html'); return d.body.textContent.replace(/\u00a0/g, ' ').split('\n').map(s => s.trim()).filter(Boolean); };
const filas = d => [...d.querySelectorAll('tr')];
const celdas = tr => [...tr.children].filter(c => /^(TD|TH)$/.test(c.tagName));
const fondo = el => { const st = (el.getAttribute('style') || '').toLowerCase().replace(/\s/g, ''); return [(st.match(/background(-color)?:[^;]+/) || [''])[0], (el.getAttribute('bgcolor') || '').toLowerCase(), el.className.trim()].join('|'); };
const plano = out => out.replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ');
const nums = s => (s.match(/-?\d+(\.\d+)?/g) || []).map(Number);
const colorDe = el => { for (let e = el, k = 0; e && k < 4; e = e.parentElement, k++) { const st = (e.getAttribute && e.getAttribute('style') || '').toLowerCase(); const m = st.match(/(^|;)\s*color\s*:\s*([^;]+)/); if (m) return m[2].trim(); if (e.getAttribute && e.getAttribute('color')) return e.getAttribute('color'); if (e.className && /verde|rojo|green|red/i.test(e.className)) return e.className; } return ''; };

/* ═══════════ UD01 ═══════════ */
PR.ud01 = {
  teoria: [
    { h: 'Arquitectura cliente-servidor', p: 'El cliente (normalmente el navegador) hace una petición (request) y el servidor responde (response). La comunicación usa HTTP o HTTPS, por los puertos 80 y 443. En arquitecturas modernas un balanceador de carga reparte las peticiones entre varios servidores para tolerar fallos y escalar.' },
    { h: 'Páginas estáticas, dinámicas y SPA', p: 'Una página estática solo tiene HTML y CSS. Una dinámica se genera en función de datos cambiantes, con un lenguaje de servidor (PHP, Java EE, Python...) que consulta una base de datos o servicios externos, o con servicios REST llamados desde JavaScript (AJAX, Fetch, axios). En una <strong>SPA</strong> la lógica corre en el cliente, que consume APIs REST o GraphQL en JSON con frameworks como React, Angular, Vue o Svelte: la experiencia es más fluida y frontend y backend quedan más separados.' },
    { h: 'Tres capas: tier y layer', p: '<strong>Tier</strong> es la separación física: servidor web, servidor de aplicaciones y servidor de base de datos (hoy, a menudo clusters por capa). <strong>Layer</strong> es la separación lógica del código: presentación (HTML, CSS, JS), negocio (lógica de la aplicación) y datos o persistencia (BD, APIs).' },
    { h: 'Patrón MVC', p: '<strong>Modelo</strong>: gestiona los datos y el acceso a la información. <strong>Controlador</strong>: recibe las acciones del usuario, consulta el modelo y pasa los datos a la vista. <strong>Vista</strong>: muestra la información e interactúa con el usuario. Mejora la organización, el mantenimiento y la reutilización, y es la base de Laravel, Symfony, Spring, Django o Ruby on Rails.' },
    { h: 'Herramientas y decisiones de diseño', p: 'Servidores web: <strong>Apache</strong> (1995, libre, configurable con <code>.htaccess</code>) y <strong>Nginx</strong> (2004, más ligero, para mucho tráfico). Servidor de aplicaciones: aporta clustering, balanceo y tolerancia a fallos (por ejemplo Tomcat). Lenguajes de servidor: PHP (Laravel, Symfony...), Java EE (Spring Boot), Python (Django, Flask, FastAPI), ASP.NET, Ruby on Rails, Node.js (Express). Al diseñar se tiene en cuenta el tamaño del proyecto, los lenguajes que dominamos, software libre o propietario, trabajo individual o en equipo, recursos disponibles y licencia (GPL, MIT, Apache, comercial). Entornos de desarrollo: XAMPP, Laragon o Docker.' },
    { h: 'Docker: imágenes y contenedores', p: 'Docker empaqueta una aplicación con todas sus dependencias en un <strong>contenedor</strong> ligero que funciona igual en Windows, macOS o Linux. A diferencia de una máquina virtual, comparte el kernel del sistema, pesa decenas de MB y arranca al instante. Una <strong>imagen</strong> es una plantilla de solo lectura y un <strong>contenedor</strong> es una imagen en ejecución: como una clase y un objeto. Un <code>Dockerfile</code> describe cómo construir una imagen.',
      code: P`FROM debian
RUN apt-get update && apt-get install -y apache2 \
    && apt-get clean && rm -rf /var/lib/apt/lists/*
ENV APACHE_RUN_USER www-data
EXPOSE 80
ADD ["index.html", "/var/www/html/"]
ENTRYPOINT ["/usr/sbin/apache2ctl", "-D", "FOREGROUND"]

# Construir y listar la imagen
docker build -t julio/apache2:1.0 .
docker images`, noProbar: true },
    { h: 'Comandos de Docker y Docker Compose', noProbar: true, p: 'Los que más usarás con el Docker LAMP de clase:',
      code: P`docker pull nombreImagen          # descargar una imagen
docker images                      # ver imágenes
docker run -d nombreImagen         # crear y arrancar un contenedor en segundo plano
docker ps / docker ps -a           # contenedores activos / todos
docker exec -it idContenedor bash  # entrar en un contenedor en marcha
docker stop | start | rm nombre    # parar, arrancar, borrar
docker system prune -a             # limpiar todo lo que no se usa

docker compose up -d               # levantar los servicios del docker-compose.yml
docker compose ps                  # ver los servicios
docker compose logs -f             # ver logs en tiempo real
docker compose exec servicio bash  # entrar en un servicio
docker compose stop | down         # parar / parar y eliminar` }
  ],
  quiz: [
    { q: '¿Qué diferencia hay entre tier y layer?', o: ['Son sinónimos', 'Tier es la separación física (servidores) y layer la lógica (presentación, negocio, datos)', 'Tier es la lógica y layer la física'], a: 1, why: 'Tier habla de máquinas; layer, de cómo se organiza el código.' },
    { q: 'En MVC, ¿quién recibe la acción del usuario y decide qué mostrar?', o: ['El modelo', 'La vista', 'El controlador'], a: 2, why: 'El controlador consulta el modelo y entrega los datos a la vista.' },
    { q: 'Según los apuntes, una imagen y un contenedor de Docker son como...', o: ['Una clase y un objeto', 'Un fichero y una carpeta', 'Un servidor y un cliente'], a: 0, why: 'La imagen es la plantilla; el contenedor, una instancia en ejecución.' },
    { q: '¿Qué comando levanta los servicios del docker-compose.yml en segundo plano?', o: ['docker run compose', 'docker compose up -d', 'docker compose start -b'], a: 1, why: 'up crea y arranca; -d lo deja en segundo plano.' },
    { q: '¿Por qué un contenedor arranca mucho más rápido que una máquina virtual?', o: ['Porque comparte el kernel del sistema operativo anfitrión', 'Porque no tiene sistema de ficheros', 'Porque usa un hipervisor más rápido'], a: 0, why: 'La VM arranca un sistema operativo completo; el contenedor no.' }
  ],
  retos: [],
  proyectos: [
    { id: 'pd01', t: 'Pon en marcha el Docker LAMP de clase', origen: 'Material del profesor (docker-lamp en Aules)', propuesto: true,
      enun: 'Descarga <code>docker-lamp</code> de la sección Bloque I. Arquitectura web de Aules, levántalo y comprueba que PHP responde. Si VS Code da error con la extensión de Docker, tienes el documento "Arreglar Error DOCKER extension VSCODE" en la misma sección.',
      pasos: [ 'Descomprime el docker-lamp y entra en su carpeta desde la terminal.', '<code>docker compose up -d</code> y <code>docker compose ps</code> para ver que los servicios están en marcha.', 'Crea un <code>index.php</code> con <code>&lt;?php phpinfo();</code> en la carpeta web y ábrelo en el navegador.', 'Abre phpMyAdmin y localiza el usuario y la base de datos que usarás en el Bloque II.', 'Practica <code>docker compose logs -f</code> y <code>docker compose exec</code> para entrar al contenedor web.' ] }
  ]
};

/* ═══════════ UD02 ═══════════ */
const EU = P`$eu = array( "Italy"=>"Rome", "Luxembourg"=>"Luxembourg", "Belgium"=> "Brussels","Denmark"=>"Copenhagen", "Finland"=>"Helsinki", "France" => "Paris", "Slovakia"=>"Bratislava", "Slovenia"=>"Ljubljana", "Germany" => "Berlin", "Greece" => "Athens", "Ireland"=>"Dublin", "Netherlands"=>"Amsterdam", "Portugal"=>"Lisbon", "Spain"=>"Madrid", "Sweden"=>"Stockholm", "United Kingdom"=>"London", "Cyprus"=>"Nicosia", "Lithuania"=>"Vilnius", "Czech Republic"=>"Prague", "Estonia"=>"Tallin", "Hungary"=>"Budapest", "Latvia"=>"Riga","Malta"=>"Valetta", "Austria" => "Vienna", "Poland"=>"Warsaw") ;`;
const EU_PARES = [...EU.matchAll(/"([^"]+)"\s*=>\s*"([^"]+)"/g)].map(m => [m[1], m[2]]);

const RAYOS = P`$comunidades = array(
    array("comunidad" => "Andalucía", "provincias" => array("Córdoba" => 7223, "Huelva" => 1611, "Cádiz" => 480, "Sevilla" => 12990, "Málaga" => 16458, "Granada" => 8622, "Jaén" => 322, "Almería" => 8266)),
    array("comunidad" => "Aragón", "provincias" => array("Huesca" => 251, "Teruel" => 1633, "Zaragoza" => 2512)),
    array("comunidad" => "Asturias", "provincias" => array("Oviedo" => 256)),
    array("comunidad" => "Baleares", "provincias" => array("Baleares" => 503)),
    array("comunidad" => "Canarias", "provincias" => array("Santa Cruz de Tenerife" => 153, "Las Palmas de Gran Canaria" => 2451)),
    array("comunidad" => "Cantabria", "provincias" => array("Santander" => 6511)),
    array("comunidad" => "Castilla La-Mancha", "provincias" => array("Albacete" => 121, "Ciudad Real" => 4241, "Cuenca" => 221, "Guadalajara" => 3211, "Toledo" => 4211)),
    array("comunidad" => "Castilla y León", "provincias" => array("León" => 231, "Zamora" => 5231, "Salamanca" => 2311, "Valladolid" => 231, "Palencia" => 7621, "Ávila" => 321, "Segovia" => 251, "Burgos" => 5321, "Soria" => 1251)),
    array("comunidad" => "Cataluña", "provincias" => array("Barcelona" => 19240, "Gerona" => 11535, "Lérida" => 6052, "Tarragona" => 255)),
    array("comunidad" => "Extremadura", "provincias" => array("Cáceres" => 3405, "Badajoz" => 210)),
    array("comunidad" => "Galicia", "provincias" => array("A Coruña" => 1512, "Ourense" => 1612, "Lugo" => 1930, "Pontevedra" => 124)),
    array("comunidad" => "Madrid", "provincias" => array("Madrid" => 248000)),
    array("comunidad" => "Murcia", "provincias" => array("Murcia" => 2100)),
    array("comunidad" => "Navarra", "provincias" => array("Pamplona" => 19587)),
    array("comunidad" => "Comunidad Valenciana", "provincias" => array("Valencia" => 19587, "Alicante" => 5342, "Castellon" => 466)),
    array("comunidad" => "País Vasco", "provincias" => array("Bilbao" => 124, "San Sebastián" => 8124, "Vitoria" => 259)),
    array("comunidad" => "La Rioja", "provincias" => array("Logroño" => 1081)));`;
const PROVS = [...RAYOS.matchAll(/"([^"]+)"\s*=>\s*(\d+)/g)].map(m => [m[1], +m[2]]);
const TOTAL_RAYOS = PROVS.reduce((a, p) => a + p[1], 0);
const TOTALES_COM = RAYOS.split('\n').filter(l => l.includes('"comunidad"')).map(l => [...l.matchAll(/=>\s*(\d+)/g)].reduce((a, m) => a + +m[1], 0));

const PAISES = P`$continentes = array(
    array("continente"=>"Europa", "paises"=>array(array("pais"=>"España", "capital"=>"Madrid", "bandera"=>"img/espana.png"), array("pais"=>"Reino Unido", "capital"=>"Londres", "bandera"=>"img/reinounido.png"), array("pais"=>"Suecia", "capital"=>"Estocolmo", "bandera"=>"img/suecia.png"))),
    array("continente"=>"América", "paises"=>array(array("pais"=>"Perú", "capital"=>"Lima", "bandera"=>"img/peru.png"), array("pais"=>"Canadá", "capital"=>"Ottawa", "bandera"=>"img/canada.png"))),
    array("continente"=>"África", "paises"=>array(array("pais"=>"Chad", "capital"=>"Yamena", "bandera"=>"img/chad.png"), array("pais"=>"Uganda", "capital"=>"Kampala", "bandera"=>"img/uganda.png"))),
    array("continente"=>"Asia", "paises"=>array(array("pais"=>"China", "capital"=>"Pekín", "bandera"=>"img/china.png"), array("pais"=>"Japón", "capital"=>"Tokio", "bandera"=>"img/japon.png"))),
    array("continente"=>"Oceanía", "paises"=>array(array("pais"=>"Australia", "capital"=>"Canberra", "bandera"=>"img/australia.png"))));`;
const PAIS_LISTA = [...PAISES.matchAll(/"pais"=>"([^"]+)"/g)].map(m => m[1]);

const linea50 = out => lineas(out).map(l => nums(l)).filter(n => n.length === 50);

PR.ud02 = {
  teoria: [
    { h: 'echo, print y <?=', p: 'Tres formas de generar contenido: <code>echo expresión;</code>, <code>print(expresión);</code> y <code>&lt;?= expresión ?&gt;</code>. En clase se usa <code>echo</code> dentro de un bloque de instrucciones y <code>&lt;?=</code> para pintar el valor de una variable dentro de HTML. Ojo: <code>&lt;?php "texto" ?&gt;</code> sin echo no muestra nada. Los comentarios son <code>//</code> de una línea y <code>/* ... */</code> de bloque.',
      code: P`<?php
$nombre = "Julio";
echo "Hola $nombre<br>";
print("Esto también se muestra<br>");
"Esto NO se muestra";   // falta echo
// comentario de una línea
/* comentario
   de bloque */
?>
<p>Bienvenido, <?= $nombre ?></p>` },
    { h: 'Funciones básicas de arrays de los apuntes', p: '<code>array_push($a, $x)</code> añade al final y <code>array_pop($a)</code> quita el último. <code>array_splice($a, 1, 0, $x)</code> inserta en la posición 1. <code>in_array($x, $a)</code> busca un valor. <code>array_keys</code> da las claves y <code>unset($a[clave])</code> elimina dejando hueco. En los apuntes tienes también la lista completa por categorías: creación (<code>list</code>, <code>extract</code>), recorrido (<code>current</code>, <code>next</code>, <code>end</code>), búsqueda (<code>array_key_exists</code>, <code>array_search</code>), ordenación (<code>sort</code>, <code>rsort</code>, <code>ksort</code>, <code>krsort</code>, <code>usort</code>, <code>uasort</code>, <code>natsort</code>) y operaciones (<code>array_column</code>, <code>array_combine</code>, <code>array_merge</code>, <code>array_diff</code>, <code>array_intersect</code>, <code>array_unique</code>, <code>range</code>, <code>shuffle</code>...).',
      code: P`<?php
$frutas = ["naranja", "pera", "manzana"];
array_push($frutas, "piña");
$ultima = array_pop($frutas);
array_splice($frutas, 1, 0, "kiwi");
print_r($frutas);
echo in_array("piña", $frutas) ? "Queda piña" : "No queda piña", "\n";

$capitales = ["Italia" => "Roma", "Francia" => "Paris", "Portugal" => "Lisboa"];
$paises = array_keys($capitales);
sort($paises);
print_r($paises);
unset($capitales["Francia"]);
print_r($capitales);` }
  ],
  quiz: [
    { q: '¿Qué muestra esta página?', code: P`<?php "Hola"; ?>
<?php print("Adiós"); ?>`, o: ['HolaAdiós', 'Adiós', 'Nada'], a: 1, chk: true, why: 'Una cadena suelta no se imprime; print sí.' },
    { q: '¿Qué imprime?', code: P`<?php
$f = ["a", "b", "c"];
array_splice($f, 1, 0, "x");
echo implode("", $f);`, o: ['axbc', 'abxc', 'xabc'], a: 0, chk: true, why: 'array_splice con longitud 0 inserta en la posición 1 sin borrar nada.' }
  ],
  retos: [
    { id: 'pS1', prof: true, t: 'Mostrar datos en una tabla', dif: 1, modo: 'html',
      enun: `Escribe un programa que almacene en variables tu nombre, primer apellido, segundo apellido, email, año de nacimiento y teléfono. Luego muéstralos por pantalla dentro de una tabla.`,
      starter: P`<?php
// Guarda tus datos en variables y muéstralos en una tabla
`,
      checks: [
        { msg: 'Usa al menos 6 variables', fn: (d, o, code) => new Set((code.match(/\$\w+\s*=/g) || []).map(x => x.replace(/\s*=$/, ''))).size >= 6 },
        { msg: 'Hay una tabla con al menos 6 celdas', fn: d => d.querySelectorAll('table').length >= 1 && d.querySelectorAll('td').length >= 6 },
        { msg: 'Se ve el email (lleva @)', fn: d => [...d.querySelectorAll('td')].some(td => texto(td).includes('@')) },
        { msg: 'Se ve el año de nacimiento', fn: d => [...d.querySelectorAll('td')].some(td => /\b(19|20)\d\d\b/.test(texto(td))) }
      ],
      pista: 'Una fila por dato: <code>echo "&lt;tr&gt;&lt;td&gt;Nombre&lt;/td&gt;&lt;td&gt;$nombre&lt;/td&gt;&lt;/tr&gt;";</code>',
      sol: P`<?php
$nombre = "Lucía";
$apellido1 = "Ferrer";
$apellido2 = "Soler";
$email = "lucia.ferrer@example.com";
$anyo = 2005;
$telefono = "600 000 000";

echo "<table border='1'>";
echo "<tr><th>Nombre</th><td>$nombre</td></tr>";
echo "<tr><th>Primer apellido</th><td>$apellido1</td></tr>";
echo "<tr><th>Segundo apellido</th><td>$apellido2</td></tr>";
echo "<tr><th>Email</th><td>$email</td></tr>";
echo "<tr><th>Año de nacimiento</th><td>$anyo</td></tr>";
echo "<tr><th>Teléfono</th><td>$telefono</td></tr>";
echo "</table>";
` },
    { id: 'pS2', prof: true, t: 'Recorrer array', dif: 1, modo: 'html',
      enun: `Dado el siguiente array (ya lo tienes en el editor), crea un script con PHP que muestre un listado de los nombres de las capitales y sus correspondientes países. El listado debe ser parecido a:<br><code>La capital de Netherlands és Amsterdam</code><br><code>La capital de Greece és Athens</code><br><code>La capital de Germany és Berlin</code> ...`,
      starter: P`<?php
` + EU + P`

`,
      checks: [
        { msg: 'Una línea por cada uno de los 25 países', fn: (d, out) => lineas(out).filter(l => /^La capital de /.test(l)).length === 25 },
        { msg: 'Cada línea dice "La capital de País és Capital" con su pareja correcta', fn: (d, out) => { const ls = lineas(out); return EU_PARES.every(([p, c]) => ls.some(l => new RegExp('La capital de ' + p + ' (és|es) ' + c + '$').test(l))); } },
        { msg: 'Recorre el array con un bucle (no 25 echo)', fn: (d, o, code) => /foreach|for\s*\(|while/.test(code) && (code.match(/echo/g) || []).length < 10 }
      ],
      pista: '<code>foreach ($eu as $pais =&gt; $capital)</code>. Si quieres el orden del ejemplo (por capital), ordena antes con <code>asort($eu)</code>.',
      sol: P`<?php
` + EU + P`

asort($eu);
foreach ($eu as $pais => $capital) {
    echo "La capital de $pais és $capital<br>";
}
` },
    { id: 'pS3', prof: true, t: 'Ajedrez', dif: 2, modo: 'html',
      enun: `Dibuja una tabla de Ajedrez con tamaño <code>width="270px"</code> y cada celda ocupa 30px de anchura y altura.`,
      starter: P`<?php
// Tablero con dos bucles anidados
`,
      checks: [
        { msg: 'La tabla mide 270px de ancho', fn: (d, out) => /width\s*[:=]\s*["']?270(px)?/i.test(out) },
        { msg: 'Las celdas miden 30px', fn: (d, out) => /(width|height)\s*[:=]\s*["']?30(px)?/i.test(out) },
        { msg: 'Es cuadrada: mismo número de filas que de columnas (8 o más)', fn: d => { const f = filas(d); return f.length >= 8 && f.every(tr => celdas(tr).length === f.length); } },
        { msg: 'Los colores se alternan como en un tablero', fn: d => { const t = filas(d).map(celdas); const a = fondo(t[0][0]), b = fondo(t[0][1]); return a !== b && t.every((f, i) => f.every((c, j) => fondo(c) === ((i + j) % 2 ? b : a))); } }
      ],
      pista: 'Con 270px y celdas de 30px salen 9 por fila. La casilla es oscura si <code>($fila + $col) % 2</code> vale 1.',
      sol: P`<?php
echo "<table width='270px' cellspacing='0' cellpadding='0' border='1'>";
for ($x = 0; $x < 9; $x++) {
    echo "<tr>";
    for ($i = 0; $i < 9; $i++) {
        $color = ($x + $i) % 2 ? "black" : "white";
        echo "<td height='30px' width='30px' bgcolor='$color'></td>";
    }
    echo "</tr>";
}
echo "</table>";
` },
    { id: 'pS4', prof: true, t: 'Corta y larga', dif: 1, modo: 'html',
      enun: `Escribe un programa en PHP que devuelva la longitud máxima y mínima de los strings que contiene un array.<br>array: <code>("abcd","abc","de","hjjj","g","wer")</code><br><code>La longitud más corta es 1 y la más larga es 4</code>`,
      starter: P`<?php
$ar = array("abcd", "abc", "de", "hjjj", "g", "wer");

`,
      checks: [ { msg: 'Muestra "La longitud más corta es 1 y la más larga es 4"', fn: (d, out) => lineas(out).some(l => /La longitud m[aá]s corta es 1 y la m[aá]s larga es 4/.test(l)) },
                { msg: 'Calcula las longitudes con strlen (no las escribe a mano)', fn: (d, o, code) => /strlen/.test(code) } ],
      pista: 'Empieza con <code>$min = PHP_INT_MAX</code> y <code>$max = 0</code> y compáralos con <code>strlen($valor)</code>. También vale <code>array_map("strlen", $ar)</code> con <code>min</code> y <code>max</code>.',
      sol: P`<?php
$ar = array("abcd", "abc", "de", "hjjj", "g", "wer");

$max = 0;
$min = PHP_INT_MAX;
foreach ($ar as $valor) {
    if (strlen($valor) < $min) {
        $min = strlen($valor);
    }
    if (strlen($valor) > $max) {
        $max = strlen($valor);
    }
}
echo "La longitud más corta es $min y la más larga es $max";
` },
    { id: 'pS5', prof: true, t: 'Tabla de multiplicar', dif: 2, modo: 'html',
      enun: `Crea un programa que muestre por pantalla un cuadrado exactamente igual (fíjate bien en los encabezados, tanto de las filas como de las columnas) al de la imagen con las tablas de multiplicar.<br><small>La imagen del enunciado está en Aules. Según la solución del profesor: tabla de 10 × 10 con el producto de fila por columna, y la primera fila y la primera columna destacadas con otro color.</small>`,
      starter: P`<?php
// Tabla de 10 x 10 con encabezados de otro color
`,
      checks: [
        { msg: '10 filas de 10 celdas', fn: d => { const f = filas(d); return f.length === 10 && f.every(tr => celdas(tr).length === 10); } },
        { msg: 'Cada celda vale fila × columna', fn: d => filas(d).every((tr, i) => celdas(tr).every((c, j) => texto(c) === String((i + 1) * (j + 1)))) },
        { msg: 'La primera fila y la primera columna tienen otro estilo que el interior', fn: d => { const t = filas(d).map(celdas); const dentro = fondo(t[4][4]); return t[0].slice(1).every(c => fondo(c) !== dentro || c.tagName === 'TH') && t.slice(1).every(f => fondo(f[0]) !== dentro || f[0].tagName === 'TH'); } }
      ],
      pista: 'Dos <code>for</code> de 1 a 10. Si <code>$i == 1</code> o <code>$j == 1</code>, pinta la celda con <code>style="background-color: ..."</code>.',
      sol: P`<?php
echo "<table border='1'>";
for ($i = 1; $i <= 10; $i++) {
    echo "<tr>";
    for ($j = 1; $j <= 10; $j++) {
        if ($i == 1) {
            echo "<td style='background-color:blue; color:white;'>" . $i * $j . "</td>";
        } elseif ($j == 1) {
            echo "<td style='background-color:red; color:white;'>" . $i * $j . "</td>";
        } else {
            echo "<td>" . $i * $j . "</td>";
        }
    }
    echo "</tr>";
}
echo "</table>";
` },
    { id: 'pS6', prof: true, t: 'Array (50 aleatorios)', dif: 2, modo: 'html',
      enun: `Rellena un array de 50 valores de forma aleatoria, mostrándolos por pantalla. Por cosas de la vida, nos interesa ver esos ordenados de forma ascendiente y también descendiente.<br><small>Para la corrección: muestra tres líneas (separadas con <code>&lt;br&gt;</code>) con los 50 números cada una: tal como salen, ordenados de menor a mayor y de mayor a menor.</small>`,
      starter: P`<?php
$miArray = [];

`,
      checks: [
        { msg: 'Hay tres líneas de 50 números', fn: (d, out) => linea50(out).length >= 3 },
        { msg: 'Las tres líneas tienen los mismos números', fn: (d, out) => { const [a, b, c] = linea50(out); const k = x => [...x].sort((p, q) => p - q).join(); return a && k(a) === k(b) && k(b) === k(c); } },
        { msg: 'La segunda línea va de menor a mayor', fn: (d, out) => { const b = linea50(out)[1]; return b && b.every((x, i) => i === 0 || b[i - 1] <= x); } },
        { msg: 'La tercera línea va de mayor a menor', fn: (d, out) => { const c = linea50(out)[2]; return c && c.every((x, i) => i === 0 || c[i - 1] >= x); } },
        { msg: 'Los números son aleatorios (usa rand)', fn: (d, o, code) => /rand\s*\(|random_int/.test(code) }
      ],
      pista: '<code>for</code> de 50 vueltas con <code>$miArray[] = rand(0, 99)</code>; <code>sort</code> y <code>rsort</code> sobre copias; <code>implode(" ", ...)</code> para cada línea.',
      sol: P`<?php
$miArray = [];
for ($i = 0; $i < 50; $i++) {
    $miArray[] = rand(0, 99);
}
echo implode(" ", $miArray) . "<br>";

$asc = $miArray;
sort($asc);
echo implode(" ", $asc) . "<br>";

$desc = $miArray;
rsort($desc);
echo implode(" ", $desc) . "<br>";
` },
    { id: 'pS7', prof: true, t: 'Array 1 (mínimo, máximo y media)', dif: 2, modo: 'html',
      enun: `Usando el código del ejercicio anterior, nos interesa conocer el mínimo, máximo y la media.<br><small>Para la corrección: muestra primero la línea con los 50 números y después tres líneas <code>Mínimo: X</code>, <code>Máximo: X</code> y <code>Media: X</code>.</small>`,
      starter: P`<?php
$miArray = [];
for ($i = 0; $i < 50; $i++) {
    $miArray[] = rand(0, 99);
}
echo implode(" ", $miArray) . "<br>";

`,
      checks: [
        { msg: 'Se ven los 50 números', fn: (d, out) => linea50(out).length >= 1 },
        { msg: 'Mínimo correcto', fn: (d, out) => { const a = linea50(out)[0]; const l = lineas(out).find(x => /m[ií]nimo/i.test(x)); return a && l && nums(l)[0] === Math.min(...a); } },
        { msg: 'Máximo correcto', fn: (d, out) => { const a = linea50(out)[0]; const l = lineas(out).find(x => /m[aá]ximo/i.test(x)); return a && l && nums(l)[0] === Math.max(...a); } },
        { msg: 'Media correcta', fn: (d, out) => { const a = linea50(out)[0]; const l = lineas(out).find(x => /media/i.test(x)); return a && l && Math.abs(nums(l)[0] - a.reduce((s, x) => s + x, 0) / 50) < 0.01; } }
      ],
      pista: 'Como en la solución del profesor: empieza con <code>$min = $max = $miArray[0]</code> y recorre comparando. La media es la suma entre 50.',
      sol: P`<?php
$miArray = [];
for ($i = 0; $i < 50; $i++) {
    $miArray[] = rand(0, 99);
}
echo implode(" ", $miArray) . "<br>";

$min = $miArray[0];
$max = $miArray[0];
$suma = 0;
foreach ($miArray as $valor) {
    if ($valor < $min) $min = $valor;
    if ($valor > $max) $max = $valor;
    $suma += $valor;
}
echo "Mínimo: $min<br>";
echo "Máximo: $max<br>";
echo "Media: " . round($suma / count($miArray), 2) . "<br>";
` },
    { id: 'pS8', prof: true, t: 'Mujeres y hombres', dif: 2, modo: 'html',
      enun: `Rellena un array de 100 elementos de manera aleatoria con valores M o F (por ejemplo ["M", "M", "F", "M", ...]). Una vez completado, vuelve a recorrerlo y calcula cuántos elementos hay de cada uno de los valores almacenando el resultado en un array asociativo ['M' =&gt; 44, 'F' =&gt; 66] (no utilices variables para contar las M o las F). Finalmente, muestra el resultado por pantalla. Interesante usar <code>array_count_values</code>.<br><small>Para la corrección: muestra el array de resultados con <code>print_r</code>.</small>`,
      starter: P`<?php
$miArray = [];

`,
      checks: [
        { msg: 'Se muestra el resultado con print_r: [M] => ... y [F] => ...', fn: (d, out) => /\[M\]\s*=>\s*\d+/.test(out) && /\[F\]\s*=>\s*\d+/.test(out) },
        { msg: 'Entre M y F suman 100', fn: (d, out) => { const m = out.match(/\[M\]\s*=>\s*(\d+)/g), f = out.match(/\[F\]\s*=>\s*(\d+)/g); if (!m || !f) return false; return nums(m[m.length - 1])[0] + nums(f[f.length - 1])[0] === 100; } },
        { msg: 'Los valores son aleatorios (rand)', fn: (d, o, code) => /rand\s*\(|random_int|array_rand/.test(code) }
      ],
      pista: '<code>$miArray[] = rand(0, 1) ? "M" : "F";</code> y después <code>print_r(array_count_values($miArray))</code>.',
      sol: P`<?php
$miArray = [];
for ($i = 0; $i < 100; $i++) {
    $miArray[] = rand(0, 1) ? "M" : "F";
}
$resultado = array_count_values($miArray);
print_r($resultado);
` },
    { id: 'pS9', prof: true, t: 'Array bidimensional personas', dif: 2, modo: 'html',
      enun: `Mediante un array bidimensional, almacena el nombre, altura y email de 5 personas. Para ello, crea un array de personas, siendo cada persona un array asociativo: <code>[ ['nombre'=&gt;'Bruce', 'apellido'=&gt;'Wane', 'ciudad'=&gt;'Gotham'],[…],… ]</code>. Posteriormente, recorre el array y muéstralo en una tabla HTML, también sería interesante mostrar en cada array persona cuántos campos existen.`,
      starter: P`<?php
// $personas = [ ['nombre' => ..., 'altura' => ..., 'email' => ...], ... ];
`,
      checks: [
        { msg: 'Una tabla con al menos 5 filas de personas (con su email)', fn: d => filas(d).filter(tr => texto(tr).includes('@')).length >= 5 },
        { msg: 'Cada fila de persona muestra cuántos campos tiene (count)', fn: (d, o, code) => /count\s*\(/.test(code) && filas(d).filter(tr => texto(tr).includes('@')).every(tr => celdas(tr).some(c => texto(c) === '3')) },
        { msg: 'Se recorre con un bucle', fn: (d, o, code) => /foreach/.test(code) }
      ],
      pista: 'Recorre con <code>foreach ($personas as $p)</code> y pinta <code>$p["nombre"]</code>, <code>$p["altura"]</code>, <code>$p["email"]</code> y <code>count($p)</code> en celdas.',
      sol: P`<?php
$personas = [
    ['nombre' => 'Bruce', 'altura' => 1.88, 'email' => 'bruce@wayne.com'],
    ['nombre' => 'Clark', 'altura' => 1.91, 'email' => 'clark@planet.com'],
    ['nombre' => 'Selina', 'altura' => 1.70, 'email' => 'selina@gotham.com'],
    ['nombre' => 'Diana', 'altura' => 1.83, 'email' => 'diana@themyscira.com'],
    ['nombre' => 'Barry', 'altura' => 1.80, 'email' => 'barry@central.com'],
];

echo "<table border='1'><tr><th>Nombre</th><th>Altura</th><th>Email</th><th>Campos</th></tr>";
foreach ($personas as $persona) {
    echo "<tr><td>{$persona['nombre']}</td><td>{$persona['altura']}</td><td>{$persona['email']}</td><td>" . count($persona) . "</td></tr>";
}
echo "</table>";
` },
    { id: 'pS10', prof: true, t: 'Provincias rayos', dif: 3, modo: 'html',
      enun: `Dado el siguiente array (ya lo tienes en el editor) se tratará de visualizar todas las provincias, aquellas menores de 500 rayos se mostrará en verde y de color rojo cuando sean mayores, también deberá mostrarse el total acumulado.`,
      starter: P`<?php
` + RAYOS + P`

`,
      checks: [
        { msg: 'Aparecen todas las provincias', fn: d => { const t = texto(d.body); return PROVS.every(([p]) => t.includes(p)); } },
        { msg: 'Verde para menos de 500 y rojo para el resto', fn: d => { const els = [...d.body.querySelectorAll('*')].filter(e => e.children.length === 0 || e.tagName === 'P' || e.tagName === 'TD'); const col = p => { const e = els.filter(x => texto(x).startsWith(p) || texto(x).includes(p + ' ') || texto(x) === p).find(x => colorDe(x) !== ''); return e ? colorDe(e).toLowerCase() : ''; }; return PROVS.every(([p, n]) => { const c = col(p); return n < 500 ? /green|lime|verde|#0f0\b|#00ff00|#008000/.test(c) : /red|rojo|#f00\b|#ff0000/.test(c); }); } },
        { msg: 'Se muestra el total acumulado (general o por comunidad)', fn: d => { const t = texto(d.body).replace(/(\d)\.(\d{3})/g, '$1$2'); return t.includes(String(TOTAL_RAYOS)) || TOTALES_COM.every(x => t.includes(String(x))); } }
      ],
      pista: 'Dos <code>foreach</code>: comunidades y, dentro, <code>$comunidad["provincias"] as $provincia =&gt; $casos</code>. Elige <code>$color</code> con un if y pinta <code>&lt;p style="color:$color"&gt;</code>. Ve sumando en un acumulador.',
      sol: P`<?php
` + RAYOS + P`

$total = 0;
foreach ($comunidades as $comunidad) {
    $acumulados = 0;
    echo "<h2>" . $comunidad["comunidad"] . "</h2>";
    foreach ($comunidad["provincias"] as $provincia => $casos) {
        $color = $casos < 500 ? "green" : "red";
        echo "<p style=\"color:$color;\">$provincia → $casos</p>";
        $acumulados += $casos;
    }
    echo "<p><i>Casos totales en {$comunidad["comunidad"]}</i> → $acumulados</p>";
    $total += $acumulados;
}
echo "<h2>Total acumulado: $total</h2>";
` },
    { id: 'pS11', prof: true, t: 'Países y banderas', dif: 2, modo: 'html',
      enun: `Dado el siguiente array (ya lo tienes en el editor) se tratará de mostrar los países de algunos continentes y sus banderas.<br><small>Las imágenes están en Aules ("Imágenes Banderas"); aquí no se ven, pero se comprueba que el <code>&lt;img&gt;</code> apunta a la ruta correcta.</small>`,
      starter: P`<?php
` + PAISES + P`

`,
      checks: [
        { msg: 'Un encabezado por continente (5)', fn: d => ['Europa', 'América', 'África', 'Asia', 'Oceanía'].every(c => [...d.querySelectorAll('h1,h2,h3,th,caption')].some(h => texto(h).includes(c))) },
        { msg: 'Aparecen los 10 países', fn: d => PAIS_LISTA.every(p => texto(d.body).includes(p)) },
        { msg: '10 banderas con su ruta img/...png', fn: d => { const s = [...d.querySelectorAll('img')].map(i => i.getAttribute('src')); return s.length === 10 && s.every(x => /^img\/\w+\.png$/.test(x)); } }
      ],
      pista: 'Por cada continente un <code>&lt;h1&gt;</code> y una tabla; por cada país una fila con <code>&lt;img src="{$pais["bandera"]}"&gt;</code>.',
      sol: P`<?php
` + PAISES + P`

foreach ($continentes as $continente) {
    echo "<h1>" . $continente["continente"] . "</h1>";
    echo "<table border='1'><tr><th>País</th><th>Capital</th><th>Bandera</th></tr>";
    foreach ($continente["paises"] as $pais) {
        echo "<tr><td>{$pais["pais"]}</td><td>{$pais["capital"]}</td><td><img src=\"{$pais["bandera"]}\" width=\"40\"></td></tr>";
    }
    echo "</table>";
}
` },
    { id: 'pS12', prof: true, t: 'Paleta de colores', dif: 3, modo: 'html',
      enun: `La idea es que se visualicen las diferentes tonalidades de los distintos colores, es decir, todas las combinaciones de colores posibles con un incremento de 50 en cada tonalidad de la paleta, para ello, deberemos ir dando valores a RGB de 0 hasta 255 (incremento 50). Para visualizar el valor en hexadecimal se usará la función <code>dechex</code>.`,
      starter: P`<?php
// Tres bucles anidados: rojo, verde y azul de 0 a 255 de 50 en 50
`,
      checks: [
        { msg: '216 muestras (6 × 6 × 6 combinaciones)', fn: d => [...d.querySelectorAll('[style*="background"]')].length >= 216 },
        { msg: 'Todas las muestras tienen un color distinto', fn: d => new Set([...d.querySelectorAll('[style*="background"]')].map(e => (e.getAttribute('style') || '').replace(/\s/g, '').toLowerCase())).size >= 216 },
        { msg: 'Cada muestra enseña su valor en hexadecimal (#...)', fn: d => [...d.querySelectorAll('[style*="background"]')].every(e => /#[0-9a-f]{3,6}/i.test(texto(e))) },
        { msg: 'Usa dechex', fn: (d, o, code) => /dechex/.test(code) }
      ],
      pista: 'Como en la solución del profesor: <code>$hex = "#" . dechex($red) . dechex($green) . dechex($blue);</code> y <code>style="background-color: rgb($red,$green,$blue)"</code>.',
      sol: P`<?php
echo "<table>";
for ($red = 0; $red <= 255; $red += 50) {
    for ($green = 0; $green <= 255; $green += 50) {
        echo "<tr>";
        for ($blue = 0; $blue <= 255; $blue += 50) {
            $hex = "#" . str_pad(dechex($red), 2, "0", STR_PAD_LEFT) . str_pad(dechex($green), 2, "0", STR_PAD_LEFT) . str_pad(dechex($blue), 2, "0", STR_PAD_LEFT);
            echo "<td style=\"background-color: rgb($red,$green,$blue); color: " . ($red + $green + $blue > 380 ? "#000" : "#fff") . "\">$hex</td>";
        }
        echo "</tr>";
    }
}
echo "</table>";
` }
  ],
  proyectos: []
};

/* ═══════════ UD03 ═══════════ */
const ROBOT = P`$robot = "1 5W;1 1|2 1x1 1x2 1|;1@4 1U4 1@;1 1|2 3=2 1|;2 1\\5_1/";`;
const ROBOT_ESP = ['WWWWW', '|xx|', '@U@', '|===|', '\\_____/'];

PR.ud03 = {
  teoria: [
    { h: 'Más funciones de los apuntes', p: '<code>substr_count</code> cuenta cuántas veces aparece una subcadena y <code>substr_replace</code> reemplaza una parte a partir de una posición. Para HTML: <code>htmlentities</code> convierte todo a entidades (á a <code>&amp;aacute;</code>, ñ a <code>&amp;ntilde;</code>) y <code>htmlspecialchars</code> solo los caracteres especiales (&amp;, ", \', &lt;, &gt;). Al comparar, <code>strcmp</code> devuelve 0 si son iguales, negativo si la primera va antes y positivo si va después; también funcionan <code>&lt;</code> y <code>&gt;</code> entre cadenas.',
      code: P`<?php
$batman = "Bruce Wayne es Batman";
echo substr($batman, 6, 5), "\n";           // Wayne
echo substr_count($batman, "B"), "\n";      // 2
echo substr_replace($batman, "Superman", 15), "\n";
echo htmlentities("Peña & <b>"), "\n";
var_dump(strcmp("Alfa", "Beta"), "Alfa" < "Beta", strcmp("Alfa6", "Alfa5"));` }
  ],
  quiz: [
    { q: '¿Qué imprime?', code: P`<?php
echo substr_count("Bruce Wayne es Batman", "B");`, o: ['1', '2', '3'], a: 1, chk: true, why: 'Hay dos B mayúsculas: Bruce y Batman.' }
  ],
  retos: [
    { id: 'pC1', prof: true, t: 'Escritura Kani', dif: 1,
      enun: `Escribe una frase en minúsculas y la devuelva de forma Kani, por ejemplo:<br><code>"escribe una código que transforme esta frase"</code> → <code>EsCrIbE UnA CódIgO QuE TrAnSfOrMe eStA FrAsE</code><br><small>Para la corrección: escribe la función <code>kani(string $frase): string</code>. Como en la solución del profesor, se pone en mayúscula cada carácter de posición par de la cadena.</small>`,
      starter: P`<?php
function kani(string $frase): string {
    // ...
}
`,
      tests: [ { c: P`echo kani("escribe una código que transforme esta frase");`, e: 'EsCrIbE UnA CódIgO QuE TrAnSfOrMe eStA FrAsE' }, { c: P`echo kani("hola");`, e: 'HoLa' }, { c: P`echo "[" . kani("") . "]";`, e: '[]' } ],
      pista: 'Recorre con <code>for ($i = 0; $i &lt; strlen($frase); $i += 2)</code> y cambia <code>$frase[$i] = strtoupper($frase[$i])</code>.',
      sol: P`<?php
function kani(string $frase): string {
    for ($i = 0; $i < strlen($frase); $i += 2) {
        $frase[$i] = strtoupper($frase[$i]);
    }
    return $frase;
}
` },
    { id: 'pC2', prof: true, t: 'Posiciones impares', dif: 1,
      enun: `Lee una frase y devuelve una nueva con solo los caracteres de las posiciones impares en letra mayúsculas.<br><small>Para la corrección: <code>posicionesImpares(string $frase): string</code>. Las posiciones empiezan en 0.</small>`,
      starter: P`<?php
function posicionesImpares(string $frase): string {
    // ...
}
`,
      tests: [ { c: P`echo posicionesImpares("abcdef");`, e: 'BDF' }, { c: P`echo posicionesImpares("Hola mundo");`, e: 'OAMNO' }, { c: P`echo "[" . posicionesImpares("a") . "]";`, e: '[]' } ],
      pista: 'Si <code>$i % 2</code> vale 1, añade <code>strtoupper($frase[$i])</code> al resultado.',
      sol: P`<?php
function posicionesImpares(string $frase): string {
    $nueva = "";
    for ($i = 0; $i < strlen($frase); $i++) {
        if ($i % 2) {
            $nueva .= strtoupper($frase[$i]);
        }
    }
    return $nueva;
}
` },
    { id: 'pC3', prof: true, t: 'Letras y palabras', dif: 2,
      enun: `A partir de una frase con palabras sólo separadas por espacios, devolver: letras totales y cantidad de palabras; una línea por cada palabra indicando su tamaño. Echad un vistazo a la función <code>str_word_count</code>.<br><small>Para la corrección: <code>analizarFrase(string $frase): string</code> devuelve <code>Letras: N</code> (sin contar espacios), <code>Palabras: N</code> y una línea <code>palabra: tamaño</code> por cada palabra, separadas por saltos de línea.</small>`,
      starter: P`<?php
function analizarFrase(string $frase): string {
    // ...
}
`,
      tests: [ { c: P`echo analizarFrase("hola que tal");`, e: 'Letras: 10\nPalabras: 3\nhola: 4\nque: 3\ntal: 3' }, { c: P`echo analizarFrase("PHP");`, e: 'Letras: 3\nPalabras: 1\nPHP: 3' } ],
      pista: '<code>explode(" ", $frase)</code> te da las palabras; las letras son <code>strlen(str_replace(" ", "", $frase))</code>. Junta las líneas con <code>implode("\n", ...)</code>.',
      sol: P`<?php
function analizarFrase(string $frase): string {
    $palabras = explode(" ", $frase);
    $lineas = [];
    $lineas[] = "Letras: " . strlen(str_replace(" ", "", $frase));
    $lineas[] = "Palabras: " . count($palabras);
    foreach ($palabras as $palabra) {
        $lineas[] = "$palabra: " . strlen($palabra);
    }
    return implode("\n", $lineas);
}
` },
    { id: 'pC4', prof: true, t: 'Contar vocales', dif: 2,
      enun: `A partir de una frase, devuelve la cantidad de cada una de las vocales, y el total de ellas. Hacedlo de forma tradicional y usando <code>substr_count</code>.<br><small>Para la corrección: dos funciones que devuelven <code>["a" =&gt; .., "e" =&gt; .., "i" =&gt; .., "o" =&gt; .., "u" =&gt; .., "total" =&gt; ..]</code>: <code>vocalesBucle()</code> recorriendo la frase y <code>vocalesSubstr()</code> con substr_count. Solo vocales minúsculas sin tilde.</small>`,
      starter: P`<?php
function vocalesBucle(string $frase): array {
    // ...
}

function vocalesSubstr(string $frase): array {
    // ...
}
`,
      tests: [ { c: P`echo json_encode(vocalesBucle("murcielago"));`, e: '{"a":1,"e":1,"i":1,"o":1,"u":1,"total":5}' }, { c: P`echo json_encode(vocalesSubstr("la casa de papel"));`, e: '{"a":4,"e":2,"i":0,"o":0,"u":0,"total":6}' },
               { c: P`$f = "a partir de una frase devuelve la cantidad de cada una de las vocales"; echo vocalesBucle($f) === vocalesSubstr($f) ? "iguales" : "distintos";`, e: 'iguales' } ],
      requerido: [ { re: P`substr_count`, msg: 'vocalesSubstr usa substr_count' } ],
      pista: 'Prepara <code>$cuenta = ["a" =&gt; 0, "e" =&gt; 0, "i" =&gt; 0, "o" =&gt; 0, "u" =&gt; 0]</code>, suma y al final añade <code>"total" =&gt; array_sum($cuenta)</code>.',
      sol: P`<?php
function vocalesBucle(string $frase): array {
    $cuenta = ["a" => 0, "e" => 0, "i" => 0, "o" => 0, "u" => 0];
    for ($i = 0; $i < strlen($frase); $i++) {
        if (isset($cuenta[$frase[$i]])) {
            $cuenta[$frase[$i]]++;
        }
    }
    $cuenta["total"] = array_sum($cuenta);
    return $cuenta;
}

function vocalesSubstr(string $frase): array {
    $cuenta = [];
    foreach (["a", "e", "i", "o", "u"] as $v) {
        $cuenta[$v] = substr_count($frase, $v);
    }
    $cuenta["total"] = array_sum($cuenta);
    return $cuenta;
}
` },
    { id: 'pC5', prof: true, t: 'Retrato robot', dif: 3, modo: 'html',
      enun: `Dada la siguiente cadena se trata de dibujar el retrato robot:<br><code>$robot= "1 5W;1 1|2 1x1 1x2 1|;1@4 1U4 1@;1 1|2 3=2 1|;2 1\\\\5_1/";</code><br>Genera espacios vacíos en HTML <code>"&amp;nbsp;"</code>. Funciones interesantes: <code>explode</code>, <code>strlen</code>.<br><small>Cada ";" es una línea; dentro, cada pareja es (veces, carácter).</small>`,
      starter: P`<?php
` + ROBOT + P`

`,
      checks: [
        { msg: '5 líneas separadas con <br>', fn: (d, out) => (out.match(/<br\s*\/?>/gi) || []).length >= 4 },
        { msg: 'Usa &nbsp; para los espacios', fn: (d, out) => /&nbsp;/.test(out) },
        { msg: 'El dibujo es correcto: WWWWW, | x x |, @ U @, | === |, \\_____/', fn: (d, out) => { const ls = out.split(/<br\s*\/?>/i).map(l => new DOMParser().parseFromString(l, 'text/html').body.textContent.replace(/[\s\u00a0]/g, '')).filter(Boolean); return ROBOT_ESP.every((e, i) => ls[i] === e); } }
      ],
      pista: '<code>explode(";", $robot)</code>; en cada trozo recorre de 2 en 2: <code>$veces = $trozo[$j]</code> y <code>$caracter = $trozo[$j + 1]</code>. Un espacio se pinta como <code>&amp;nbsp;</code>.',
      sol: P`<?php
` + ROBOT + P`

$trozos = explode(";", $robot);
foreach ($trozos as $trozo) {
    for ($j = 0; $j < strlen($trozo); $j += 2) {
        $veces = (int)$trozo[$j];
        $caracter = $trozo[$j + 1] === " " ? "&nbsp;" : $trozo[$j + 1];
        echo str_repeat($caracter, $veces);
    }
    echo "<br>";
}
` },
    { id: 'pC6', prof: true, t: 'Separar en millares', dif: 2,
      enun: `Dado un número cualesquiera, por ejemplo, 1123456789, se trata separar en millares 1.123.456.789, usando funciones de cadenas.<br><small>Para la corrección: <code>separarMillares(string $num): string</code>. No vale <code>number_format</code>.</small>`,
      starter: P`<?php
function separarMillares(string $num): string {
    // ...
}
`,
      tests: [ { c: P`echo separarMillares("1123456789");`, e: '1.123.456.789' }, { c: P`echo separarMillares("123456789");`, e: '123.456.789' }, { c: P`echo separarMillares("999");`, e: '999' }, { c: P`echo separarMillares("1000");`, e: '1.000' } ],
      prohibido: [ { re: P`number_format`, msg: 'Sin number_format' } ],
      pista: 'Como el profesor: desde <code>strlen($num) - 3</code> hacia atrás de 3 en 3, parte con <code>substr</code> y mete un punto en medio.',
      sol: P`<?php
function separarMillares(string $num): string {
    $resultado = $num;
    for ($i = strlen($num) - 3; $i > 0; $i -= 3) {
        $resultado = substr($resultado, 0, $i) . "." . substr($resultado, $i);
    }
    return $resultado;
}
` },
    { id: 'pC7', prof: true, t: 'Contraseña segura', dif: 3,
      enun: `Queremos saber si una contraseña es segura. Para que sea segura debe cumplir las siguientes reglas:<br>• Debe contener al menos una vocal.<br>• No debe tener tres vocales consecutivas o tres consonantes consecutivas.<br>• No debe tener dos ocurrencias consecutivas de la misma letra, excepto por 'ee' o 'oo'.<br>• La longitud mínima es de 6 caracteres y la máxima de 10.<br>• Los espacios en blanco no están permitidos.<br><small>Para la corrección: <code>esSegura(string $pass): bool</code>. Trabaja con letras minúsculas.</small>`,
      starter: P`<?php
function esSegura(string $pass): bool {
    // ...
}
`,
      tests: [ { c: P`var_export(esSegura("rtiseewaf"));`, e: 'true' }, { c: P`var_export(esSegura("leeroo"));`, e: 'true' }, { c: P`var_export(esSegura("feeel"));`, e: 'false' },
               { c: P`var_export(esSegura("abcdef"));`, e: 'false' }, { c: P`var_export(esSegura("tobbaa"));`, e: 'false' }, { c: P`var_export(esSegura("hola mundo"));`, e: 'false' },
               { c: P`var_export(esSegura("abc"));`, e: 'false' }, { c: P`var_export(esSegura("rtsplk"));`, e: 'false' }, { c: P`var_export(esSegura("baliente"));`, e: 'true' } ],
      pista: 'Lleva dos contadores de rachas (vocales y consonantes) que se reinician al cambiar de tipo. Comprueba la longitud y los espacios antes del bucle. Ojo: la solución publicada en Aules tiene un fallo en la condición de longitud (usa &amp;&amp; donde va ||).',
      sol: P`<?php
function esSegura(string $pass): bool {
    if (strlen($pass) < 6 || strlen($pass) > 10 || str_contains($pass, " ")) {
        return false;
    }
    $vocales = "aeiou";
    $hayVocal = false;
    $rachaV = 0;
    $rachaC = 0;
    for ($i = 0; $i < strlen($pass); $i++) {
        $c = $pass[$i];
        if (str_contains($vocales, $c)) {
            $hayVocal = true;
            $rachaV++;
            $rachaC = 0;
        } else {
            $rachaC++;
            $rachaV = 0;
        }
        if ($rachaV === 3 || $rachaC === 3) {
            return false;
        }
        if ($i > 0 && $c === $pass[$i - 1] && $c !== "e" && $c !== "o") {
            return false;
        }
    }
    return $hayVocal;
}
` },
    { id: 'pC8', prof: true, t: 'Cifrado de Julio César', dif: 3,
      enun: `El emperador Julio César utilizaba un código cuando quería mantener en secreto un mensaje. El cifrado consistía en sustituir la primera letra del alfabeto, A, por la cuarta, D, y así sucesivamente con las demás. El alfabeto latino que utilizaba Julio César queda descrito en la siguiente tabla:<br><code>Alfabeto original: A B C D E F G H I K L M N O P Q R S T V</code><br><code>Alfabeto cifrado:  D E F G H I K L M N O P Q R S T V A B C</code><br>Este tipo de cifrado es un código de rotación, donde la clave de rotación es 3. Escribe un programa que permita cifrar o descifrar utilizando un código de rotación. La clave del código podrá elegirse. No puede usarse el alfabeto cifrado como cadena auxiliar o array.<br><small>Para la corrección: <code>cesar(string $texto, int $clave): string</code>. Pasa el texto a mayúsculas; lo que no esté en el alfabeto se queda igual; una clave negativa descifra.</small>`,
      starter: P`<?php
function cesar(string $texto, int $clave): string {
    $alfabeto = "ABCDEFGHIKLMNOPQRSTV";
    // ...
}
`,
      tests: [ { c: P`echo cesar("COPACAVANA", 3);`, e: 'FRSDFDCDQD' }, { c: P`echo cesar("FRSDFDCDQD", -3);`, e: 'COPACAVANA' }, { c: P`echo cesar("veni vidi vici", 3);`, e: 'CHQM CMGM CMFM' }, { c: P`echo cesar("ABC", 23);`, e: 'DEF' } ],
      prohibido: [ { re: P`DEFGHIKLMNOPQRSTVABC`, msg: 'No se usa el alfabeto cifrado como cadena auxiliar' } ],
      pista: '<code>$pos = strpos($alfabeto, $c)</code> y el nuevo índice es <code>(($pos + $clave) % 20 + 20) % 20</code> (el doble módulo sirve para claves negativas).',
      sol: P`<?php
function cesar(string $texto, int $clave): string {
    $alfabeto = "ABCDEFGHIKLMNOPQRSTV";
    $n = strlen($alfabeto);
    $texto = strtoupper($texto);
    $resultado = "";
    for ($i = 0; $i < strlen($texto); $i++) {
        $pos = strpos($alfabeto, $texto[$i]);
        if ($pos === false) {
            $resultado .= $texto[$i];
        } else {
            $resultado .= $alfabeto[(($pos + $clave) % $n + $n) % $n];
        }
    }
    return $resultado;
}
` }
  ],
  proyectos: []
};

/* ═══════════ UD04 ═══════════ */
const sel = (d, s) => d.querySelectorAll(s).length;
PR.ud04 = {
  teoria: [
    { h: 'Recoger datos en la misma página y variables del servidor', p: 'Los apuntes muestran un formulario que se procesa a sí mismo con <code>action="&lt;?php echo $_SERVER[\'PHP_SELF\'] ?&gt;"</code> (o <code>action=""</code>). PHP guarda la información de la petición en arrays globales: <code>$_GET</code>, <code>$_POST</code>, <code>$_COOKIE</code>, <code>$_FILES</code>, <code>$_ENV</code> y <code>$_SERVER</code>. De <code>$_SERVER</code> conviene conocer: <code>PHP_SELF</code>, <code>SERVER_SOFTWARE</code>, <code>SERVER_NAME</code>, <code>REQUEST_METHOD</code>, <code>REQUEST_URI</code>, <code>QUERY_STRING</code>, <code>REMOTE_ADDR</code>, <code>HTTP_USER_AGENT</code> y <code>HTTP_REFERER</code> (la página desde la que se hizo la petición, la que pide el ejercicio del formulario persona).',
      code: P`<?php
$_SERVER["HTTP_REFERER"] = "http://localhost/formulario.php";   // simulado
echo $_SERVER["REQUEST_METHOD"] ?? "", "\n";
echo "Enviado desde: " . ($_SERVER["HTTP_REFERER"] ?? "acceso directo");` },
    { h: 'MAX_FILE_SIZE y php.ini', p: 'En el formulario de subida, el campo oculto <code>MAX_FILE_SIZE</code> debe ir antes del <code>input type="file"</code>. En el servidor, <code>basename()</code> quita la ruta del nombre y <code>move_uploaded_file</code> mueve el temporal a su destino. Los límites se cambian en php.ini: <code>file_uploads</code>, <code>upload_max_filesize</code> (2M por defecto), <code>post_max_size</code> (mayor que el anterior), <code>max_file_uploads</code>, <code>max_input_time</code>, <code>memory_limit</code> y <code>max_execution_time</code>.' }
  ],
  quiz: [],
  retos: [
    { id: 'pF1', prof: true, t: 'Formulario persona', dif: 2, modo: 'html',
      enun: `Haga un documento con estas características que envíe los siguientes datos: nombre (text), apellido (text), contraseña (password), si el usuario es alumno o profesor (select), actividades favoritas (mín. 4) (checkbox), género (M o F) (radiobutton), edad (entre 18 y 99) (number), comentarios (textarea), input tipo color, un campo oculto con el nombre oculto y valor prueba (hidden). Además se debe mostrar desde la web que ha enviado la información: <code>HTTP_REFERER</code>.`,
      starter: P`<?php
// Muestra lo recibido si se ha enviado el formulario, y debajo el formulario
?>
<form action="" method="post">

</form>
`,
      escenarios: [ { nombre: 'Sin enviar', pre: P`$_POST = [];`, checks: [
        { msg: 'Campos de texto nombre y apellido', fn: d => sel(d, 'input[name="nombre"]') && sel(d, 'input[name="apellido"]') },
        { msg: 'Campo de contraseña', fn: d => sel(d, 'input[type="password"]') > 0 },
        { msg: 'Select con alumno y profesor', fn: d => [...d.querySelectorAll('select option')].map(o => texto(o).toLowerCase() + ' ' + (o.value || '').toLowerCase()).join(' ').match(/alumn.*profe|profe.*alumn/) !== null },
        { msg: 'Al menos 4 checkboxes de actividades con name terminado en []', fn: d => { const c = [...d.querySelectorAll('input[type="checkbox"]')]; return c.length >= 4 && c.every(x => /\[\]$/.test(x.name)); } },
        { msg: 'Radios M y F con el mismo name', fn: d => { const r = [...d.querySelectorAll('input[type="radio"]')]; return r.length >= 2 && new Set(r.map(x => x.name)).size === 1 && r.some(x => /^m/i.test(x.value)) && r.some(x => /^f/i.test(x.value)); } },
        { msg: 'Edad: number entre 18 y 99', fn: d => [...d.querySelectorAll('input[type="number"]')].some(x => x.getAttribute('min') === '18' && x.getAttribute('max') === '99') },
        { msg: 'Textarea de comentarios', fn: d => sel(d, 'textarea') > 0 },
        { msg: 'Input de tipo color', fn: d => sel(d, 'input[type="color"]') > 0 },
        { msg: 'Campo oculto name="oculto" value="prueba"', fn: d => sel(d, 'input[type="hidden"][name="oculto"][value="prueba"]') > 0 },
        { msg: 'Muestra HTTP_REFERER', fn: (d, o, code) => /HTTP_REFERER/.test(code) }
      ] } ],
      pista: 'Las actividades: <code>&lt;input type="checkbox" name="actividades[]" value="leer"&gt;</code>. Para mostrar los datos, comprueba antes <code>isset($_POST["enviar"])</code>.',
      sol: P`<?php
if (isset($_POST["enviar"])) {
    echo "Nombre: " . htmlspecialchars($_POST["nombre"]) . " " . htmlspecialchars($_POST["apellido"]) . "<br>";
    echo "Tipo: " . htmlspecialchars($_POST["tipo"]) . "<br>";
    echo "Actividades: " . htmlspecialchars(implode(", ", $_POST["actividades"] ?? [])) . "<br>";
    echo "Género: " . htmlspecialchars($_POST["genero"] ?? "") . "<br>";
    echo "Edad: " . htmlspecialchars($_POST["edad"]) . "<br>";
    echo "Comentarios: " . htmlspecialchars($_POST["comentarios"]) . "<br>";
    echo "Color: " . htmlspecialchars($_POST["color"]) . "<br>";
    echo "Oculto: " . htmlspecialchars($_POST["oculto"]) . "<br>";
    echo "Enviado desde: " . htmlspecialchars($_SERVER["HTTP_REFERER"] ?? "acceso directo") . "<br>";
}
?>
<form action="" method="post">
    <input type="text" name="nombre" placeholder="Nombre"><br>
    <input type="text" name="apellido" placeholder="Apellido"><br>
    <input type="password" name="pass" placeholder="Contraseña"><br>
    <select name="tipo">
        <option value="alumno">Alumno</option>
        <option value="profesor">Profesor</option>
    </select><br>
    <input type="checkbox" name="actividades[]" value="leer"> Leer
    <input type="checkbox" name="actividades[]" value="deporte"> Deporte
    <input type="checkbox" name="actividades[]" value="musica"> Música
    <input type="checkbox" name="actividades[]" value="viajar"> Viajar<br>
    <input type="radio" name="genero" value="M"> M
    <input type="radio" name="genero" value="F"> F<br>
    <input type="number" name="edad" min="18" max="99"><br>
    <textarea name="comentarios"></textarea><br>
    <input type="color" name="color"><br>
    <input type="hidden" name="oculto" value="prueba">
    <input type="submit" name="enviar" value="Enviar">
</form>
` },
    { id: 'pF2', prof: true, t: 'Mini calculadora', dif: 1, modo: 'html',
      enun: `Se desea realizar una calculadora de sólo SUMA, para ello tendremos dos inputs y un botón, cuando se apriete el botón deberá enviar el formulario al server haciendo la operación y mostrando el resultado.<br><small>Para la corrección: llama a los campos <code>n1</code> y <code>n2</code> y al botón <code>sumar</code>. Se prueba sin enviar y enviando 7 y 5.</small>`,
      starter: P`<?php

?>
<form action="" method="post">

</form>
`,
      escenarios: [
        { nombre: 'Sin enviar', pre: P`$_POST = [];`, checks: [ { msg: 'Formulario con los inputs n1 y n2 y el botón sumar', fn: d => sel(d, '[name="n1"]') && sel(d, '[name="n2"]') && sel(d, '[name="sumar"]') }, { msg: 'Sin enviar no aparece ningún Warning', fn: (d, out) => !/Warning|Notice/.test(out) } ] },
        { nombre: 'Enviando 7 y 5', pre: P`$_POST = ["n1" => "7", "n2" => "5", "sumar" => "Sumar"]; $_SERVER["REQUEST_METHOD"] = "POST";`, checks: [ { msg: 'Muestra el resultado 12', fn: (d, out) => /\b12\b/.test(plano(out)) } ] }
      ],
      pista: '<code>if (isset($_POST["sumar"])) { echo $_POST["n1"] + $_POST["n2"]; }</code>',
      sol: P`<?php
if (isset($_POST["sumar"])) {
    $resultado = (float)$_POST["n1"] + (float)$_POST["n2"];
    echo "<h2>Resultado: $resultado</h2>";
}
?>
<form action="" method="post">
    <input type="number" name="n1"> +
    <input type="number" name="n2">
    <button name="sumar">Sumar</button>
</form>
` },
    { id: 'pF3', prof: true, t: 'Formulario y vectores', dif: 2, modo: 'html',
      enun: `Se desea realizar un formulario en el servidor que genere 10 inputs y un botón, a continuación el servidor recogerá todos los datos, los mostrará y calculará la suma total.<br><small>Para la corrección: los inputs se llaman <code>numero[]</code> y el botón <code>enviar</code>. Se prueba sin enviar y enviando del 1 al 10.</small>`,
      starter: P`<?php
// Genera el formulario con un bucle
`,
      escenarios: [
        { nombre: 'Sin enviar', pre: P`$_POST = [];`, checks: [ { msg: '10 inputs con name="numero[]" generados con un bucle', fn: (d, o, code) => sel(d, 'input[name="numero[]"]') === 10 && /for\s*\(|while|foreach/.test(code) }, { msg: 'Botón enviar', fn: d => sel(d, '[name="enviar"]') > 0 } ] },
        { nombre: 'Enviando 1 a 10', pre: P`$_POST = ["numero" => ["1","2","3","4","5","6","7","8","9","10"], "enviar" => "Enviar"]; $_SERVER["REQUEST_METHOD"] = "POST";`, checks: [ { msg: 'Muestra los datos recibidos', fn: (d, out) => /\b1\D+2\D+3\D+4\D+5\b/.test(plano(out)) }, { msg: 'Muestra la suma total 55', fn: (d, out) => /\b55\b/.test(plano(out)) } ] }
      ],
      pista: 'El profesor usa <code>array_sum($_POST["numero"])</code>. Para mostrarlos, <code>implode(", ", $_POST["numero"])</code>.',
      sol: P`<?php
if (isset($_POST["enviar"])) {
    $numeros = $_POST["numero"];
    echo "<p>Datos: " . htmlspecialchars(implode(", ", $numeros)) . "</p>";
    echo "<h2>Resultado: " . array_sum($numeros) . "</h2>";
}
echo "<form action='' method='post'>";
for ($i = 0; $i < 10; $i++) {
    echo "<label>Número $i: <input type='text' name='numero[]'></label><br>";
}
echo "<input type='submit' name='enviar' value='Enviar'>";
echo "</form>";
` }
  ],
  proyectos: [
    { id: 'pF4', t: 'Subida de ficheros (partes 1 y 2)', origen: 'Ejercicio del profesor',
      enun: '<strong>Parte 1:</strong> se desea hacer una pequeña aplicación que muestre las imágenes que sube un usuario con un tamaño de 100px. NOTA: crear una carpeta llamada "subida" donde se guardarán las imágenes y darle permisos de escritura. Recomendable usar <code>isset</code>; investigar qué hace la función <code>scandir</code>.<br><strong>Parte 2:</strong> sería interesante que nos diera opción de poder eliminar las imágenes que hemos subido a nuestro servidor. Crearemos unos botones que cada uno de ellos eliminará la imagen que tiene a su lado. Interesante mirar qué hace <code>unlink</code>.',
      pasos: [ 'Crea la carpeta <code>subida/</code> con permisos de escritura dentro del contenedor.', 'El formulario necesita <code>enctype="multipart/form-data"</code> y <code>method="post"</code>.', 'Lista con <code>array_slice(scandir("./subida"), 2)</code> para saltar <code>.</code> y <code>..</code>.', 'Cada imagen con su botón de borrar; el profesor envía la posición en el array, aquí se envía el nombre y se limpia con <code>basename</code>.' ],
      archivos: [ { n: 'subida.php (partes 1 y 2)', code: P`<?php
$dir = "./subida/";

if (isset($_POST["enviar"])) {
    $destino = $dir . basename($_FILES["fichero_usuario"]["name"]);
    if (move_uploaded_file($_FILES["fichero_usuario"]["tmp_name"], $destino)) {
        echo "El fichero es válido y se subió con éxito.";
    } else {
        echo "¡Posible ataque de subida de ficheros!";
    }
} elseif (isset($_POST["borrar"])) {
    $ruta = $dir . basename($_POST["borrar"]);
    if (file_exists($ruta)) {
        unlink($ruta);
    }
}
?>
<form enctype="multipart/form-data" action="" method="POST">
    <input type="hidden" name="MAX_FILE_SIZE" value="3000000">
    Enviar este fichero: <input name="fichero_usuario" type="file">
    <input type="submit" name="enviar" value="Enviar fichero">
</form>

<?php
foreach (array_slice(scandir($dir), 2) as $imagen) {
    $nombre = htmlspecialchars($imagen);
    echo "<img src='{$dir}{$nombre}' width='100px'>";
    echo "<form action='' method='POST' style='display:inline-block'>";
    echo "<button name='borrar' value='$nombre'>Borrar</button>";
    echo "</form><br>";
}` } ] }
  ]
};
})();
