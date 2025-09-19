const express = require('express');
const mysql = require('mysql2');
const path = require('path');
const app = express();
const PORT = 3000;

// Conexión a la base de datos MySQL
const connection = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'laboratorio'
});

connection.connect(error => {
  if (error) {
    console.error('❌ Error al conectar a la base de datos:', error);
    return;
  }
  console.log('✅ Conectado a la base de datos MySQL');
});

// Servir archivos estáticos desde la carpeta "public"
app.use(express.static(path.join(__dirname, 'public')));

// Ruta para obtener los datos
app.get('/datos', (req, res) => {
  console.log('📥 Solicitud recibida en /datos');
  connection.query('SELECT * FROM T_laboratorio', (err, results) => {
    if (err) {
      console.error('❌ Error al obtener datos:', err);
      res.status(500).send('Error al consultar la base de datos');
    } else {
      console.log('📤 Enviando datos al frontend...');
      res.json(results);
    }
  });
});

// Iniciar el servidor
app.listen(PORT, () => {
  console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
});