const express = require('express');
const app = express();

app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} ${req.method} ${req.url}`);
  next();
});

app.get('/', (req, res) => res.send('<h1>Aman Sharma: CI/CD demo app</h1><p>Deployed with GitHub Actions and Docker.</p>'));
app.get('/health', (req, res) => res.json({ status: 'ok', version: process.env.APP_VERSION || 'dev' }));

module.exports = app;
