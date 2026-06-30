const express = require('express');
const router = express.Router();
const db = require('../database.cjs');

// GET /api/menus - Ambil semua menu, dikelompokkan per hari
router.get('/', (req, res) => {
  const menus = db.prepare(`
    SELECT m.*, 
      json_group_array(DISTINCT json_object(
        'id', di.id, 'name', di.name, 'price', di.price, 'removable', di.is_removable
      )) as defaultItems,
      json_group_array(DISTINCT json_object(
        'id', ma.id, 'name', ma.name, 'price', ma.price
      )) as addons
    FROM menus m
    LEFT JOIN menu_default_items di ON di.menu_id = m.id
    LEFT JOIN menu_addons ma ON ma.id IS NOT NULL AND ma.menu_id = m.id
    WHERE m.is_active = 1
    GROUP BY m.id
    ORDER BY m.day_index, m.sort_order
  `).all();

  // Group by day
  const grouped = Array.from({ length: 7 }, () => []);
  menus.forEach(menu => {
    // Parse JSON strings and deduplicate
    let items = JSON.parse(menu.defaultItems);
    let addons = JSON.parse(menu.addons);
    
    // Deduplicate by id
    const seenItems = new Set();
    items = items.filter(i => {
      if (i.id === null || seenItems.has(i.id)) return false;
      seenItems.add(i.id);
      return true;
    });
    
    const seenAddons = new Set();
    addons = addons.filter(a => {
      if (a.id === null || seenAddons.has(a.id)) return false;
      seenAddons.add(a.id);
      return true;
    });

    grouped[menu.day_index].push({
      id: menu.id,
      name: menu.name,
      basePrice: menu.base_price,
      image: menu.image,
      defaultItems: items.map(i => ({ ...i, removable: !!i.removable })),
      addons
    });
  });

  res.json(grouped);
});

// POST /api/menus - Tambah menu baru
router.post('/', (req, res) => {
  const { dayIndex, name, basePrice, image, defaultItems, addons } = req.body;
  const id = name.toLowerCase().replace(/\s+/g, '_') + '_' + Date.now();

  const insertMenu = db.prepare('INSERT INTO menus (id, day_index, name, base_price, image) VALUES (?, ?, ?, ?, ?)');
  const insertItem = db.prepare('INSERT INTO menu_default_items (id, menu_id, name, price, is_removable) VALUES (?, ?, ?, ?, ?)');
  const insertAddon = db.prepare('INSERT INTO menu_addons (id, menu_id, name, price) VALUES (?, ?, ?, ?)');

  const transaction = db.transaction(() => {
    insertMenu.run(id, dayIndex, name, basePrice, image || '/images/menu_img_1.jpg');
    if (defaultItems) {
      defaultItems.forEach((item, idx) => {
        insertItem.run(`${id}_d${idx}`, id, item.name, item.price || 0, item.removable ? 1 : 0);
      });
    }
    if (addons) {
      addons.forEach((addon, idx) => {
        insertAddon.run(`${id}_a${idx}`, id, addon.name, addon.price || 0);
      });
    }
  });

  try {
    transaction();
    res.status(201).json({ id, message: 'Menu berhasil ditambahkan' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PUT /api/menus/:id - Update menu
router.put('/:id', (req, res) => {
  const { name, basePrice, image } = req.body;
  
  const stmt = db.prepare('UPDATE menus SET name = ?, base_price = ?, image = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?');
  const result = stmt.run(name, basePrice, image, req.params.id);

  if (result.changes === 0) {
    return res.status(404).json({ error: 'Menu tidak ditemukan' });
  }
  res.json({ message: 'Menu berhasil diperbarui' });
});

// DELETE /api/menus/:id - Hapus menu (soft delete)
router.delete('/:id', (req, res) => {
  const stmt = db.prepare('UPDATE menus SET is_active = 0 WHERE id = ?');
  const result = stmt.run(req.params.id);

  if (result.changes === 0) {
    return res.status(404).json({ error: 'Menu tidak ditemukan' });
  }
  res.json({ message: 'Menu berhasil dihapus' });
});

module.exports = router;
