import React, { useState, useEffect } from 'react';
import { useAppStore } from '../CartContext';
import { X, User } from 'lucide-react';

const ProfileModal = () => {
  const { userProfile, saveProfile, isProfileOpen, setIsProfileOpen } = useAppStore();
  const [tempProfile, setTempProfile] = useState(userProfile);

  // Sync tempProfile when userProfile changes globally
  useEffect(() => {
    setTempProfile(userProfile);
  }, [userProfile]);

  if (!isProfileOpen) return null;

  const handleSave = (e) => {
    e.preventDefault();
    saveProfile(tempProfile);
    setIsProfileOpen(false);
  };

  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-dark/80 backdrop-blur-sm" onClick={() => setIsProfileOpen(false)}></div>
      <div className="relative w-full max-w-md bg-cream border-brutal brutal-shadow p-6 -rotate-1 text-dark animate-in zoom-in-95 duration-200">
        <div className="flex justify-between items-center mb-6 border-b-4 border-dark pb-4">
          <h3 className="text-3xl font-black flex items-center gap-2"><User /> Data Akun</h3>
          <button onClick={() => setIsProfileOpen(false)} className="p-2 border-2 border-dark hover:bg-brick hover:text-white brutal-shadow bg-white">
            <X size={24} />
          </button>
        </div>
        
        <form onSubmit={handleSave} className="space-y-4">
          <div>
            <label className="block font-bold mb-2">Nama Lengkap</label>
            <input 
              type="text" 
              value={tempProfile.name}
              onChange={e => setTempProfile({...tempProfile, name: e.target.value})}
              className="w-full p-3 border-2 border-dark bg-white focus:outline-none focus:ring-4 focus:ring-mustard brutal-shadow"
              placeholder="John Doe"
              required
            />
          </div>
          <div>
            <label className="block font-bold mb-2">Nomor WhatsApp</label>
            <input 
              type="tel" 
              value={tempProfile.whatsapp}
              onChange={e => setTempProfile({...tempProfile, whatsapp: e.target.value})}
              className="w-full p-3 border-2 border-dark bg-white focus:outline-none focus:ring-4 focus:ring-mustard brutal-shadow"
              placeholder="08123456789"
              required
            />
          </div>
          
          <button type="submit" className="w-full py-4 mt-4 bg-olive text-cream border-2 border-dark brutal-shadow font-bold text-lg hover:bg-dark transition-colors block">
            Simpan Profil
          </button>
        </form>
      </div>
    </div>
  );
};

export default ProfileModal;
