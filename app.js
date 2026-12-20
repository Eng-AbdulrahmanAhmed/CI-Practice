const express = require('express');
const app = express();

app.get('/', (req, res) => {
  let slj;
  res.send('Works on my machine.');
});

module.exports = app;
