import React, { useState, useEffect } from 'react';
import { useAppStore } from '../CartContext';
import { X, User, Phone, KeyRound, Loader2, LogOut } from 'lucide-react';

const ProfileModal = () => {
  const { userProfile, saveProfile, isProfileOpen, setIsProfileOpen } = useAppStore();
  
  // States for complex login flow
  // step 1: phone input, step 2: otp, step 3: name input, step 4: logged in
  const [loginStep, setLoginStep] = useState(userProfile?.whatsapp && userProfile?.name ? 4 : 1);
  const [phone, setPhone] = useState(userProfile?.whatsapp || '');
  const [otp, setOtp] = useState('');
  const [name, setName] = useState(userProfile?.name || '');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  // Reset state when opened if user is not fully logged in
  useEffect(() => {
    if (isProfileOpen) {
      if (userProfile?.whatsapp && userProfile?.name) {
        setLoginStep(4);
        setPhone(userProfile.whatsapp);
        setName(userProfile.name);
      } else {
        setLoginStep(1);
        setPhone('');
        setOtp('');
        setName('');
        setError('');
      }
    }
  }, [isProfileOpen, userProfile]);

  if (!isProfileOpen) return null;

  const handlePhoneSubmit = (e) => {
    e.preventDefault();
    if (phone.length < 9 || !phone.match(/^[0-9]+$/)) {
      setError('Nomor WhatsApp tidak valid (minimal 9 angka).');
      return;
    }
    setError('');
    setIsLoading(true);
    // Simulate sending OTP
    setTimeout(() => {
      setIsLoading(false);
      setLoginStep(2);
    }, 1500);
  };

  const handleOtpSubmit = (e) => {
    e.preventDefault();
    if (otp.length !== 4) {
      setError('Kode OTP harus 4 digit.');
      return;
    }
    if (otp !== '1234') {
      setError('Kode OTP salah! (Gunakan: 1234)');
      return;
    }
    setError('');
    setIsLoading(true);
    // Simulate verification
    setTimeout(() => {
      setIsLoading(false);
      if (userProfile?.name && userProfile?.whatsapp === phone) {
        // Returning user
        setLoginStep(4);
        saveProfile({ ...userProfile, whatsapp: phone });
      } else {
        // New user or missing name
        setLoginStep(3);
      }
    }, 1000);
  };

  const handleNameSubmit = (e) => {
    e.preventDefault();
    if (name.trim().length < 3) {
      setError('Nama harus terdiri dari minimal 3 karakter.');
      return;
    }
    saveProfile({ name, whatsapp: phone });
    setLoginStep(4);
  };

  const handleLogout = () => {
    saveProfile({ name: '', whatsapp: '' });
    setLoginStep(1);
    setPhone('');
    setName('');
    setOtp('');
  };

  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-dark/80 backdrop-blur-sm" onClick={() => setIsProfileOpen(false)}></div>
      <div className="relative w-full max-w-md bg-cream border-brutal brutal-shadow p-6 -rotate-1 text-dark animate-in zoom-in-95 duration-200">
        <div className="flex justify-between items-center mb-6 border-b-4 border-dark pb-4">
          <h3 className="text-3xl font-black flex items-center gap-2">
            {loginStep === 4 ? <User /> : <Phone />} 
            {loginStep === 4 ? 'Profil Saya' : 'Login / Daftar'}
          </h3>
          <button onClick={() => setIsProfileOpen(false)} className="p-2 border-2 border-dark hover:bg-brick hover:text-white brutal-shadow bg-white transition-colors">
            <X size={24} />
          </button>
        </div>
        
        <div className="min-h-[250px] flex flex-col justify-center">
          {error && (
            <div className="bg-brick text-cream p-3 font-bold mb-4 border-2 border-dark text-sm animate-bounce">
              {error}
            </div>
          )}

          {/* STEP 1: WhatsApp Input */}
          {loginStep === 1 && (
            <form onSubmit={handlePhoneSubmit} className="space-y-4 animate-in slide-in-from-right fade-in duration-300">
              <p className="font-bold opacity-80 mb-2">Masukkan nomor WhatsApp Anda untuk melanjutkan.</p>
              <div>
                <label className="block font-bold mb-2">Nomor WhatsApp</label>
                <input 
                  type="tel" 
                  value={phone}
                  onChange={e => setPhone(e.target.value)}
                  className="w-full p-4 border-2 border-dark bg-white focus:outline-none focus:ring-4 focus:ring-mustard brutal-shadow text-xl font-bold tracking-wider"
                  placeholder="08123456789"
                  disabled={isLoading}
                  autoFocus
                />
              </div>
              <button 
                type="submit" 
                disabled={isLoading}
                className="w-full py-4 bg-olive text-cream border-2 border-dark brutal-shadow font-bold text-lg hover:bg-dark transition-colors flex justify-center items-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {isLoading ? <Loader2 className="animate-spin" /> : 'Kirim OTP'}
              </button>
            </form>
          )}

          {/* STEP 2: OTP Input */}
          {loginStep === 2 && (
            <form onSubmit={handleOtpSubmit} className="space-y-4 animate-in slide-in-from-right fade-in duration-300">
              <div className="bg-mustard p-3 border-2 border-dark mb-4 text-sm font-bold">
                <p>Simulasi: Kami telah "mengirimkan" kode OTP ke WhatsApp <span className="underline">{phone}</span>.</p>
                <p className="mt-1 font-hand text-brick text-lg">Gunakan kode rahasia: 1234</p>
              </div>
              <div>
                <label className="block font-bold mb-2 flex items-center gap-2"><KeyRound size={18} /> Kode OTP (4 Digit)</label>
                <input 
                  type="text" 
                  maxLength={4}
                  value={otp}
                  onChange={e => setOtp(e.target.value.replace(/\D/g, ''))}
                  className="w-full p-4 border-2 border-dark bg-white focus:outline-none focus:ring-4 focus:ring-mustard brutal-shadow text-3xl font-black tracking-[1em] text-center"
                  placeholder="••••"
                  disabled={isLoading}
                  autoFocus
                />
              </div>
              <div className="flex gap-4">
                <button 
                  type="button" 
                  onClick={() => { setLoginStep(1); setOtp(''); }}
                  disabled={isLoading}
                  className="px-6 py-4 bg-white border-2 border-dark brutal-shadow font-bold hover:bg-cream disabled:opacity-70"
                >
                  Batal
                </button>
                <button 
                  type="submit" 
                  disabled={isLoading || otp.length !== 4}
                  className="flex-1 py-4 bg-olive text-cream border-2 border-dark brutal-shadow font-bold text-lg hover:bg-dark transition-colors flex justify-center items-center gap-2 disabled:opacity-70"
                >
                  {isLoading ? <Loader2 className="animate-spin" /> : 'Verifikasi'}
                </button>
              </div>
            </form>
          )}

          {/* STEP 3: Name Input (New User) */}
          {loginStep === 3 && (
            <form onSubmit={handleNameSubmit} className="space-y-4 animate-in slide-in-from-right fade-in duration-300">
              <div className="bg-mustard p-3 border-2 border-dark mb-4 text-sm font-bold">
                <p>Selamat datang! Kelihatannya Anda baru di sini. Siapa nama Anda?</p>
              </div>
              <div>
                <label className="block font-bold mb-2">Nama Lengkap / Panggilan</label>
                <input 
                  type="text" 
                  value={name}
                  onChange={e => setName(e.target.value)}
                  className="w-full p-4 border-2 border-dark bg-white focus:outline-none focus:ring-4 focus:ring-mustard brutal-shadow text-xl font-bold"
                  placeholder="Cth: Mama Rosa"
                  autoFocus
                />
              </div>
              <button 
                type="submit" 
                className="w-full py-4 bg-brick text-cream border-2 border-dark brutal-shadow font-bold text-lg hover:bg-dark transition-colors flex justify-center items-center gap-2"
              >
                Simpan & Selesai
              </button>
            </form>
          )}

          {/* STEP 4: Logged In (Profile View) */}
          {loginStep === 4 && (
            <div className="space-y-6 animate-in zoom-in fade-in duration-300">
              <div className="bg-cream border-2 border-dark brutal-shadow p-6 text-center">
                <div className="w-20 h-20 bg-mustard border-4 border-dark rounded-full mx-auto mb-4 flex items-center justify-center rotate-3">
                  <span className="text-3xl font-black">{name.charAt(0).toUpperCase()}</span>
                </div>
                <h4 className="text-2xl font-black mb-1">{name}</h4>
                <p className="font-mono bg-white inline-block px-3 py-1 border border-dark text-sm">{phone}</p>
              </div>
              
              <div className="flex flex-col gap-3">
                <button 
                  onClick={() => setIsProfileOpen(false)}
                  className="w-full py-4 bg-olive text-cream border-2 border-dark brutal-shadow font-bold text-lg hover:bg-dark transition-colors"
                >
                  Tutup
                </button>
                <button 
                  onClick={handleLogout}
                  className="w-full py-3 bg-white text-brick border-2 border-dark brutal-shadow font-bold hover:bg-cream transition-colors flex justify-center items-center gap-2"
                >
                  <LogOut size={18} /> Keluar Akun
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProfileModal;
