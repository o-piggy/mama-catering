const express = require('express');
const router = express.Router();
const db = require('../database.cjs');

// GET /api/orders - Ambil semua pesanan
router.get('/', (req, res) => {
  const orders = db.prepare('SELECT * FROM orders ORDER BY created_at DESC').all();
  
  const result = orders.map(order => {
    const items = db.prepare('SELECT * FROM order_items WHERE order_id = ?').all(order.id);
    return {
      ...order,
      totalPrice: order.total_price,
      shippingFee: order.shipping_fee,
      customerInfo: {
        name: order.user_name,
        whatsapp: order.user_whatsapp,
        address: order.user_address,
        notes: order.notes,
        payment: order.payment_method
      },
      items: items.map(item => ({
        ...item,
        pax: item.pax,
        name: item.menu_name,
        pricePerPax: item.price_per_pax,
        totalPrice: item.total_price,
        selectedDate: item.selected_date,
        isCustom: !!item.is_custom,
        removedItems: JSON.parse(item.removed_items),
        addedAddons: JSON.parse(item.added_addons),
        customSelections: JSON.parse(item.custom_selections)
      }))
    };
  });

  res.json(result);
});

// POST /api/orders - Buat pesanan baru
router.post('/', (req, res) => {
  const { id, items, totalPrice, shippingFee, customerInfo, status } = req.body;

  const insertOrder = db.prepare(`
    INSERT INTO orders (id, user_name, user_whatsapp, user_address, notes, payment_method, shipping_fee, total_price, status)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  const insertItem = db.prepare(`
    INSERT INTO order_items (order_id, menu_name, pax, price_per_pax, total_price, selected_date, is_custom, removed_items, added_addons, custom_selections)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  const transaction = db.transaction(() => {
    insertOrder.run(
      id,
      customerInfo.name,
      customerInfo.whatsapp,
      customerInfo.address,
      customerInfo.notes || '',
      customerInfo.payment || 'transfer',
      shippingFee || 0,
      totalPrice,
      status || 'Menunggu'
    );

    items.forEach(item => {
      insertItem.run(
        id,
        item.name,
        item.pax,
        item.pricePerPax,
        item.totalPrice,
        item.selectedDate || 'Tanpa Tanggal',
        item.isCustom ? 1 : 0,
        JSON.stringify(item.removedItems || []),
        JSON.stringify(item.addedAddons || []),
        JSON.stringify(item.customSelections || {})
      );
    });
  });

  try {
    transaction();
    res.status(201).json({ id, message: 'Pesanan berhasil dibuat' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PUT /api/orders/:id/status - Update status pesanan
router.put('/:id/status', (req, res) => {
  const { status } = req.body;
  const stmt = db.prepare('UPDATE orders SET status = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?');
  const result = stmt.run(status, req.params.id);

  if (result.changes === 0) {
    return res.status(404).json({ error: 'Pesanan tidak ditemukan' });
  }
  res.json({ message: 'Status pesanan diperbarui' });
});

module.exports = router;
