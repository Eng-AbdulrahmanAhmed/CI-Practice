const express = require('express');
const app = express();

app.get('/', (_req, res) => {
  console.log('Hello World!');
  res.send('Works on my machine.');
});

module.exports = app;
