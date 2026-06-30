import React, { useState, useMemo } from 'react';
import { useAppStore } from '../CartContext';
import { X, Check, ShoppingCart, Plus, Minus, Calendar } from 'lucide-react';

// Default fallback options (used when API is not connected)
const DEFAULT_OPTIONS = {
  carbo: [
    { id: 'c1', name: 'Nasi Putih', price: 5000 },
    { id: 'c2', name: 'Nasi Merah', price: 7000 },
    { id: 'c3', name: 'Nasi Kuning', price: 8000 },
    { id: 'c4', name: 'Nasi Liwet', price: 8000 },
    { id: 'c5', name: 'Nasi Uduk', price: 7500 },
    { id: 'c6', name: 'Nasi Daun Jeruk', price: 8500 },
    { id: 'c7', name: 'Mie Goreng Spesial', price: 10000 },
  ],
  protein: [
    { id: 'p1', name: 'Ayam Goreng Lengkuas', price: 15000 },
    { id: 'p2', name: 'Sapi Lada Hitam', price: 25000 },
    { id: 'p3', name: 'Dori Asam Manis', price: 18000 },
    { id: 'p4', name: 'Telur Balado', price: 8000 },
    { id: 'p5', name: 'Ayam Bakar Taliwang', price: 17000 },
    { id: 'p6', name: 'Rendang Daging', price: 28000 },
    { id: 'p7', name: 'Udang Goreng Tepung', price: 22000 },
    { id: 'p8', name: 'Cumi Saus Padang', price: 24000 },
  ],
  serat: [
    { id: 's1', name: 'Tumis Brokoli Bawang Putih', price: 8000 },
    { id: 's2', name: 'Capcay Kuah', price: 10000 },
    { id: 's3', name: 'Sayur Asem Jakarta', price: 6000 },
    { id: 's4', name: 'Tumis Buncis Daging', price: 12000 },
    { id: 's5', name: 'Cah Kangkung Terasi', price: 7000 },
    { id: 's6', name: 'Sayur Lodeh', price: 8000 },
    { id: 's7', name: 'Urap Sayur', price: 7500 },
  ],
  buah: [
    { id: 'b1', name: 'Semangka', price: 4000 },
    { id: 'b2', name: 'Melon', price: 4000 },
    { id: 'b3', name: 'Pisang Sunpride', price: 5000 },
    { id: 'b4', name: 'Jeruk Sunkist', price: 6000 },
    { id: 'b5', name: 'Pepaya', price: 3500 },
    { id: 'b6', name: 'Buah Naga', price: 6000 },
    { id: 'b7', name: 'Nanas Madu', price: 5000 },
  ]
};

// Helper: Generate dates for date picker
function generateDeliveryDates() {
  const MONTHS_ID = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
  const DAYS_ID = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
  const dates = [];
  for (let i = 1; i <= 14; i++) {
    const d = new Date();
    d.setDate(d.getDate() + i);
    dates.push({
      label: `${DAYS_ID[d.getDay()]}, ${d.getDate()} ${MONTHS_ID[d.getMonth()]} ${d.getFullYear()}`,
      value: `${d.getDate()} ${MONTHS_ID[d.getMonth()]} ${d.getFullYear()}`
    });
  }
  return dates;
}

const CustomBoxModal = () => {
  const { isCustomBoxOpen, setIsCustomBoxOpen, addToCart, riceboxOptions } = useAppStore();
  const OPTIONS = riceboxOptions || DEFAULT_OPTIONS;
  
  const [selections, setSelections] = useState({
    carbo: null,
    protein: null,
    serat: null,
    buah: null
  });
  const [pax, setPax] = useState(1);
  const [selectedDate, setSelectedDate] = useState('');

  const deliveryDates = useMemo(() => generateDeliveryDates(), []);

  if (!isCustomBoxOpen) return null;

  const handleSelect = (category, item) => {
    setSelections(prev => ({
      ...prev,
      [category]: prev[category]?.id === item.id ? null : item
    }));
  };

  const isComplete = selections.carbo && selections.protein && selectedDate;

  const pricePerPax = Object.values(selections).reduce((acc, item) => acc + (item?.price || 0), 0);
  const totalPrice = pricePerPax * pax;

  const handleAddToCart = () => {
    if (!isComplete) return;
    
    addToCart({
      pkgId: 'custom-' + Date.now(),
      name: 'Custom Ricebox Mama',
      pax,
      pricePerPax,
      totalPrice,
      isCustom: true,
      customSelections: selections,
      selectedDate: selectedDate
    });
    
    // Reset state and close
    setSelections({ carbo: null, protein: null, serat: null, buah: null });
    setPax(1);
    setSelectedDate('');
    setIsCustomBoxOpen(false);
  };

  const renderCategory = (title, categoryName, options) => (
    <div className="mb-6">
      <h3 className="text-xl font-bold mb-3 border-b-2 border-dark inline-block">{title}</h3>
      <div className="grid grid-cols-2 gap-3">
        {options.map(item => {
          const isSelected = selections[categoryName]?.id === item.id;
          return (
            <button
              key={item.id}
              onClick={() => handleSelect(categoryName, item)}
              className={`p-3 border-2 border-dark text-left brutal-shadow transition-all flex justify-between items-center ${isSelected ? 'bg-olive text-cream rotate-1' : 'bg-white hover:bg-cream'}`}
            >
              <div>
                <div className="font-bold">{item.name}</div>
                <div className="text-xs mt-1">Rp {item.price.toLocaleString('id-ID')}</div>
              </div>
              {isSelected && <Check size={20} />}
            </button>
          );
        })}
      </div>
    </div>
  );

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-dark/70 backdrop-blur-sm" onClick={() => setIsCustomBoxOpen(false)}></div>
      <div className="relative w-full max-w-3xl max-h-[90vh] bg-cream border-brutal brutal-shadow overflow-hidden flex flex-col rotate-1">
        <div className="p-4 md:p-6 border-b-4 border-dark flex justify-between items-center bg-mustard">
          <h2 className="text-2xl md:text-3xl font-bold">Rakit Ricebox Sendiri</h2>
          <button onClick={() => setIsCustomBoxOpen(false)} className="p-2 border-2 border-dark hover:bg-white brutal-shadow bg-cream shrink-0">
            <X size={24} />
          </button>
        </div>
        
        <div className="flex-1 overflow-y-auto p-4 md:p-6 bg-white">
          <p className="text-sm mb-6 font-hand text-brick text-lg">Pilih komponen ricebox sesuai seleramu! (Wajib pilih Karbohidrat, Protein & Tanggal Pengiriman)</p>

          {/* FIX Bug #2: Date Picker untuk Custom Ricebox */}
          <div className="mb-6">
            <h3 className="text-xl font-bold mb-3 border-b-2 border-dark inline-block flex items-center gap-2">
              <Calendar size={20} /> Tanggal Pengiriman
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {deliveryDates.slice(0, 6).map(d => (
                <button
                  key={d.value}
                  onClick={() => setSelectedDate(d.value)}
                  className={`p-3 border-2 border-dark text-left brutal-shadow transition-all text-sm ${selectedDate === d.value ? 'bg-mustard -rotate-1 font-black' : 'bg-white hover:bg-cream font-bold'}`}
                >
                  {d.label}
                </button>
              ))}
            </div>
          </div>
          
          {renderCategory('1. Karbohidrat', 'carbo', OPTIONS.carbo)}
          {renderCategory('2. Protein Utama', 'protein', OPTIONS.protein)}
          {renderCategory('3. Sayur & Serat (Opsional)', 'serat', OPTIONS.serat)}
          {renderCategory('4. Buah Segar (Opsional)', 'buah', OPTIONS.buah)}
          
          <div className="mt-8 border-t-2 border-dashed border-dark pt-6">
            <h3 className="text-xl font-bold mb-3 border-b-2 border-dark inline-block">Jumlah Porsi</h3>
            <div className="flex items-center gap-4">
              <button 
                onClick={() => setPax(Math.max(1, pax - 1))}
                className="w-12 h-12 flex items-center justify-center bg-white border-2 border-dark brutal-shadow hover:bg-mustard"
              >
                <Minus size={20} />
              </button>
              <span className="text-3xl font-black">{pax}</span>
              <button 
                onClick={() => setPax(pax + 1)}
                className="w-12 h-12 flex items-center justify-center bg-white border-2 border-dark brutal-shadow hover:bg-mustard"
              >
                <Plus size={20} />
              </button>
            </div>
          </div>
        </div>

        <div className="p-4 md:p-6 border-t-4 border-dark bg-cream flex flex-col sm:flex-row justify-between items-center gap-4">
          <div>
            <div className="text-sm opacity-80">Total Harga</div>
            <div className="text-3xl font-black">Rp {totalPrice.toLocaleString('id-ID')}</div>
            <div className="text-xs font-hand text-olive">Rp {pricePerPax.toLocaleString('id-ID')} / pax</div>
          </div>
          <button 
            onClick={handleAddToCart}
            disabled={!isComplete}
            className={`w-full sm:w-auto px-8 py-4 border-2 border-dark brutal-shadow font-bold text-lg flex items-center justify-center gap-2 transition-colors ${isComplete ? 'bg-dark text-cream hover:bg-brick hover:text-white' : 'bg-gray-300 text-gray-500 cursor-not-allowed'}`}
          >
            <ShoppingCart size={20} />
            {isComplete ? 'Masukkan Keranjang' : 'Lengkapi Pilihan'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default CustomBoxModal;
