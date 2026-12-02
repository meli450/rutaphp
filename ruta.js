/* Ruta definitiva: orden y unidades del profesor. Sus ejercicios primero; los inventados quedan como Extra. */
(() => {
const viejos = Object.fromEntries(window.CURSO.modulos.map(m => [m.id, m]));
const PR = window.PROFESOR;
const de = (...ids) => ids.flatMap(id => viejos[id] ? viejos[id].retos : []);
const extra = rs => rs.map(r => Object.assign(r, { extra: !r.prof && !r.logica }));
const logica = (ids, nota) => ids.map(id => { const r = de(...Object.keys(viejos)).find(x => x.id === id); return Object.assign(r, { logica: true, prof: true, origen: nota || r.origen }); });
const teo = (...ids) => ids.flatMap(id => viejos[id] ? viejos[id].teoria : []);
const quiz = (...ids) => ids.flatMap(id => viejos[id] ? viejos[id].quiz : []);
const tram = (...ids) => ids.flatMap(id => viejos[id] ? viejos[id].trampas : []);
const proy = (...ids) => ids.flatMap(id => viejos[id] ? viejos[id].proyectos : []);
const sinProf = rs => rs.filter(r => !r.logica);

/* Proyectos de sesiones y ficheros: enunciado literal del profesor */
const p = Object.fromEntries(proy('m6', 'm7', 'm8', 'm9', 'm10', 'm11').map(x => [x.id, x]));
for (const [id, enun] of Object.entries(PR.enunciados)) {
  if (!p[id]) continue;
  p[id].enun = enun;
  p[id].origen = 'Ejercicio del profesor';
  p[id].solNota = 'Solución propuesta; la del profesor está en Aules.';
}

/* Retos que ya eran la lógica de sus ejercicios */
const logSes = logica(['m7r1', 'm7r2', 'm7r3', 'm7r4', 'm7r6', 'm7r5']);
const logFich = logica(['m8r1', 'm8r2', 'm8r3']);

const E = [
  { id: 'ud01', linea: 'azul', corto: 'Arquitectura', t: 'Arquitectura web y Docker', ud: 'UD01', semana: 1, horas: 8, guia: 'apuntes 1 y 2',
    meta: 'Cliente-servidor, páginas dinámicas, capas, MVC y el entorno Docker LAMP con el que trabajaréis todo el curso.',
    teoria: PR.ud01.teoria, quiz: PR.ud01.quiz, trampas: ['Confundir imagen (plantilla) con contenedor (instancia en marcha).', 'Olvidar <code>-d</code> en <code>docker compose up</code> y cerrar la terminal: se paran los servicios.', 'Editar archivos fuera de la carpeta montada en el contenedor y no ver los cambios.'],
    retos: [], proyectos: PR.ud01.proyectos },
  { id: 'ud02', linea: 'azul', corto: 'Sintaxis', t: 'El lenguaje PHP: sintaxis y arrays', ud: 'UD02', semana: 2, horas: 10, guia: 'apuntes 3',
    meta: 'Código embebido, variables, constantes, operadores, condiciones, bucles y arrays, con los 12 ejercicios de sintaxis de Aules.',
    teoria: [...teo('m1'), ...PR.ud02.teoria.slice(0, 1), ...teo('m2'), ...teo('m3'), ...PR.ud02.teoria.slice(1)], quiz: [...quiz('m1', 'm2', 'm3'), ...PR.ud02.quiz], trampas: [...tram('m1'), ...tram('m3')],
    retos: [...PR.ud02.retos, ...extra(de('m1', 'm2', 'm3'))], proyectos: [] },
  { id: 'ud03', linea: 'azul', corto: 'Cadenas', t: 'Cadenas', ud: 'UD03', semana: 3, horas: 8, guia: 'apuntes 4',
    meta: 'Medir, cortar, buscar, comparar y transformar texto, con los 8 ejercicios de cadenas de Aules.',
    teoria: [...teo('m4'), ...PR.ud03.teoria], quiz: [...quiz('m4'), ...PR.ud03.quiz], trampas: tram('m4'),
    retos: [...PR.ud03.retos, ...extra(de('m4'))], proyectos: proy('m3') },
  { id: 'ud04', linea: 'roja', corto: 'Formularios', t: 'Formularios y validación', ud: 'UD04', semana: 4, horas: 8, guia: 'apuntes 5',
    meta: 'GET y POST, campos multivalor, isset, variables del servidor, XSS y subida de ficheros, con los ejercicios de formularios de Aules.',
    teoria: [...teo('m6'), ...PR.ud04.teoria], quiz: quiz('m6'), trampas: tram('m6'),
    retos: [...PR.ud04.retos, ...extra(de('m6'))], proyectos: [...PR.ud04.proyectos, ...proy('m6').map(x => Object.assign(x, { extra: true }))] },
  { id: 'ud06', linea: 'roja', corto: 'Sesiones', t: 'Sesiones y cookies', ud: 'UD06', semana: 5, horas: 8, guia: 'apuntes 6 y 7',
    meta: 'Mantener el estado: cookies, sesiones, carritos y el login de Aules con roles y caducidad.',
    teoria: [...PR.ud06.teoria.slice(0, 2), ...teo('m7'), PR.ud06.teoria[2]], quiz: [...quiz('m7'), ...PR.ud06.quiz], trampas: tram('m7'),
    retos: [...PR.ud06.retos, ...logSes, ...extra(sinProf(de('m7')))], proyectos: ['p7a', 'p7b', 'p7c', 'p7d', 'p7e', 'p7f', 'p7g', 'p7h', 'p7i'].map(id => p[id]).filter(Boolean) },
  { id: 'ud07', linea: 'roja', corto: 'Ficheros', t: 'Ficheros y carga de archivos', ud: 'UD07', semana: 6, horas: 6, guia: 'apuntes 8',
    meta: 'Leer y escribir ficheros, CSV, la miniaplicación de registro de notas y sus gráficas con Chart.js.',
    teoria: [...teo('m8'), ...PR.ud07.teoria], quiz: quiz('m8'), trampas: tram('m8'),
    retos: [...PR.ud07.retos, ...logFich, ...extra(sinProf(de('m8')))], proyectos: ['p8a', 'p8b', 'p8c'].map(id => p[id]).filter(Boolean) },
  { id: 'pp', linea: 'ambar', corto: 'Prueba práctica', t: 'Prueba práctica del Bloque I', ud: 'Bloque I', semana: 6, horas: 4, guia: 'exámenes de práctica',
    meta: 'Los ocho ejercicios de los dos exámenes de práctica del profesor, con la lógica corregida automáticamente, y un simulacro con su reparto de puntos.',
    teoria: teo('m11'), quiz: quiz('m11'), trampas: tram('m11'),
    retos: [...PR.pp.retos, ...extra(de('m11'))], proyectos: [...PR.pp.proyectos, ...proy('m11')] },
  { id: 'ud05', linea: 'verde', corto: 'Funciones', t: 'Funciones y modularización', ud: 'UD05', semana: 7, horas: 6, guia: 'apuntes 9',
    meta: 'Parámetros por valor y referencia, por defecto, variables, con nombre, tipados, y bibliotecas con include, con los ejercicios de funciones de Aules.',
    teoria: [...teo('m5'), ...PR.ud05.teoria], quiz: quiz('m5'), trampas: tram('m5'),
    retos: [...PR.ud05.retos, ...extra(de('m5'))], proyectos: [] },
  { id: 'ud08', linea: 'verde', corto: 'POO', t: 'Programación orientada a objetos', ud: 'UD08', semana: 8, horas: 6, guia: 'apuntes 10',
    meta: 'Clases, encapsulación, readonly, herencia, ciclo de vida, abstractas, interfaces, traits y métodos mágicos, con los 9 ejercicios de POO I y II.',
    teoria: [...teo('m9'), ...PR.ud08.teoria], quiz: [...quiz('m9'), ...PR.ud08.quiz], trampas: tram('m9'),
    retos: [...PR.ud08.retos, ...extra(de('m9'))], proyectos: proy('m9').map(x => Object.assign(x, { extra: true })) },
  { id: 'ud09', linea: 'verde', corto: 'PDO', t: 'Conexión con bases de datos (PDO)', ud: 'UD09', semana: 9, horas: 10, guia: 'apuntes 11',
    meta: 'PDO, sentencias preparadas, CRUD e inyección SQL. Tu profesor aún no ha publicado ejercicios de este bloque: los retos son de práctica.',
    teoria: [...teo('m10'), ...PR.ud09.teoria], quiz: quiz('m10'), trampas: tram('m10'),
    retos: extra(de('m10')), proyectos: proy('m10') }
];

window.CURSO.modulos = E;
window.CURSO.viejos = viejos;
})();
