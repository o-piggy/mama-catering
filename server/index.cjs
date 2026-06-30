const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors({ origin: ['http://localhost:5173', 'http://localhost:5174', 'http://localhost:4173'] }));
app.use(express.json());

// Request logger
app.use((req, res, next) => {
  console.log(`[${new Date().toLocaleTimeString('id-ID')}] ${req.method} ${req.url}`);
  next();
});

// Routes
app.use('/api/menus', require('./routes/menus.cjs'));
app.use('/api/orders', require('./routes/orders.cjs'));
app.use('/api/ricebox', require('./routes/ricebox.cjs'));

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Start server
app.listen(PORT, () => {
  console.log('');
  console.log('🍱 ================================');
  console.log('   MAMA CATERING API SERVER');
  console.log('🍱 ================================');
  console.log(`   Port    : ${PORT}`);
  console.log(`   Status  : Running`);
  console.log(`   Health  : http://localhost:${PORT}/api/health`);
  console.log(`   Menus   : http://localhost:${PORT}/api/menus`);
  console.log(`   Orders  : http://localhost:${PORT}/api/orders`);
  console.log(`   Ricebox : http://localhost:${PORT}/api/ricebox`);
  console.log('🍱 ================================');
  console.log('');
});
