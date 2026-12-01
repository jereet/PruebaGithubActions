const express = require('express');
const app = express();

app.get('/', (req, res) => res.send('Hola desde mi microservicio'));

app.get('/health', (req, res) => {
  res.json({ status: 'ok', commit: process.env.RENDER_GIT_COMMIT || 'local' });
});

module.exports = app;