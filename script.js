const formulario = document.getElementById('reserva-form');
const resultado = document.getElementById('resultado');

formulario.addEventListener('submit', function (evento) {
  evento.preventDefault();
  const nombre = document.getElementById('nombre').value.trim();
  const curso = document.getElementById('curso').value;

  if (!nombre || !curso) {
    resultado.hidden = false;
    resultado.textContent = 'Completa tu nombre y selecciona un curso.';
    return;
  }

  resultado.hidden = false;
  // textContent evita interpretar el nombre ingresado como HTML.
  resultado.textContent = `¡Listo, ${nombre}! Tu reserva de demostración para ${curso} fue confirmada.`;
});
