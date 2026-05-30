import React from 'react';

const Story = () => {
  return (
    <section className="py-24 px-4 bg-dark text-cream relative overflow-hidden" id="story">
      {/* Background decoration */}
      <div className="absolute top-10 left-10 w-64 h-64 border-[12px] border-mustard rounded-full opacity-20 -translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-10 right-10 w-40 h-40 bg-brick opacity-20 rotate-45 translate-x-1/2 translate-y-1/2"></div>

      <div className="max-w-6xl mx-auto flex flex-col lg:flex-row items-center gap-12 lg:gap-20 relative z-10">
        <div className="flex-1 brutal-shadow rotate-2 relative">
          <div className="absolute inset-0 bg-olive translate-x-4 translate-y-4 border-2 border-dark"></div>
          <img 
            src="/images/hero_food.png" 
            alt="Dapur Mama Catering" 
            className="relative z-10 w-full h-[500px] object-cover border-brutal"
          />
          <div className="absolute -bottom-6 -left-6 z-20 bg-mustard text-dark p-4 border-brutal brutal-shadow -rotate-6">
            <span className="font-hand text-2xl font-bold">Sejak 1995</span>
          </div>
        </div>
        
        <div className="flex-1 lg:-rotate-1">
          <h2 className="text-5xl md:text-7xl mb-6 text-mustard drop-shadow-[4px_4px_0_rgba(255,255,255,0.2)]">Cerita Kami</h2>
          <div className="space-y-6 text-lg md:text-xl font-light">
            <p>
              Berawal dari kasih sayang seorang ibu di dapur keluarga, <strong className="font-black text-white">Mama Catering</strong> hadir dari resep warisan yang dijaga sepenuh hati selama tiga generasi.
            </p>
            <p>
              Kami menolak berkompromi dengan rasa. Setiap bumbu diulek manual, setiap kuah direbus berjam-jam. Ini bukan sekadar katering industri, ini adalah masakan penuh cinta dari Mama yang disajikan untuk acara spesial Anda.
            </p>
            <p className="font-hand text-2xl text-brick pt-4">
              "Masakan yang baik selalu dibuat dengan sedikit kekacauan dan banyak cinta."
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Story;
