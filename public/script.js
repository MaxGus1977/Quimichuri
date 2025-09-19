document.addEventListener('DOMContentLoaded', () => {
  fetch('/datos')
    .then(res => res.json())
    .then(data => {
      console.log('Datos recibidos:', data);  // Ver en consola

      const contenedor = document.getElementById('contenedor');
      contenedor.innerHTML = '';

      data.forEach(item => {
        const tarjeta = document.createElement('div');
        tarjeta.className = 'tarjeta';
        tarjeta.innerHTML = `
          <h3>${item.Reactivo}</h3>
          <p><strong>Usos:</strong> ${item.Usos}</p>
          <p><strong>Propiedades:</strong> ${item.Propiedades}</p>
          <p><strong>Precauciones:</strong> ${item.Precauciones}</p>
          <p><strong>Ubicación:</strong> ${item.Ubicacion}</p>
          <p><strong>Cantidad:</strong> ${item.Cantidad}</p>
          <p><strong>Estado:</strong> ${item.Estado}</p>
        `;
        contenedor.appendChild(tarjeta);
      });
    })
    .catch(err => {
      console.error('Error al obtener los datos:', err);
    });
});