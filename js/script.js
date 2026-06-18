// MODO OSCURO
// Guardo la preferencia en localStorage para que se mantenga al recargar

const btnModoOscuro = document.getElementById('btnModoOscuro');

// Reviso si el usuario ya había activado el modo oscuro antes
const modoGuardado = localStorage.getItem('modoOscuro');

if (modoGuardado === 'activado') {
  document.body.classList.add('modo-oscuro');
  btnModoOscuro.textContent = '☀️ Modo claro';
}

btnModoOscuro.addEventListener('click', function () {

  document.body.classList.toggle('modo-oscuro');

  if (document.body.classList.contains('modo-oscuro')) {
    localStorage.setItem('modoOscuro', 'activado');
    btnModoOscuro.textContent = '☀️ Modo claro';
  } else {
    localStorage.setItem('modoOscuro', 'desactivado');
    btnModoOscuro.textContent = '🌙 Modo oscuro';
  }
});


// MENÚ HAMBURGUESA
// Muestra u oculta el menú en celular

const btnMenu = document.getElementById('btnMenu');
const navLista = document.querySelector('.nav-lista');

btnMenu.addEventListener('click', function () {
  navLista.classList.toggle('abierto');

  // Actualizo aria-expanded para accesibilidad
  const estaAbierto = navLista.classList.contains('abierto');
  btnMenu.setAttribute('aria-expanded', estaAbierto);
});

// Cierro el menú si el usuario hace clic en un link
navLista.querySelectorAll('.nav-link').forEach(function (link) {
  link.addEventListener('click', function () {
    navLista.classList.remove('abierto');
    btnMenu.setAttribute('aria-expanded', false);
  });
});


// FORMULARIO DE CONTACTO
// El nombre se guarda en localStorage para no perderlo

const campoNombre = document.getElementById('nombre');
const formContacto = document.getElementById('formContacto');
const mensajeEnviado = document.getElementById('mensajeEnviado');

// Si hay un nombre guardado lo pongo en el campo
const nombreGuardado = localStorage.getItem('nombreContacto');
if (nombreGuardado) {
  campoNombre.value = nombreGuardado;
}

// Guardo el nombre cada vez que el usuario escribe
campoNombre.addEventListener('input', function () {
  localStorage.setItem('nombreContacto', campoNombre.value);
});

formContacto.addEventListener('submit', function (evento) {
  evento.preventDefault(); // Evito que la página se recargue

  mensajeEnviado.removeAttribute('hidden'); // Muestro el mensaje de confirmación

  formContacto.reset();
  localStorage.removeItem('nombreContacto');

  // Después de 4 segundos escondo el mensaje
  setTimeout(function () {
    mensajeEnviado.setAttribute('hidden', '');
  }, 4000);
});
