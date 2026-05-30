import React from 'react';
import { useAppStore } from '../CartContext';
import { Settings, Phone, Mail, MapPin, Package } from 'lucide-react';

const Footer = () => {
  const { setIsOrdersOpen, setIsProfileOpen } = useAppStore();

  return (
    <footer className="bg-dark text-cream pt-20 pb-10 px-4 border-t-8 border-brick">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
        <div>
          <h2 className="text-4xl md:text-5xl mb-6 text-mustard -rotate-2 inline-block font-black tracking-tighter" style={{ WebkitTextStroke: '1px black' }}>Mama Catering</h2>
          <p className="font-hand text-2xl opacity-80 mb-6">"Lebih dari sekadar kenyang, ini tentang rindu masakan Mama."</p>
          <div className="flex gap-4">
            <a href="https://wa.me/6287789022000" target="_blank" rel="noreferrer" className="p-3 bg-white text-dark border-2 border-dark brutal-shadow hover:bg-mustard rotate-2"><Phone size={24} /></a>
            <a href="#" className="p-3 bg-white text-dark border-2 border-dark brutal-shadow hover:bg-olive -rotate-2"><Mail size={24} /></a>
            <a href="https://maps.app.goo.gl/Ha9JsmQJWEiuBGHp7" target="_blank" rel="noreferrer" className="p-3 bg-white text-dark border-2 border-dark brutal-shadow hover:bg-brick rotate-1"><MapPin size={24} /></a>
          </div>
        </div>
        
        <div>
          <h3 className="text-2xl font-bold mb-6 border-b-2 border-cream inline-block pb-2">Navigasi</h3>
          <ul className="space-y-4 text-lg">
            <li><a href="#menu" className="hover:text-mustard hover:ml-2 transition-all">Menu Harian</a></li>
            <li><a href="#story" className="hover:text-mustard hover:ml-2 transition-all">Cerita Kami</a></li>
            <li><a href="#gallery" className="hover:text-mustard hover:ml-2 transition-all">Galeri & Inspirasi</a></li>
            <li>
              <button onClick={() => setIsProfileOpen(true)} className="flex items-center gap-2 hover:text-mustard hover:ml-2 transition-all text-brick bg-white px-2 border border-dark brutal-shadow mt-4 font-bold text-dark w-fit">
                <Settings size={16} /> Pengaturan Akun
              </button>
            </li>
            <li>
              <button onClick={() => setIsOrdersOpen(true)} className="flex items-center gap-2 hover:text-mustard hover:ml-2 transition-all text-olive bg-white px-2 border border-dark brutal-shadow mt-2 font-bold text-dark w-fit">
                <Package size={16} /> Pesanan Saya
              </button>
            </li>
          </ul>
        </div>
        
        <div>
          <div className="bg-mustard text-dark p-6 border-brutal brutal-shadow rotate-1">
            <h3 className="text-2xl font-black mb-4">Pesan Sekarang!</h3>
            <p className="mb-6 font-bold">Butuh bantuan custom menu? Atau porsi di atas 100 pax? Hubungi kami langsung.</p>
            <a 
              href="https://wa.me/6287789022000" 
              target="_blank" 
              rel="noreferrer" 
              className="block text-center w-full py-3 bg-dark text-cream border-2 border-dark brutal-shadow font-bold text-lg hover:bg-white hover:text-dark transition-colors"
            >
              Tanya via WhatsApp
            </a>
          </div>
        </div>
      </div>
      
      <div className="text-center opacity-50 border-t border-cream/20 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
        <span>&copy; {new Date().getFullYear()} Mama Catering. All rights reversed.</span>
        <span>Dibuat dengan penuh cinta dari Dapur Mama.</span>
      </div>
    </footer>
  );
};

export default Footer;
