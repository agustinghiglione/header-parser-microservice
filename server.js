// server.js - Request Header Parser Microservice for FreeCodeCamp
const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors({ optionsSuccessStatus: 200 })); // Para freeCodeCamp testing
app.use(express.static('public'));

// Ruta principal - Página de inicio
app.get('/', (req, res) => {
  res.sendFile(__dirname + '/public/index.html');
});

// API endpoint PRINCIPAL - /api/whoami
app.get('/api/whoami', (req, res) => {
  // Obtener la dirección IP del cliente
  // IMPORTANTE: En producción, la IP real puede estar en diferentes headers
  let ipaddress = req.ip;
  
  // Si estamos detrás de un proxy (como en deployment), la IP real puede estar en:
  // - req.headers['x-forwarded-for']
  // - req.headers['x-real-ip']
  // - req.connection.remoteAddress
  if (req.headers['x-forwarded-for']) {
    ipaddress = req.headers['x-forwarded-for'].split(',')[0];
  } else if (req.headers['x-real-ip']) {
    ipaddress = req.headers['x-real-ip'];
  }
  
  // Limpiar la dirección IP (remover prefijo ::ffff: si existe)
  ipaddress = ipaddress.replace('::ffff:', '');
  
  // Obtener el idioma preferido (Accept-Language header)
  // Ejemplo: "es-ES,es;q=0.9,en;q=0.8"
  const language = req.headers['accept-language'] || 'unknown';
  
  // Obtener información del software (User-Agent header)
  // Ejemplo: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36"
  const software = req.headers['user-agent'] || 'unknown';
  
  // Devolver el JSON con la estructura EXACTA que piden los tests
  res.json({
    ipaddress: ipaddress,
    language: language.split(',')[0], // Solo el primer idioma preferido
    software: software
  });
});

// Ruta de ejemplo para testing
app.get('/api/test-headers', (req, res) => {
  res.json({
    allHeaders: req.headers,
    ip: req.ip,
    xForwardedFor: req.headers['x-forwarded-for'],
    xRealIp: req.headers['x-real-ip'],
    acceptLanguage: req.headers['accept-language'],
    userAgent: req.headers['user-agent']
  });
});

// Iniciar servidor
const listener = app.listen(PORT, () => {
  console.log(`Header Parser Microservice running on port ${listener.address().port}`);
  console.log(`Test the API at: http://localhost:${listener.address().port}/api/whoami`);
  console.log(`Visit the homepage at: http://localhost:${listener.address().port}/`);
  console.log(`Debug headers at: http://localhost:${listener.address().port}/api/test-headers`);
});

module.exports = app;