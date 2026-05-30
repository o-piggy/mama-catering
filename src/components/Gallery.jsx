import React, { useState } from 'react';
import { useAppStore } from '../CartContext';
import { Heart, Maximize2, X, ChevronLeft, ChevronRight, MessageCircle, ShoppingCart } from 'lucide-react';

const PHOTOS = [
  { id: 'g1', src: '/images/hero_food.png', category: 'Nasi Box', title: 'Nasi Campur Spesial', canOrder: true },
  { id: 'g2', src: '/images/menu_tumpeng.png', category: 'Tumpeng', title: 'Tumpeng Mini 7 Bulanan', canOrder: true },
  { id: 'g3', src: '/images/hero_food.png', category: 'Prasmanan', title: 'Setup Prasmanan Nikahan', canOrder: false },
  { id: 'g4', src: '/images/menu_tumpeng.png', category: 'Dapur', title: 'Persiapan Subuh', canOrder: false },
  { id: 'g5', src: '/images/hero_food.png', category: 'Nasi Box', title: 'Nasi Ayam Betutu', canOrder: true },
  { id: 'g6', src: '/images/menu_tumpeng.png', category: 'Prasmanan', title: 'Gubukan Sate', canOrder: false },
];

const CATEGORIES = ['Semua', 'Terfavorit', 'Nasi Box', 'Tumpeng', 'Prasmanan', 'Dapur'];

const Gallery = () => {
  const { likes, toggleLike } = useAppStore();
  const [filter, setFilter] = useState('Semua');
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const filteredPhotos = PHOTOS.filter(photo => {
    if (filter === 'Semua') return true;
    if (filter === 'Terfavorit') return likes[photo.id];
    return photo.category === filter;
  });

  const nextPhoto = () => {
    if (lightboxIndex !== null) {
      setLightboxIndex((lightboxIndex + 1) % filteredPhotos.length);
    }
  };

  const prevPhoto = () => {
    if (lightboxIndex !== null) {
      setLightboxIndex((lightboxIndex - 1 + filteredPhotos.length) % filteredPhotos.length);
    }
  };

  return (
    <section className="py-20 px-4 max-w-7xl mx-auto" id="gallery">
      <div className="mb-12 border-b-8 border-dark pb-6">
        <h2 className="text-5xl md:text-7xl mb-4">Galeri & Inspirasi</h2>
        
        <div className="flex flex-wrap gap-3">
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-4 py-2 border-2 border-dark font-bold brutal-shadow transition-all ${filter === cat ? 'bg-dark text-cream -rotate-2' : 'bg-white text-dark hover:bg-cream'}`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {filteredPhotos.length === 0 ? (
        <div className="py-20 text-center font-hand text-3xl text-brick">
          Belum ada foto di kategori ini.
        </div>
      ) : (
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {filteredPhotos.map((photo, i) => (
            <div key={photo.id} className={`relative group break-inside-avoid border-brutal brutal-shadow overflow-hidden bg-white ${i % 3 === 0 ? 'rotate-1' : i % 2 === 0 ? '-rotate-1' : ''}`}>
              <img src={photo.src} alt={photo.title} className="w-full h-auto object-cover grayscale-[30%] group-hover:grayscale-0 transition-all duration-500" />
              
              {/* Overlay */}
              <div className="absolute inset-0 bg-dark/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-4">
                <div className="flex justify-between items-start">
                  <span className="bg-mustard text-dark font-bold px-2 py-1 text-sm border-2 border-dark">{photo.category}</span>
                  <button 
                    onClick={() => toggleLike(photo.id)}
                    className="p-2 bg-white border-2 border-dark rounded-full hover:bg-cream brutal-shadow"
                  >
                    <Heart size={20} className={likes[photo.id] ? 'fill-brick text-brick' : 'text-dark'} />
                  </button>
                </div>
                
                <div className="flex gap-2">
                  <button 
                    onClick={() => setLightboxIndex(filteredPhotos.findIndex(p => p.id === photo.id))}
                    className="flex-1 bg-white text-dark border-2 border-dark font-bold py-2 brutal-shadow hover:bg-cream flex justify-center items-center gap-2"
                  >
                    <Maximize2 size={16} /> Lihat
                  </button>
                  
                  {photo.canOrder ? (
                    <a href="#menu" className="flex-1 bg-olive text-cream border-2 border-dark font-bold py-2 brutal-shadow hover:bg-dark flex justify-center items-center gap-2">
                      <ShoppingCart size={16} /> Pesan
                    </a>
                  ) : (
                    <a href="https://wa.me/6287789022000?text=Halo Mama Catering, saya ingin tanya soal menu Prasmanan." target="_blank" rel="noreferrer" className="flex-1 bg-brick text-cream border-2 border-dark font-bold py-2 brutal-shadow hover:bg-dark flex justify-center items-center gap-2 text-sm">
                      <MessageCircle size={16} /> WA Kami
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Lightbox */}
      {lightboxIndex !== null && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center bg-dark/90 p-4">
          <button onClick={() => setLightboxIndex(null)} className="absolute top-6 right-6 text-white hover:text-mustard">
            <X size={40} />
          </button>
          
          <button onClick={prevPhoto} className="absolute left-6 top-1/2 -translate-y-1/2 text-white hover:text-mustard">
            <ChevronLeft size={60} />
          </button>
          
          <button onClick={nextPhoto} className="absolute right-6 top-1/2 -translate-y-1/2 text-white hover:text-mustard">
            <ChevronRight size={60} />
          </button>

          <div className="max-w-4xl max-h-[80vh] relative border-8 border-white">
            <img 
              src={filteredPhotos[lightboxIndex].src} 
              alt={filteredPhotos[lightboxIndex].title} 
              className="max-w-full max-h-[80vh] object-contain"
            />
            <div className="absolute bottom-0 inset-x-0 p-6 bg-gradient-to-t from-dark to-transparent text-white">
              <h3 className="text-3xl font-bold">{filteredPhotos[lightboxIndex].title}</h3>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Gallery;
