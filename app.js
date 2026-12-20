const express = require('express');
const app = express();

app.get('/', (_req, res) => {
  res.send('Works on my machine.');
});

module.exports = app;
