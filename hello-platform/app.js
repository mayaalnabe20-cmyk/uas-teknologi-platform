const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

// Middleware: catat setiap request ke stdout (agar terbaca docker logs)
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
  next();
});

app.get('/', (req, res) => {
  console.log('INFO: endpoint / diakses');
  res.json({ message: 'Hello Platform - Pertemuan 13', timestamp: new Date().toISOString() });
});

app.get('/health', (req, res) => {
  res.status(200).json({ status: 'healthy' });
});

// Simulasi crash: akses endpoint ini untuk menguji diagnosis
app.get('/crash', (req, res) => {
  console.error('FATAL: aplikasi crash (simulasi untuk praktik diagnosis)');
  process.exit(1);
});

app.listen(PORT, () => {
  console.log(`INFO: aplikasi berjalan di port ${PORT}`);
});