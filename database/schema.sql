-- =============================================================
-- MAMA CATERING - Database Schema (PostgreSQL-compatible for Supabase)
-- =============================================================
-- Catatan: Skema ini dirancang agar mudah dimigrasikan ke Supabase (PostgreSQL).
-- Untuk prototype lokal, kita menggunakan SQLite yang mendukung syntax serupa.

-- TABEL: users (Pelanggan)
CREATE TABLE IF NOT EXISTS users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  whatsapp TEXT UNIQUE NOT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- TABEL: menus (Menu Harian)
-- Setiap menu terikat ke hari dalam seminggu (0=Senin, 6=Minggu)
CREATE TABLE IF NOT EXISTS menus (
  id TEXT PRIMARY KEY,          -- e.g. 'sen1', 'sel2'
  day_index INTEGER NOT NULL,   -- 0=Senin, 1=Selasa, ..., 6=Minggu
  name TEXT NOT NULL,
  base_price INTEGER NOT NULL,  -- dalam Rupiah
  image TEXT DEFAULT '/images/menu_img_1.jpg',
  sort_order INTEGER DEFAULT 0,
  is_active INTEGER DEFAULT 1,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- TABEL: menu_default_items (Lauk bawaan dalam setiap menu)
CREATE TABLE IF NOT EXISTS menu_default_items (
  id TEXT PRIMARY KEY,          -- e.g. 'd1', 'd2'
  menu_id TEXT NOT NULL,
  name TEXT NOT NULL,
  price INTEGER NOT NULL DEFAULT 0,  -- harga pengurangan jika dihapus
  is_removable INTEGER DEFAULT 1,    -- 0=wajib, 1=bisa dihapus
  FOREIGN KEY (menu_id) REFERENCES menus(id) ON DELETE CASCADE
);

-- TABEL: menu_addons (Lauk tambahan opsional)
CREATE TABLE IF NOT EXISTS menu_addons (
  id TEXT PRIMARY KEY,
  menu_id TEXT NOT NULL,
  name TEXT NOT NULL,
  price INTEGER NOT NULL DEFAULT 0,
  FOREIGN KEY (menu_id) REFERENCES menus(id) ON DELETE CASCADE
);

-- TABEL: ricebox_options (Opsi untuk Custom Ricebox)
CREATE TABLE IF NOT EXISTS ricebox_options (
  id TEXT PRIMARY KEY,
  category TEXT NOT NULL,      -- 'carbo', 'protein', 'serat', 'buah'
  name TEXT NOT NULL,
  price INTEGER NOT NULL,
  is_active INTEGER DEFAULT 1
);

-- TABEL: orders (Pesanan)
CREATE TABLE IF NOT EXISTS orders (
  id TEXT PRIMARY KEY,           -- e.g. 'ORD-123456'
  user_name TEXT NOT NULL,
  user_whatsapp TEXT NOT NULL,
  user_address TEXT NOT NULL,
  notes TEXT DEFAULT '',
  payment_method TEXT DEFAULT 'transfer',
  shipping_fee INTEGER DEFAULT 0,
  total_price INTEGER NOT NULL,
  status TEXT DEFAULT 'Menunggu', -- Menunggu, Diproses, Dikirim, Selesai
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- TABEL: order_items (Item dalam setiap pesanan)
CREATE TABLE IF NOT EXISTS order_items (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  order_id TEXT NOT NULL,
  menu_name TEXT NOT NULL,
  pax INTEGER NOT NULL DEFAULT 1,
  price_per_pax INTEGER NOT NULL,
  total_price INTEGER NOT NULL,
  selected_date TEXT NOT NULL,       -- tanggal pengiriman (e.g. '17 Jun 2026')
  is_custom INTEGER DEFAULT 0,       -- 1 jika custom ricebox
  removed_items TEXT DEFAULT '[]',   -- JSON array of removed item names
  added_addons TEXT DEFAULT '[]',    -- JSON array of added addon names
  custom_selections TEXT DEFAULT '{}', -- JSON object of custom ricebox selections
  FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE
);

-- INDEXES untuk query performa
CREATE INDEX IF NOT EXISTS idx_menus_day ON menus(day_index);
CREATE INDEX IF NOT EXISTS idx_orders_status ON orders(status);
CREATE INDEX IF NOT EXISTS idx_order_items_date ON order_items(selected_date);
CREATE INDEX IF NOT EXISTS idx_ricebox_category ON ricebox_options(category);
