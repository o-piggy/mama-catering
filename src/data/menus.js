export const DEFAULT_MENUS_PER_DAY = [
  // Senin
  [
    {
      id: 'sen1', name: 'Nasi Campur Bali', basePrice: 45000, image: '/images/menu_img_1.jpg',
      defaultItems: [{ id: 'd1', name: 'Nasi Putih', removable: false, price: 0 }, { id: 'd2', name: 'Ayam Betutu', removable: true, price: 15000 }, { id: 'd3', name: 'Sate Lilit', removable: true, price: 10000 }, { id: 'd4', name: 'Sayur Urap', removable: true, price: 5000 }],
      addons: [{ id: 'a1', name: 'Telur Pindang', price: 6000 }, { id: 'a2', name: 'Sambal Matah', price: 3000 }]
    },
    {
      id: 'sen2', name: 'Nasi Kuning Nusantara', basePrice: 35000, image: '/images/menu_img_2.jpg',
      defaultItems: [{ id: 'd1', name: 'Nasi Kuning', removable: false, price: 0 }, { id: 'd2', name: 'Ayam Goreng', removable: true, price: 12000 }, { id: 'd3', name: 'Perkedel', removable: true, price: 5000 }, { id: 'd4', name: 'Orek Tempe', removable: true, price: 4000 }],
      addons: [{ id: 'a1', name: 'Telur Balado', price: 6000 }, { id: 'a2', name: 'Sambal Terasi', price: 3000 }]
    },
    {
      id: 'sen3', name: 'Nasi Liwet Solo', basePrice: 40000, image: '/images/menu_img_3.jpg',
      defaultItems: [{ id: 'd1', name: 'Nasi Liwet', removable: false, price: 0 }, { id: 'd2', name: 'Ayam Suwir Opor', removable: true, price: 12000 }, { id: 'd3', name: 'Sayur Labu', removable: true, price: 5000 }, { id: 'd4', name: 'Telur Pindang', removable: true, price: 5000 }],
      addons: [{ id: 'a1', name: 'Kerupuk Udang', price: 5000 }, { id: 'a2', name: 'Ati Ampela', price: 8000 }]
    }
  ],
  // Selasa
  [
    {
      id: 'sel1', name: 'Nasi Padang Rendang', basePrice: 50000, image: '/images/menu_img_4.jpg',
      defaultItems: [{ id: 'd1', name: 'Nasi Putih', removable: false, price: 0 }, { id: 'd2', name: 'Rendang Sapi', removable: true, price: 20000 }, { id: 'd3', name: 'Sayur Nangka', removable: true, price: 5000 }, { id: 'd4', name: 'Daun Singkong', removable: true, price: 4000 }],
      addons: [{ id: 'a1', name: 'Ayam Pop', price: 15000 }, { id: 'a2', name: 'Sambal Ijo Extra', price: 3000 }]
    },
    {
      id: 'sel2', name: 'Nasi Uduk Betawi', basePrice: 35000, image: '/images/menu_img_5.jpg',
      defaultItems: [{ id: 'd1', name: 'Nasi Uduk', removable: false, price: 0 }, { id: 'd2', name: 'Ayam Goreng', removable: true, price: 12000 }, { id: 'd3', name: 'Bihun Goreng', removable: true, price: 4000 }, { id: 'd4', name: 'Telur Dadar Iris', removable: true, price: 4000 }],
      addons: [{ id: 'a1', name: 'Semur Jengkol', price: 8000 }, { id: 'a2', name: 'Kerupuk Emping', price: 4000 }]
    },
    {
      id: 'sel3', name: 'Nasi Bogana Tegal', basePrice: 38000, image: '/images/menu_img_6.jpg',
      defaultItems: [{ id: 'd1', name: 'Nasi Putih', removable: false, price: 0 }, { id: 'd2', name: 'Ayam Kari Suwir', removable: true, price: 12000 }, { id: 'd3', name: 'Orek Tempe', removable: true, price: 4000 }, { id: 'd4', name: 'Tumis Kacang Panjang', removable: true, price: 4000 }],
      addons: [{ id: 'a1', name: 'Telur Pindang Separuh', price: 4000 }, { id: 'a2', name: 'Kerupuk', price: 3000 }]
    }
  ],
  // Rabu
  [
    {
      id: 'rab1', name: 'Nasi Gudeg Jogja', basePrice: 45000, image: '/images/menu_img_7.jpg',
      defaultItems: [{ id: 'd1', name: 'Nasi Putih', removable: false, price: 0 }, { id: 'd2', name: 'Gudeg Nangka', removable: true, price: 8000 }, { id: 'd3', name: 'Krecek Pedas', removable: true, price: 8000 }, { id: 'd4', name: 'Ayam Kampung Opor', removable: true, price: 15000 }],
      addons: [{ id: 'a1', name: 'Telur Pindang', price: 6000 }, { id: 'a2', name: 'Tahu/Tempe Bacem', price: 5000 }]
    },
    {
      id: 'rab2', name: 'Nasi Pecel Madiun', basePrice: 30000, image: '/images/menu_img_3.jpg',
      defaultItems: [{ id: 'd1', name: 'Nasi Putih', removable: false, price: 0 }, { id: 'd2', name: 'Sayuran Pecel', removable: true, price: 8000 }, { id: 'd3', name: 'Peyek Kacang', removable: true, price: 4000 }, { id: 'd4', name: 'Empal Daging', removable: true, price: 12000 }],
      addons: [{ id: 'a1', name: 'Telur Ceplok', price: 5000 }, { id: 'a2', name: 'Tahu Goreng', price: 3000 }]
    },
    {
      id: 'rab3', name: 'Nasi Megono Pekalongan', basePrice: 32000, image: '/images/menu_img_1.jpg',
      defaultItems: [{ id: 'd1', name: 'Nasi Putih', removable: false, price: 0 }, { id: 'd2', name: 'Cacahan Nangka Muda', removable: true, price: 8000 }, { id: 'd3', name: 'Cumi Hitam', removable: true, price: 12000 }, { id: 'd4', name: 'Mendoan', removable: true, price: 4000 }],
      addons: [{ id: 'a1', name: 'Telur Asin', price: 6000 }, { id: 'a2', name: 'Sambal Terasi', price: 3000 }]
    }
  ],
  // Kamis
  [
    {
      id: 'kam1', name: 'Nasi Ayam Bakar Taliwang', basePrice: 48000, image: '/images/menu_img_6.jpg',
      defaultItems: [{ id: 'd1', name: 'Nasi Putih', removable: false, price: 0 }, { id: 'd2', name: 'Ayam Taliwang', removable: true, price: 18000 }, { id: 'd3', name: 'Plecing Kangkung', removable: true, price: 6000 }, { id: 'd4', name: 'Beberuk Terong', removable: true, price: 5000 }],
      addons: [{ id: 'a1', name: 'Tahu Bakar', price: 4000 }, { id: 'a2', name: 'Sambal Extra', price: 3000 }]
    },
    {
      id: 'kam2', name: 'Nasi Timbel Komplit', basePrice: 42000, image: '/images/menu_img_5.jpg',
      defaultItems: [{ id: 'd1', name: 'Nasi Timbel', removable: false, price: 0 }, { id: 'd2', name: 'Ayam Goreng Lengkuas', removable: true, price: 12000 }, { id: 'd3', name: 'Sayur Asem', removable: true, price: 6000 }, { id: 'd4', name: 'Jambal Roti', removable: true, price: 6000 }],
      addons: [{ id: 'a1', name: 'Tahu Tempe', price: 5000 }, { id: 'a2', name: 'Lalab & Sambal', price: 3000 }]
    },
    {
      id: 'kam3', name: 'Nasi Langgi', basePrice: 38000, image: '/images/menu_img_2.jpg',
      defaultItems: [{ id: 'd1', name: 'Nasi Putih', removable: false, price: 0 }, { id: 'd2', name: 'Empal Daging', removable: true, price: 15000 }, { id: 'd3', name: 'Serundeng', removable: true, price: 4000 }, { id: 'd4', name: 'Sambal Goreng Kentang', removable: true, price: 5000 }],
      addons: [{ id: 'a1', name: 'Telur Dadar', price: 5000 }, { id: 'a2', name: 'Kerupuk Udang', price: 4000 }]
    }
  ],
  // Jumat
  [
    {
      id: 'jum1', name: 'Nasi Jamblang Cirebon', basePrice: 35000, image: '/images/menu_img_4.jpg',
      defaultItems: [{ id: 'd1', name: 'Nasi Daun Jati', removable: false, price: 0 }, { id: 'd2', name: 'Cumi Soka', removable: true, price: 12000 }, { id: 'd3', name: 'Paru Goreng', removable: true, price: 10000 }, { id: 'd4', name: 'Sambal Goreng', removable: true, price: 4000 }],
      addons: [{ id: 'a1', name: 'Sate Kentang', price: 4000 }, { id: 'a2', name: 'Perkedel', price: 5000 }]
    },
    {
      id: 'jum2', name: 'Nasi Krau Gresik', basePrice: 38000, image: '/images/menu_img_3.jpg',
      defaultItems: [{ id: 'd1', name: 'Nasi Putih', removable: false, price: 0 }, { id: 'd2', name: 'Daging Suwir', removable: true, price: 15000 }, { id: 'd3', name: 'Serundeng Merah', removable: true, price: 4000 }, { id: 'd4', name: 'Serundeng Kuning', removable: true, price: 4000 }],
      addons: [{ id: 'a1', name: 'Babat Goreng', price: 10000 }, { id: 'a2', name: 'Sambal Petis', price: 3000 }]
    },
    {
      id: 'jum3', name: 'Nasi Bakar Tuna Pedas', basePrice: 30000, image: '/images/menu_img_1.jpg',
      defaultItems: [{ id: 'd1', name: 'Nasi Bakar', removable: false, price: 0 }, { id: 'd2', name: 'Tuna Suwir Pedas', removable: true, price: 12000 }, { id: 'd3', name: 'Daun Singkong', removable: true, price: 4000 }, { id: 'd4', name: 'Tahu Goreng', removable: true, price: 3000 }],
      addons: [{ id: 'a1', name: 'Telur Ceplok', price: 5000 }, { id: 'a2', name: 'Kerupuk', price: 3000 }]
    }
  ],
  // Sabtu
  [
    {
      id: 'sab1', name: 'Lontong Sayur Padang', basePrice: 35000, image: '/images/menu_img_5.jpg',
      defaultItems: [{ id: 'd1', name: 'Lontong', removable: false, price: 0 }, { id: 'd2', name: 'Sayur Pakis Nangka', removable: true, price: 8000 }, { id: 'd3', name: 'Telur Balado', removable: true, price: 6000 }, { id: 'd4', name: 'Kerupuk Merah', removable: true, price: 3000 }],
      addons: [{ id: 'a1', name: 'Rendang', price: 18000 }, { id: 'a2', name: 'Ayam Gulai', price: 15000 }]
    },
    {
      id: 'sab2', name: 'Nasi Bebek Madura', basePrice: 45000, image: '/images/menu_img_6.jpg',
      defaultItems: [{ id: 'd1', name: 'Nasi Putih', removable: false, price: 0 }, { id: 'd2', name: 'Bebek Goreng', removable: true, price: 20000 }, { id: 'd3', name: 'Bumbu Hitam', removable: true, price: 5000 }, { id: 'd4', name: 'Lalapan', removable: true, price: 3000 }],
      addons: [{ id: 'a1', name: 'Tahu Tempe Goreng', price: 5000 }, { id: 'a2', name: 'Pete Goreng', price: 6000 }]
    },
    {
      id: 'sab3', name: 'Nasi Ayam Geprek', basePrice: 25000, image: '/images/menu_img_2.jpg',
      defaultItems: [{ id: 'd1', name: 'Nasi Putih', removable: false, price: 0 }, { id: 'd2', name: 'Ayam Crispy Geprek', removable: true, price: 12000 }, { id: 'd3', name: 'Kol Goreng', removable: true, price: 3000 }, { id: 'd4', name: 'Timun', removable: true, price: 2000 }],
      addons: [{ id: 'a1', name: 'Keju Mozzarella', price: 6000 }, { id: 'a2', name: 'Telor Ceplok', price: 5000 }]
    }
  ],
  // Minggu
  [
    {
      id: 'min1', name: 'Nasi Goreng Kampung', basePrice: 30000, image: '/images/menu_img_3.jpg',
      defaultItems: [{ id: 'd1', name: 'Nasi Goreng', removable: false, price: 0 }, { id: 'd2', name: 'Ayam Suwir', removable: true, price: 6000 }, { id: 'd3', name: 'Telur Dadar Iris', removable: true, price: 4000 }, { id: 'd4', name: 'Acar & Kerupuk', removable: true, price: 4000 }],
      addons: [{ id: 'a1', name: 'Sate Ayam (2 Tusuk)', price: 8000 }, { id: 'a2', name: 'Telur Ceplok', price: 5000 }]
    },
    {
      id: 'min2', name: 'Mie Goreng Jawa Spesial', basePrice: 32000, image: '/images/menu_img_4.jpg',
      defaultItems: [{ id: 'd1', name: 'Mie Goreng Jawa', removable: false, price: 0 }, { id: 'd2', name: 'Udang & Bakso', removable: true, price: 8000 }, { id: 'd3', name: 'Sayur Sawi & Kol', removable: true, price: 4000 }, { id: 'd4', name: 'Taburan Bawang Goreng', removable: true, price: 2000 }],
      addons: [{ id: 'a1', name: 'Pangsit Goreng', price: 5000 }, { id: 'a2', name: 'Ayam Goreng Sayap', price: 7000 }]
    },
    {
      id: 'min3', name: 'Soto Ayam Lamongan (+Nasi)', basePrice: 35000, image: '/images/menu_img_1.jpg',
      defaultItems: [{ id: 'd1', name: 'Nasi Putih', removable: false, price: 0 }, { id: 'd2', name: 'Soto Ayam', removable: true, price: 15000 }, { id: 'd3', name: 'Koya', removable: true, price: 3000 }, { id: 'd4', name: 'Telur Rebus Separo', removable: true, price: 3000 }],
      addons: [{ id: 'a1', name: 'Sate Kulit', price: 4000 }, { id: 'a2', name: 'Sate Telur Puyuh', price: 5000 }]
    }
  ]
];
