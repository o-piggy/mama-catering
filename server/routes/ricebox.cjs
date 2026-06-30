const express = require('express');
const router = express.Router();
const db = require('../database.cjs');

// GET /api/ricebox - Ambil semua opsi ricebox
router.get('/', (req, res) => {
  const options = db.prepare('SELECT * FROM ricebox_options WHERE is_active = 1 ORDER BY category, name').all();
  
  // Group by category
  const grouped = { carbo: [], protein: [], serat: [], buah: [] };
  options.forEach(opt => {
    if (grouped[opt.category]) {
      grouped[opt.category].push({ id: opt.id, name: opt.name, price: opt.price });
    }
  });

  res.json(grouped);
});

// POST /api/ricebox - Tambah opsi ricebox baru
router.post('/', (req, res) => {
  const { category, name, price } = req.body;
  const id = category.charAt(0) + '_' + Date.now();

  try {
    db.prepare('INSERT INTO ricebox_options (id, category, name, price) VALUES (?, ?, ?, ?)').run(id, category, name, price);
    res.status(201).json({ id, message: 'Opsi ricebox ditambahkan' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PUT /api/ricebox/:id - Update opsi ricebox
router.put('/:id', (req, res) => {
  const { name, price } = req.body;
  const result = db.prepare('UPDATE ricebox_options SET name = ?, price = ? WHERE id = ?').run(name, price, req.params.id);

  if (result.changes === 0) {
    return res.status(404).json({ error: 'Opsi tidak ditemukan' });
  }
  res.json({ message: 'Opsi berhasil diperbarui' });
});

// DELETE /api/ricebox/:id - Hapus opsi ricebox
router.delete('/:id', (req, res) => {
  const result = db.prepare('UPDATE ricebox_options SET is_active = 0 WHERE id = ?').run(req.params.id);

  if (result.changes === 0) {
    return res.status(404).json({ error: 'Opsi tidak ditemukan' });
  }
  res.json({ message: 'Opsi berhasil dihapus' });
});

module.exports = router;
