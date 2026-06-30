const Database = require('better-sqlite3');
const path = require('path');
const fs = require('fs');

const DB_PATH = path.join(__dirname, '..', 'database', 'mama_catering.db');

// Ensure database directory exists
const dbDir = path.dirname(DB_PATH);
if (!fs.existsSync(dbDir)) {
  fs.mkdirSync(dbDir, { recursive: true });
}

const db = new Database(DB_PATH);

// Enable WAL mode for better concurrent read performance
db.pragma('journal_mode = WAL');
db.pragma('foreign_keys = ON');

// Initialize schema
const schemaPath = path.join(__dirname, '..', 'database', 'schema.sql');
const schema = fs.readFileSync(schemaPath, 'utf-8');
db.exec(schema);

// Seed data if tables are empty
function seedIfEmpty() {
  const menuCount = db.prepare('SELECT COUNT(*) as count FROM menus').get().count;
  if (menuCount > 0) return; // Already seeded

  console.log('🌱 Seeding database with initial data...');

  const DAYS = ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu', 'Minggu'];

  const menusData = [
    // Senin (0)
    { id: 'sen1', day: 0, name: 'Nasi Campur Bali', price: 45000, image: '/images/menu_img_1.jpg',
      items: [
        { id: 'sen1_d1', name: 'Nasi Putih', removable: 0, price: 0 },
        { id: 'sen1_d2', name: 'Ayam Betutu', removable: 1, price: 15000 },
        { id: 'sen1_d3', name: 'Sate Lilit', removable: 1, price: 10000 },
        { id: 'sen1_d4', name: 'Sayur Urap', removable: 1, price: 5000 }
      ],
      addons: [
        { id: 'sen1_a1', name: 'Telur Pindang', price: 6000 },
        { id: 'sen1_a2', name: 'Sambal Matah', price: 3000 }
      ]
    },
    { id: 'sen2', day: 0, name: 'Nasi Kuning Nusantara', price: 35000, image: '/images/menu_img_2.jpg',
      items: [
        { id: 'sen2_d1', name: 'Nasi Kuning', removable: 0, price: 0 },
        { id: 'sen2_d2', name: 'Ayam Goreng', removable: 1, price: 12000 },
        { id: 'sen2_d3', name: 'Perkedel', removable: 1, price: 5000 },
        { id: 'sen2_d4', name: 'Orek Tempe', removable: 1, price: 4000 }
      ],
      addons: [
        { id: 'sen2_a1', name: 'Telur Balado', price: 6000 },
        { id: 'sen2_a2', name: 'Sambal Terasi', price: 3000 }
      ]
    },
    { id: 'sen3', day: 0, name: 'Nasi Liwet Solo', price: 40000, image: '/images/menu_img_3.jpg',
      items: [
        { id: 'sen3_d1', name: 'Nasi Liwet', removable: 0, price: 0 },
        { id: 'sen3_d2', name: 'Ayam Suwir Opor', removable: 1, price: 12000 },
        { id: 'sen3_d3', name: 'Sayur Labu', removable: 1, price: 5000 },
        { id: 'sen3_d4', name: 'Telur Pindang', removable: 1, price: 5000 }
      ],
      addons: [
        { id: 'sen3_a1', name: 'Kerupuk Udang', price: 5000 },
        { id: 'sen3_a2', name: 'Ati Ampela', price: 8000 }
      ]
    },
    // Selasa (1)
    { id: 'sel1', day: 1, name: 'Nasi Padang Rendang', price: 50000, image: '/images/menu_img_4.jpg',
      items: [
        { id: 'sel1_d1', name: 'Nasi Putih', removable: 0, price: 0 },
        { id: 'sel1_d2', name: 'Rendang Sapi', removable: 1, price: 20000 },
        { id: 'sel1_d3', name: 'Sayur Nangka', removable: 1, price: 5000 },
        { id: 'sel1_d4', name: 'Daun Singkong', removable: 1, price: 4000 }
      ],
      addons: [
        { id: 'sel1_a1', name: 'Ayam Pop', price: 15000 },
        { id: 'sel1_a2', name: 'Sambal Ijo Extra', price: 3000 }
      ]
    },
    { id: 'sel2', day: 1, name: 'Nasi Uduk Betawi', price: 35000, image: '/images/menu_img_5.jpg',
      items: [
        { id: 'sel2_d1', name: 'Nasi Uduk', removable: 0, price: 0 },
        { id: 'sel2_d2', name: 'Ayam Goreng', removable: 1, price: 12000 },
        { id: 'sel2_d3', name: 'Bihun Goreng', removable: 1, price: 4000 },
        { id: 'sel2_d4', name: 'Telur Dadar Iris', removable: 1, price: 4000 }
      ],
      addons: [
        { id: 'sel2_a1', name: 'Semur Jengkol', price: 8000 },
        { id: 'sel2_a2', name: 'Kerupuk Emping', price: 4000 }
      ]
    },
    { id: 'sel3', day: 1, name: 'Nasi Bogana Tegal', price: 38000, image: '/images/menu_img_6.jpg',
      items: [
        { id: 'sel3_d1', name: 'Nasi Putih', removable: 0, price: 0 },
        { id: 'sel3_d2', name: 'Ayam Kari Suwir', removable: 1, price: 12000 },
        { id: 'sel3_d3', name: 'Orek Tempe', removable: 1, price: 4000 },
        { id: 'sel3_d4', name: 'Tumis Kacang Panjang', removable: 1, price: 4000 }
      ],
      addons: [
        { id: 'sel3_a1', name: 'Telur Pindang Separuh', price: 4000 },
        { id: 'sel3_a2', name: 'Kerupuk', price: 3000 }
      ]
    },
    // Rabu (2)
    { id: 'rab1', day: 2, name: 'Nasi Gudeg Jogja', price: 45000, image: '/images/menu_img_7.jpg',
      items: [
        { id: 'rab1_d1', name: 'Nasi Putih', removable: 0, price: 0 },
        { id: 'rab1_d2', name: 'Gudeg Nangka', removable: 1, price: 8000 },
        { id: 'rab1_d3', name: 'Krecek Pedas', removable: 1, price: 8000 },
        { id: 'rab1_d4', name: 'Ayam Kampung Opor', removable: 1, price: 15000 }
      ],
      addons: [
        { id: 'rab1_a1', name: 'Telur Pindang', price: 6000 },
        { id: 'rab1_a2', name: 'Tahu/Tempe Bacem', price: 5000 }
      ]
    },
    { id: 'rab2', day: 2, name: 'Nasi Pecel Madiun', price: 30000, image: '/images/menu_img_3.jpg',
      items: [
        { id: 'rab2_d1', name: 'Nasi Putih', removable: 0, price: 0 },
        { id: 'rab2_d2', name: 'Sayuran Pecel', removable: 1, price: 8000 },
        { id: 'rab2_d3', name: 'Peyek Kacang', removable: 1, price: 4000 },
        { id: 'rab2_d4', name: 'Empal Daging', removable: 1, price: 12000 }
      ],
      addons: [
        { id: 'rab2_a1', name: 'Telur Ceplok', price: 5000 },
        { id: 'rab2_a2', name: 'Tahu Goreng', price: 3000 }
      ]
    },
    { id: 'rab3', day: 2, name: 'Nasi Megono Pekalongan', price: 32000, image: '/images/menu_img_1.jpg',
      items: [
        { id: 'rab3_d1', name: 'Nasi Putih', removable: 0, price: 0 },
        { id: 'rab3_d2', name: 'Cacahan Nangka Muda', removable: 1, price: 8000 },
        { id: 'rab3_d3', name: 'Cumi Hitam', removable: 1, price: 12000 },
        { id: 'rab3_d4', name: 'Mendoan', removable: 1, price: 4000 }
      ],
      addons: [
        { id: 'rab3_a1', name: 'Telur Asin', price: 6000 },
        { id: 'rab3_a2', name: 'Sambal Terasi', price: 3000 }
      ]
    },
    // Kamis (3)
    { id: 'kam1', day: 3, name: 'Nasi Ayam Bakar Taliwang', price: 48000, image: '/images/menu_img_6.jpg',
      items: [
        { id: 'kam1_d1', name: 'Nasi Putih', removable: 0, price: 0 },
        { id: 'kam1_d2', name: 'Ayam Taliwang', removable: 1, price: 18000 },
        { id: 'kam1_d3', name: 'Plecing Kangkung', removable: 1, price: 6000 },
        { id: 'kam1_d4', name: 'Beberuk Terong', removable: 1, price: 5000 }
      ],
      addons: [
        { id: 'kam1_a1', name: 'Tahu Bakar', price: 4000 },
        { id: 'kam1_a2', name: 'Sambal Extra', price: 3000 }
      ]
    },
    { id: 'kam2', day: 3, name: 'Nasi Timbel Komplit', price: 42000, image: '/images/menu_img_5.jpg',
      items: [
        { id: 'kam2_d1', name: 'Nasi Timbel', removable: 0, price: 0 },
        { id: 'kam2_d2', name: 'Ayam Goreng Lengkuas', removable: 1, price: 12000 },
        { id: 'kam2_d3', name: 'Sayur Asem', removable: 1, price: 6000 },
        { id: 'kam2_d4', name: 'Jambal Roti', removable: 1, price: 6000 }
      ],
      addons: [
        { id: 'kam2_a1', name: 'Tahu Tempe', price: 5000 },
        { id: 'kam2_a2', name: 'Lalab & Sambal', price: 3000 }
      ]
    },
    { id: 'kam3', day: 3, name: 'Nasi Langgi', price: 38000, image: '/images/menu_img_2.jpg',
      items: [
        { id: 'kam3_d1', name: 'Nasi Putih', removable: 0, price: 0 },
        { id: 'kam3_d2', name: 'Empal Daging', removable: 1, price: 15000 },
        { id: 'kam3_d3', name: 'Serundeng', removable: 1, price: 4000 },
        { id: 'kam3_d4', name: 'Sambal Goreng Kentang', removable: 1, price: 5000 }
      ],
      addons: [
        { id: 'kam3_a1', name: 'Telur Dadar', price: 5000 },
        { id: 'kam3_a2', name: 'Kerupuk Udang', price: 4000 }
      ]
    },
    // Jumat (4)
    { id: 'jum1', day: 4, name: 'Nasi Jamblang Cirebon', price: 35000, image: '/images/menu_img_4.jpg',
      items: [
        { id: 'jum1_d1', name: 'Nasi Daun Jati', removable: 0, price: 0 },
        { id: 'jum1_d2', name: 'Cumi Soka', removable: 1, price: 12000 },
        { id: 'jum1_d3', name: 'Paru Goreng', removable: 1, price: 10000 },
        { id: 'jum1_d4', name: 'Sambal Goreng', removable: 1, price: 4000 }
      ],
      addons: [
        { id: 'jum1_a1', name: 'Sate Kentang', price: 4000 },
        { id: 'jum1_a2', name: 'Perkedel', price: 5000 }
      ]
    },
    { id: 'jum2', day: 4, name: 'Nasi Krau Gresik', price: 38000, image: '/images/menu_img_3.jpg',
      items: [
        { id: 'jum2_d1', name: 'Nasi Putih', removable: 0, price: 0 },
        { id: 'jum2_d2', name: 'Daging Suwir', removable: 1, price: 15000 },
        { id: 'jum2_d3', name: 'Serundeng Merah', removable: 1, price: 4000 },
        { id: 'jum2_d4', name: 'Serundeng Kuning', removable: 1, price: 4000 }
      ],
      addons: [
        { id: 'jum2_a1', name: 'Babat Goreng', price: 10000 },
        { id: 'jum2_a2', name: 'Sambal Petis', price: 3000 }
      ]
    },
    { id: 'jum3', day: 4, name: 'Nasi Bakar Tuna Pedas', price: 30000, image: '/images/menu_img_1.jpg',
      items: [
        { id: 'jum3_d1', name: 'Nasi Bakar', removable: 0, price: 0 },
        { id: 'jum3_d2', name: 'Tuna Suwir Pedas', removable: 1, price: 12000 },
        { id: 'jum3_d3', name: 'Daun Singkong', removable: 1, price: 4000 },
        { id: 'jum3_d4', name: 'Tahu Goreng', removable: 1, price: 3000 }
      ],
      addons: [
        { id: 'jum3_a1', name: 'Telur Ceplok', price: 5000 },
        { id: 'jum3_a2', name: 'Kerupuk', price: 3000 }
      ]
    },
    // Sabtu (5)
    { id: 'sab1', day: 5, name: 'Lontong Sayur Padang', price: 35000, image: '/images/menu_img_5.jpg',
      items: [
        { id: 'sab1_d1', name: 'Lontong', removable: 0, price: 0 },
        { id: 'sab1_d2', name: 'Sayur Pakis Nangka', removable: 1, price: 8000 },
        { id: 'sab1_d3', name: 'Telur Balado', removable: 1, price: 6000 },
        { id: 'sab1_d4', name: 'Kerupuk Merah', removable: 1, price: 3000 }
      ],
      addons: [
        { id: 'sab1_a1', name: 'Rendang', price: 18000 },
        { id: 'sab1_a2', name: 'Ayam Gulai', price: 15000 }
      ]
    },
    { id: 'sab2', day: 5, name: 'Nasi Bebek Madura', price: 45000, image: '/images/menu_img_6.jpg',
      items: [
        { id: 'sab2_d1', name: 'Nasi Putih', removable: 0, price: 0 },
        { id: 'sab2_d2', name: 'Bebek Goreng', removable: 1, price: 20000 },
        { id: 'sab2_d3', name: 'Bumbu Hitam', removable: 1, price: 5000 },
        { id: 'sab2_d4', name: 'Lalapan', removable: 1, price: 3000 }
      ],
      addons: [
        { id: 'sab2_a1', name: 'Tahu Tempe Goreng', price: 5000 },
        { id: 'sab2_a2', name: 'Pete Goreng', price: 6000 }
      ]
    },
    { id: 'sab3', day: 5, name: 'Nasi Ayam Geprek', price: 25000, image: '/images/menu_img_2.jpg',
      items: [
        { id: 'sab3_d1', name: 'Nasi Putih', removable: 0, price: 0 },
        { id: 'sab3_d2', name: 'Ayam Crispy Geprek', removable: 1, price: 12000 },
        { id: 'sab3_d3', name: 'Kol Goreng', removable: 1, price: 3000 },
        { id: 'sab3_d4', name: 'Timun', removable: 1, price: 2000 }
      ],
      addons: [
        { id: 'sab3_a1', name: 'Keju Mozzarella', price: 6000 },
        { id: 'sab3_a2', name: 'Telor Ceplok', price: 5000 }
      ]
    },
    // Minggu (6)
    { id: 'min1', day: 6, name: 'Nasi Goreng Kampung', price: 30000, image: '/images/menu_img_3.jpg',
      items: [
        { id: 'min1_d1', name: 'Nasi Goreng', removable: 0, price: 0 },
        { id: 'min1_d2', name: 'Ayam Suwir', removable: 1, price: 6000 },
        { id: 'min1_d3', name: 'Telur Dadar Iris', removable: 1, price: 4000 },
        { id: 'min1_d4', name: 'Acar & Kerupuk', removable: 1, price: 4000 }
      ],
      addons: [
        { id: 'min1_a1', name: 'Sate Ayam (2 Tusuk)', price: 8000 },
        { id: 'min1_a2', name: 'Telur Ceplok', price: 5000 }
      ]
    },
    { id: 'min2', day: 6, name: 'Mie Goreng Jawa Spesial', price: 32000, image: '/images/menu_img_4.jpg',
      items: [
        { id: 'min2_d1', name: 'Mie Goreng Jawa', removable: 0, price: 0 },
        { id: 'min2_d2', name: 'Udang & Bakso', removable: 1, price: 8000 },
        { id: 'min2_d3', name: 'Sayur Sawi & Kol', removable: 1, price: 4000 },
        { id: 'min2_d4', name: 'Taburan Bawang Goreng', removable: 1, price: 2000 }
      ],
      addons: [
        { id: 'min2_a1', name: 'Pangsit Goreng', price: 5000 },
        { id: 'min2_a2', name: 'Ayam Goreng Sayap', price: 7000 }
      ]
    },
    { id: 'min3', day: 6, name: 'Soto Ayam Lamongan (+Nasi)', price: 35000, image: '/images/menu_img_1.jpg',
      items: [
        { id: 'min3_d1', name: 'Nasi Putih', removable: 0, price: 0 },
        { id: 'min3_d2', name: 'Soto Ayam', removable: 1, price: 15000 },
        { id: 'min3_d3', name: 'Koya', removable: 1, price: 3000 },
        { id: 'min3_d4', name: 'Telur Rebus Separo', removable: 1, price: 3000 }
      ],
      addons: [
        { id: 'min3_a1', name: 'Sate Kulit', price: 4000 },
        { id: 'min3_a2', name: 'Sate Telur Puyuh', price: 5000 }
      ]
    }
  ];

  // Insert menus, items, addons
  const insertMenu = db.prepare('INSERT INTO menus (id, day_index, name, base_price, image, sort_order) VALUES (?, ?, ?, ?, ?, ?)');
  const insertItem = db.prepare('INSERT INTO menu_default_items (id, menu_id, name, price, is_removable) VALUES (?, ?, ?, ?, ?)');
  const insertAddon = db.prepare('INSERT INTO menu_addons (id, menu_id, name, price) VALUES (?, ?, ?, ?)');

  const seedMenus = db.transaction(() => {
    menusData.forEach((menu, idx) => {
      insertMenu.run(menu.id, menu.day, menu.name, menu.price, menu.image, idx);
      menu.items.forEach(item => {
        insertItem.run(item.id, menu.id, item.name, item.price, item.removable);
      });
      menu.addons.forEach(addon => {
        insertAddon.run(addon.id, menu.id, addon.name, addon.price);
      });
    });
  });
  seedMenus();

  // Seed ricebox options
  const riceboxOptions = [
    { id: 'c1', cat: 'carbo', name: 'Nasi Putih', price: 5000 },
    { id: 'c2', cat: 'carbo', name: 'Nasi Merah', price: 7000 },
    { id: 'c3', cat: 'carbo', name: 'Nasi Kuning', price: 8000 },
    { id: 'c4', cat: 'carbo', name: 'Nasi Liwet', price: 8000 },
    { id: 'c5', cat: 'carbo', name: 'Nasi Uduk', price: 7500 },
    { id: 'c6', cat: 'carbo', name: 'Nasi Daun Jeruk', price: 8500 },
    { id: 'c7', cat: 'carbo', name: 'Mie Goreng Spesial', price: 10000 },
    { id: 'p1', cat: 'protein', name: 'Ayam Goreng Lengkuas', price: 15000 },
    { id: 'p2', cat: 'protein', name: 'Sapi Lada Hitam', price: 25000 },
    { id: 'p3', cat: 'protein', name: 'Dori Asam Manis', price: 18000 },
    { id: 'p4', cat: 'protein', name: 'Telur Balado', price: 8000 },
    { id: 'p5', cat: 'protein', name: 'Ayam Bakar Taliwang', price: 17000 },
    { id: 'p6', cat: 'protein', name: 'Rendang Daging', price: 28000 },
    { id: 'p7', cat: 'protein', name: 'Udang Goreng Tepung', price: 22000 },
    { id: 'p8', cat: 'protein', name: 'Cumi Saus Padang', price: 24000 },
    { id: 's1', cat: 'serat', name: 'Tumis Brokoli Bawang Putih', price: 8000 },
    { id: 's2', cat: 'serat', name: 'Capcay Kuah', price: 10000 },
    { id: 's3', cat: 'serat', name: 'Sayur Asem Jakarta', price: 6000 },
    { id: 's4', cat: 'serat', name: 'Tumis Buncis Daging', price: 12000 },
    { id: 's5', cat: 'serat', name: 'Cah Kangkung Terasi', price: 7000 },
    { id: 's6', cat: 'serat', name: 'Sayur Lodeh', price: 8000 },
    { id: 's7', cat: 'serat', name: 'Urap Sayur', price: 7500 },
    { id: 'b1', cat: 'buah', name: 'Semangka', price: 4000 },
    { id: 'b2', cat: 'buah', name: 'Melon', price: 4000 },
    { id: 'b3', cat: 'buah', name: 'Pisang Sunpride', price: 5000 },
    { id: 'b4', cat: 'buah', name: 'Jeruk Sunkist', price: 6000 },
    { id: 'b5', cat: 'buah', name: 'Pepaya', price: 3500 },
    { id: 'b6', cat: 'buah', name: 'Buah Naga', price: 6000 },
    { id: 'b7', cat: 'buah', name: 'Nanas Madu', price: 5000 }
  ];

  const insertRicebox = db.prepare('INSERT INTO ricebox_options (id, category, name, price) VALUES (?, ?, ?, ?)');
  const seedRicebox = db.transaction(() => {
    riceboxOptions.forEach(opt => insertRicebox.run(opt.id, opt.cat, opt.name, opt.price));
  });
  seedRicebox();

  console.log('✅ Database seeded successfully!');
}

seedIfEmpty();

module.exports = db;
