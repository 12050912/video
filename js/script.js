// Script para la navegación móvil y el formulario de contacto
const botonMenu = document.getElementById('boton-menu');
const navegacion = document.getElementById('navegacion');
const formulario = document.getElementById('form-contacto');
const estadoFormulario = document.getElementById('estado-formulario');

if (botonMenu && navegacion) {
  botonMenu.addEventListener('click', () => {
    navegacion.classList.toggle('abierto');
  });
}

if (formulario) {
  formulario.addEventListener('submit', (event) => {
    event.preventDefault();
    estadoFormulario.textContent = 'Gracias por tu mensaje. Pronto nos pondremos en contacto contigo.';
    estadoFormulario.style.color = 'var(--verde-oscuro)';
    formulario.reset();
  });
}
