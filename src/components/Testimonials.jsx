import React from 'react';
import { Star } from 'lucide-react';

const REVIEWS = [
  { id: 1, name: 'Budi Santoso', text: 'Sumpah enak banget! Sambel matahnya nendang, porsi nasinya juga pas buat ukuran kuli haha.', rating: 5, date: '2 hari lalu', rotate: 'rotate-2' },
  { id: 2, name: 'Siska', text: 'Tumpeng mininya lucu, ayam gorengnya meresap sampai tulang. Mantap pokoknya!', rating: 5, date: '1 minggu lalu', rotate: '-rotate-3' },
  { id: 3, name: 'Keluarga Wijaya', text: 'Pesan buat acara syukuran, semua tamu nanya pesen dimana. Bumbunya kerasa medok banget.', rating: 4, date: 'Bulan lalu', rotate: 'rotate-1' },
];

const Testimonials = () => {
  return (
    <section className="py-24 px-4 bg-cream overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-5xl md:text-7xl mb-16 text-center rotate-1">Kata Mereka...</h2>
        
        <div className="flex flex-col md:flex-row justify-center gap-8 md:gap-12 items-center md:items-stretch">
          {REVIEWS.map(review => (
            <div key={review.id} className={`w-full max-w-sm bg-white border-brutal brutal-shadow p-6 ${review.rotate}`}>
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={24} className={i < review.rating ? "fill-mustard text-dark" : "text-gray-300"} />
                ))}
              </div>
              <p className="font-hand text-2xl leading-relaxed mb-6">"{review.text}"</p>
              <div className="flex justify-between items-end border-t-2 border-dashed border-dark pt-4">
                <span className="font-bold text-lg">{review.name}</span>
                <span className="text-sm opacity-60 font-mono">{review.date}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
