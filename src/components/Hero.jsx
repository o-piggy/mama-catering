import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

const Hero = () => {
  const heroRef = useRef(null);
  const textRef = useRef(null);

  useEffect(() => {
    gsap.fromTo(
      textRef.current,
      { y: 100, opacity: 0, rotateZ: 5 },
      { y: 0, opacity: 1, rotateZ: -4, duration: 1.5, ease: 'power3.out', delay: 0.2 }
    );
  }, []);

  return (
    <section ref={heroRef} className="relative w-full h-screen flex items-center justify-center overflow-hidden bg-dark">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-60"
        style={{ backgroundImage: 'url(/images/hero_food.png)' }}
      ></div>
      
      {/* Overlay noise via CSS classes is on body, but we can add an extra dark gradient here */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-dark/80"></div>

      {/* Content */}
      <div className="relative z-10 text-center px-4" ref={textRef}>
        <h1 className="text-7xl md:text-9xl text-cream uppercase border-dark drop-shadow-[8px_8px_0_rgba(0,0,0,1)] -rotate-3 mb-6" style={{ WebkitTextStroke: '2px black' }}>
          Mama Catering
        </h1>
        <div className="inline-block bg-brick text-cream px-6 py-3 border-brutal brutal-shadow rotate-2">
          <p className="text-xl md:text-2xl font-hand">Masakan Rumah Penuh Cinta dari Dapur Mama</p>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-0 w-full flex justify-center">
        <div className="flex flex-col items-center gap-2 animate-bounce">
          <span className="text-cream font-bold uppercase tracking-widest text-sm text-center">Scroll ke bawah</span>
          <div className="w-6 h-10 border-4 border-cream rounded-full flex justify-center pt-2">
            <div className="w-1.5 h-3 bg-mustard rounded-full"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
