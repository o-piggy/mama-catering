import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Menu from './components/Menu';
import Story from './components/Story';
import Gallery from './components/Gallery';
import Testimonials from './components/Testimonials';
import Cart from './components/Cart';
import Orders from './components/Orders';
import ProfileModal from './components/ProfileModal';
import CustomBoxModal from './components/CustomBoxModal';
import Footer from './components/Footer';

import AdminDashboard from './components/AdminDashboard';

function App() {
  const [currentRoute, setCurrentRoute] = useState(window.location.hash);

  useEffect(() => {
    const handleHashChange = () => {
      setCurrentRoute(window.location.hash);
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  if (currentRoute === '#admin') {
    return <AdminDashboard />;
  }

  return (
    <div className="relative min-h-screen pt-16">
      <Navbar />
      <Hero />
      <Menu />
      <Story />
      <Gallery />
      <Testimonials />
      <Footer />
      <Cart />
      <Orders />
      <ProfileModal />
      <CustomBoxModal />
    </div>
  );
}

export default App;
