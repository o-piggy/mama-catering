import React, { useState } from 'react';

const PromoTabs = () => {
  const [activeTab, setActiveTab] = useState(1);

  return (
    <section className="py-20 px-4 max-w-5xl mx-auto">
      <div className="w-full p-6 border-8 border-dark brutal-shadow bg-cream my-8">
        
        {/* Pembungkus Tombol (Tab Header) */}
        <div className="flex gap-4 mb-6 border-b-8 border-dark pb-6 overflow-x-auto scrollbar-hide">
          <button 
            onClick={() => setActiveTab(1)}
            className={`min-w-[140px] p-4 border-4 border-dark brutal-shadow transition-all ${
              activeTab === 1 ? 'bg-mustard rotate-2' : 'bg-white hover:bg-cream -rotate-1'
            }`}
          >
            <div className="text-xl font-black">Minggu</div>
            <div className="text-sm font-bold">18 Okt</div>
          </button>

          <button 
            onClick={() => setActiveTab(2)}
            className={`min-w-[140px] p-4 border-4 border-dark brutal-shadow transition-all ${
              activeTab === 2 ? 'bg-mustard rotate-2' : 'bg-white hover:bg-cream -rotate-1'
            }`}
          >
            <div className="text-xl font-black">Minggu</div>
            <div className="text-sm font-bold">25 Okt</div>
          </button>
        </div>

        {/* Pembungkus Konten Spesifik (Isi Tab) */}
        <div className="p-8 bg-white border-4 border-dark brutal-shadow min-h-[200px]">
          
          {activeTab === 1 && (
            <div className="animate-in slide-in-from-right fade-in duration-300">
              <h3 className="text-3xl font-black mb-4 uppercase tracking-tighter bg-brick text-cream inline-block px-4 py-2 -rotate-1 border-2 border-dark">Promo 18 Oktober</h3>
              <p className="text-xl font-hand leading-relaxed">Ini adalah konten untuk tanggal 18 Oktober. Dapatkan diskon 20% untuk pemesanan Nasi Kotak porsi besar! Hubungi admin untuk klaim.</p>
            </div>
          )}

          {activeTab === 2 && (
            <div className="animate-in slide-in-from-right fade-in duration-300">
              <h3 className="text-3xl font-black mb-4 uppercase tracking-tighter bg-olive text-cream inline-block px-4 py-2 rotate-1 border-2 border-dark">Spesial 25 Oktober!</h3>
              <p className="text-xl font-hand leading-relaxed">Persediaan terbatas untuk akhir bulan! Gratis ongkos kirim untuk wilayah Malang Raya setiap pembelian minimal 5 porsi.</p>
            </div>
          )}
          
        </div>
      </div>
    </section>
  );
};

export default PromoTabs;
