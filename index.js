// Importar el framework Express
const express = require('express');
const app = express();
const PORT = 3000;

// Middleware para que Express pueda entender y procesar JSON
// Esto es crucial porque la mayoría de los webhooks envían datos en formato JSON.
app.use(express.json());

// Definimos la ruta (endpoint) del webhook.
// Usualmente se usa el método POST, ya que estamos recibiendo datos para crear o procesar algo.
app.post('/webhook-pedidos', (req, res) => {
  console.log('¡Webhook recibido!');

  // El 'payload' o los datos enviados por el servicio externo están en 'req.body'.
  const datosDelPedido = req.body;
  
  console.log('Datos del evento:', datosDelPedido);

  // --- Aquí va tu lógica para manejar el evento ---
  // Por ejemplo, podrías guardar el pedido en tu base de datos,
  // enviar un correo de confirmación, actualizar el inventario, etc.
  
  if (datosDelPedido.evento === 'pedido_creado') {
    const { id, producto, total } = datosDelPedido.datos;
    console.log(`Procesando nuevo pedido #${id} para el producto "${producto}" por un total de $${total}.`);
    // Lógica para procesar el pedido...
  }
  
  // Es una buena práctica responder con un código 200 OK para que
  // el emisor sepa que recibiste la notificación correctamente.
  res.status(200).send('Webhook recibido exitosamente.');
});

// Ponemos el servidor a escuchar en el puerto especificado.
app.listen(PORT, () => {
  console.log(`Servidor escuchando en http://localhost:${PORT}`);
  console.log('Esperando notificaciones en /webhook-pedidos');
});