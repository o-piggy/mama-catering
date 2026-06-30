import React from 'react';
import { useAppStore } from '../CartContext';
import { User, Menu as MenuIcon, Package, Shield } from 'lucide-react';

const Navbar = () => {
  const { userProfile, setIsProfileOpen, setIsOrdersOpen } = useAppStore();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);

  return (
    <nav className="fixed top-0 inset-x-0 z-40 bg-mustard border-b-8 border-dark brutal-shadow px-4 py-3 flex items-center justify-between transition-transform">
      {/* Brand */}
      <a href="#" className="text-xl sm:text-2xl md:text-3xl font-black uppercase tracking-tighter hover:rotate-2 transition-transform border-2 border-transparent hover:border-dark px-2 bg-white leading-tight sm:leading-none" style={{ WebkitTextStroke: '1px black' }}>
        Mama Catering
      </a>

      {/* Desktop Links */}
      <div className="hidden md:flex items-center gap-6 font-bold text-lg">
        <a href="#menu" className="hover:bg-dark hover:text-cream px-3 py-1 border-2 border-transparent hover:border-dark transition-colors">Menu</a>
        <a href="#story" className="hover:bg-dark hover:text-cream px-3 py-1 border-2 border-transparent hover:border-dark transition-colors">Cerita</a>
        <a href="#gallery" className="hover:bg-dark hover:text-cream px-3 py-1 border-2 border-transparent hover:border-dark transition-colors">Galeri</a>
      </div>

      {/* Actions: Orders & Profile */}
      <div className="flex items-center gap-2 sm:gap-4">
        <button 
          onClick={() => setIsOrdersOpen(true)}
          className="flex items-center gap-2 bg-white border-2 border-dark px-3 py-2 brutal-shadow hover:bg-olive hover:text-cream hover:rotate-2 transition-all font-bold"
          title="Cek Status Pesanan"
        >
          <Package size={20} />
          <span className="hidden sm:inline">Pesanan</span>
        </button>

        <button 
          onClick={() => setIsProfileOpen(true)}
          className="flex items-center gap-2 bg-white border-2 border-dark px-3 py-2 brutal-shadow hover:bg-cream hover:-rotate-2 transition-all font-bold"
          title="Profil Pengguna"
        >
          <User size={20} />
          <span className="hidden sm:inline">
            {userProfile?.name ? userProfile.name.split(' ')[0] : 'Profil'}
          </span>
        </button>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden bg-white border-2 border-dark p-2 brutal-shadow hover:bg-cream"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          <MenuIcon size={24} />
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {isMobileMenuOpen && (
        <div className="absolute top-full left-0 right-0 bg-cream border-b-8 border-dark flex flex-col font-bold text-xl p-4 gap-4 animate-in slide-in-from-top-2">
          <a href="#menu" onClick={() => setIsMobileMenuOpen(false)} className="bg-white border-2 border-dark p-3 brutal-shadow hover:bg-mustard">Menu</a>
          <a href="#story" onClick={() => setIsMobileMenuOpen(false)} className="bg-white border-2 border-dark p-3 brutal-shadow hover:bg-mustard">Cerita</a>
          <a href="#gallery" onClick={() => setIsMobileMenuOpen(false)} className="bg-white border-2 border-dark p-3 brutal-shadow hover:bg-mustard">Galeri</a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
