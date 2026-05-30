import React, { useState } from 'react';
import { useAppStore } from '../CartContext';
import { ShoppingCart } from 'lucide-react';

const DATES = [
  { day: 'Senin', date: '12 Okt' },
  { day: 'Selasa', date: '13 Okt' },
  { day: 'Rabu', date: '14 Okt' },
  { day: 'Kamis', date: '15 Okt' },
  { day: 'Jumat', date: '16 Okt' },
  { day: 'Sabtu', date: '17 Okt' },
  { day: 'Minggu', date: '18 Okt' },
];

const MENUS_PER_DAY = [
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

const Menu = () => {
  const { openCustomizer, setIsCustomBoxOpen } = useAppStore();
  const [activeDate, setActiveDate] = useState(0);

  const activePackages = MENUS_PER_DAY[activeDate] || [];

  return (
    <section className="py-20 px-4 max-w-7xl mx-auto" id="menu">
      <div className="flex flex-col md:flex-row justify-between items-center md:items-end mb-12 border-b-8 border-dark pb-6 gap-6 text-center md:text-left">
        <div className="flex flex-col items-center md:items-start">
          <h2 className="text-5xl md:text-7xl mb-2">Menu Harian</h2>
          <p className="text-xl font-hand text-olive mb-4 md:mb-0">Pilih hari untuk melihat ketersediaan menu</p>
        </div>
        <button 
          onClick={() => setIsCustomBoxOpen(true)}
          className="bg-brick text-cream px-8 py-4 border-2 border-dark brutal-shadow rotate-1 hover:-rotate-1 transition-transform font-bold text-xl w-auto self-center md:self-auto"
        >
          Rakit Ricebox Sendiri!
        </button>
      </div>

      {/* Calendar Slider */}
      <div className="flex gap-4 overflow-x-auto pb-6 mb-8 scrollbar-hide">
        {DATES.map((d, i) => (
          <button 
            key={i}
            onClick={() => setActiveDate(i)}
            className={`min-w-[120px] p-4 border-brutal brutal-shadow transition-all ${activeDate === i ? 'bg-mustard rotate-2' : 'bg-white hover:bg-cream -rotate-1'}`}
          >
            <div className="text-lg font-bold">{d.day}</div>
            <div className="text-sm">{d.date}</div>
          </button>
        ))}
      </div>

      {/* Menu Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {activePackages.map((pkg, i) => (
          <div key={pkg.id} className={`brutal-card ${i % 2 === 0 ? '-rotate-1' : 'rotate-1'}`}>
            <div className="h-48 border-b-4 border-dark -mx-6 -mt-6 mb-6 overflow-hidden bg-cream">
              <img src={pkg.image} alt={pkg.name} className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500" />
            </div>
            <h3 className="text-2xl font-bold mb-2 leading-tight h-16">{pkg.name}</h3>
            <p className="font-hand text-xl text-brick mb-4">Mulai Rp {pkg.basePrice.toLocaleString('id-ID')}</p>
            <p className="mb-6 opacity-80 text-sm min-h-[40px]">
              {pkg.defaultItems.map(d => d.name).join(', ')}
            </p>
            <button 
              onClick={() => openCustomizer(pkg)}
              className="w-full py-4 bg-dark text-cream border-2 border-dark brutal-shadow font-bold flex items-center justify-center gap-2 hover:bg-brick hover:text-white transition-colors"
            >
              <ShoppingCart size={20} />
              Atur Pesanan
            </button>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Menu;
