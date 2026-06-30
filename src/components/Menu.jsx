import React, { useState, useMemo } from 'react';
import { useAppStore } from '../CartContext';
import { ShoppingCart } from 'lucide-react';

// Helper: Generate tanggal dinamis 7 hari ke depan mulai besok
function generateDynamicDates() {
  const DAYS_ID = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
  const MONTHS_ID = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
  
  const dates = [];
  for (let i = 1; i <= 7; i++) {
    const d = new Date();
    d.setDate(d.getDate() + i);
    dates.push({
      day: DAYS_ID[d.getDay()],
      date: d.getDate(),
      month: MONTHS_ID[d.getMonth()],
      year: d.getFullYear(),
      // dayIndex untuk mapping ke menuData (0=Senin...6=Minggu)
      dayIndex: d.getDay() === 0 ? 6 : d.getDay() - 1,
      fullLabel: `${d.getDate()} ${MONTHS_ID[d.getMonth()]} ${d.getFullYear()}`
    });
  }
  return dates;
}

const Menu = () => {
  const { openCustomizer, setIsCustomBoxOpen, menuData, specialMenus } = useAppStore();
  const [activeDate, setActiveDate] = useState(0);
  const [viewMode, setViewMode] = useState('harian');

  // Calendar State
  const [currentMonthDate, setCurrentMonthDate] = useState(new Date());

  const handlePrevMonth = () => {
    setCurrentMonthDate(prev => {
      const d = new Date(prev);
      d.setMonth(d.getMonth() - 1);
      return d;
    });
  };

  const handleNextMonth = () => {
    setCurrentMonthDate(prev => {
      const d = new Date(prev);
      d.setMonth(d.getMonth() + 1);
      return d;
    });
  };

  // Memoize dates agar tidak dihitung ulang setiap render
  const DATES = useMemo(() => generateDynamicDates(), []);
  
  const monthDays = useMemo(() => {
    const MONTHS_ID = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
    
    const year = currentMonthDate.getFullYear();
    const month = currentMonthDate.getMonth();
    
    const firstDayOfMonth = new Date(year, month, 1);
    const startOffset = firstDayOfMonth.getDay() === 0 ? 6 : firstDayOfMonth.getDay() - 1;
    
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    
    const today = new Date();
    today.setHours(0,0,0,0);
    
    const dates = [];
    for (let e = 0; e < startOffset; e++) {
      dates.push({ empty: true });
    }
    
    for (let i = 1; i <= daysInMonth; i++) {
      const d = new Date(year, month, i);
      const isPast = d < today;
      dates.push({
        date: d.getDate(),
        dayIndex: d.getDay() === 0 ? 6 : d.getDay() - 1,
        fullLabel: `${d.getDate()} ${MONTHS_ID[d.getMonth()]} ${d.getFullYear()}`,
        isPast
      });
    }
    return dates;
  }, [currentMonthDate]);

  const MONTHS_ID_FULL = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
  const monthLabel = `${MONTHS_ID_FULL[currentMonthDate.getMonth()]} ${currentMonthDate.getFullYear()}`;

  const currentDayIndex = DATES[activeDate]?.dayIndex ?? 0;
  const activePackages = menuData[currentDayIndex] || [];

  return (
    <section className="py-20 px-4 max-w-7xl mx-auto" id="menu">
      <div className="flex flex-row justify-center items-stretch mb-12 border-b-8 border-dark pb-6 gap-2 sm:gap-4 md:gap-8 w-full">
        <button 
          onClick={() => setViewMode('harian')}
          className={`flex-1 text-dark py-3 px-1 md:px-12 md:py-6 border-2 border-dark brutal-shadow transition-transform font-black text-xs sm:text-xl md:text-3xl leading-tight ${viewMode === 'harian' ? 'bg-mustard rotate-1 hover:-rotate-1' : 'bg-white -rotate-1 hover:rotate-1 hover:bg-cream'}`}
        >
          Menu Harian
        </button>
        <button 
          onClick={() => setViewMode('mingguan')}
          className={`flex-1 text-dark py-3 px-1 md:px-12 md:py-6 border-2 border-dark brutal-shadow transition-transform font-black text-xs sm:text-xl md:text-3xl leading-tight ${viewMode === 'mingguan' ? 'bg-mustard rotate-1 hover:-rotate-1' : 'bg-white -rotate-1 hover:rotate-1 hover:bg-cream'}`}
        >
          Kalender Menu
        </button>
        <button 
          onClick={() => setIsCustomBoxOpen(true)}
          className="flex-1 bg-brick text-cream py-3 px-1 md:px-12 md:py-6 border-2 border-dark brutal-shadow rotate-1 hover:-rotate-1 transition-transform font-black text-xs sm:text-xl md:text-3xl leading-tight"
        >
          Rakit Ricebox
        </button>
      </div>

      {viewMode === 'harian' ? (
        <div className="animate-in fade-in duration-500">
          <div className="flex gap-6 md:gap-8 overflow-x-auto pb-8 pt-4 px-4 -mx-4 sm:mx-0 sm:px-0 scrollbar-hide snap-x">
            {DATES.map((d, i) => {
              const dayMenus = menuData[d.dayIndex] || [];
              const pkg = dayMenus[0]; // Hanya ambil 1 menu pertama per harinya
              if (!pkg) return null;
              return (
                <div key={i} className={`w-[75vw] max-w-[260px] sm:max-w-none sm:w-[280px] md:w-[320px] shrink-0 snap-center brutal-card flex flex-col ${i % 2 === 0 ? '-rotate-1 hover:rotate-0' : 'rotate-1 hover:-rotate-1'} transition-transform`}>
                  {/* Date Header inside the card */}
                  <div className="bg-mustard p-2 md:p-3 border-b-4 border-dark -mx-6 -mt-6 mb-0 text-center font-black flex justify-between items-center">
                    <span className="text-lg md:text-xl uppercase tracking-tighter">{d.day}</span>
                    <span className="bg-white px-2 py-1 md:px-3 md:py-1 border-2 border-dark text-xs md:text-sm brutal-shadow-sm rotate-2">{d.date} {d.month}</span>
                  </div>
                  
                  {/* Image */}
                  <div className="h-32 md:h-48 border-b-4 border-dark -mx-6 mb-4 overflow-hidden bg-cream">
                    <img src={pkg.image} alt={pkg.name} className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500" />
                  </div>
                  
                  <h3 className="text-xl md:text-2xl font-bold mb-1 md:mb-2 leading-tight flex-1">{pkg.name}</h3>
                  <p className="font-hand text-lg md:text-xl text-brick mb-2">Rp {pkg.basePrice.toLocaleString('id-ID')}</p>
                  <p className="mb-4 md:mb-6 opacity-80 text-xs md:text-sm min-h-[40px] line-clamp-2">
                    {pkg.defaultItems.map(item => item.name).join(', ')}
                  </p>
                  
                  <button 
                    onClick={() => openCustomizer({ ...pkg, selectedDate: d.fullLabel })}
                    className="w-full mt-auto py-3 md:py-4 bg-dark text-cream border-2 border-dark brutal-shadow font-bold flex items-center justify-center gap-2 hover:bg-brick hover:text-white transition-colors text-sm md:text-base"
                  >
                    <ShoppingCart size={18} className="md:w-[20px] md:h-[20px]" />
                    Atur Pesanan
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        <div className="animate-in fade-in zoom-in-95 duration-500">
          {/* Header Bulan & Tahun */}
          <div className="flex flex-col sm:flex-row justify-between items-center mb-6 gap-4">
            <h3 className="text-4xl md:text-5xl font-black uppercase tracking-tighter -rotate-1" style={{ WebkitTextStroke: '1px black' }}>
              <span className="text-cream bg-dark px-2">Kalender</span> Menu
            </h3>
            <div className="flex items-center gap-2 md:gap-4 bg-white border-4 border-dark p-2 brutal-shadow rotate-1">
              <button onClick={handlePrevMonth} className="px-4 py-2 bg-mustard border-2 border-dark font-black hover:bg-olive hover:text-cream transition-colors brutal-shadow-sm">&lt; Prev</button>
              <span className="font-black text-xl md:text-2xl uppercase min-w-[150px] text-center">{monthLabel}</span>
              <button onClick={handleNextMonth} className="px-4 py-2 bg-mustard border-2 border-dark font-black hover:bg-olive hover:text-cream transition-colors brutal-shadow-sm">Next &gt;</button>
            </div>
          </div>

          <div className="overflow-x-auto pb-4 -mx-4 px-4 sm:mx-0 sm:px-0">
            <div className="min-w-[800px]">
              {/* Header Hari */}
              <div className="grid grid-cols-7 gap-2 md:gap-4 mb-2 md:mb-4">
                {['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu', 'Minggu'].map(day => (
                  <div key={day} className="bg-olive text-cream font-black text-center py-2 text-sm md:text-lg border-2 border-dark rotate-1">{day}</div>
                ))}
              </div>
              {/* Grid Kalender */}
              <div className="grid grid-cols-7 gap-2 md:gap-4">
                {monthDays.map((day, idx) => {
                  if (day.empty) {
                    return <div key={`empty-${idx}`} className="min-h-[120px] md:min-h-[150px]"></div>;
                  }
                  
                  // Cek apakah ada menu spesial untuk tanggal ini, jika tidak ada gunakan menu harian reguler
                  const isSpecial = specialMenus && specialMenus[day.fullLabel];
                  const dayMenus = isSpecial ? specialMenus[day.fullLabel] : (menuData[day.dayIndex] || []);
                  
                  return (
                    <div key={idx} className={`bg-white border-2 border-dark brutal-shadow p-2 md:p-3 min-h-[120px] md:min-h-[150px] flex flex-col hover:-translate-y-1 transition-transform ${isSpecial ? 'bg-mustard/30 border-brick' : ''} ${day.isPast ? 'opacity-50 grayscale bg-gray-100' : ''}`}>
                      <div className="flex justify-between items-start mb-1 md:mb-2">
                        <span className="font-black text-xl md:text-3xl text-brick leading-none">{day.date}</span>
                        {isSpecial && <span className="text-[10px] bg-brick text-white px-1 font-bold rotate-2 brutal-shadow-sm">Spesial</span>}
                      </div>
                      <div className="flex flex-col gap-1 overflow-hidden">
                        {dayMenus.map((m, mIdx) => (
                          <button 
                            key={mIdx} 
                            disabled={day.isPast}
                            onClick={() => openCustomizer({ ...m, selectedDate: day.fullLabel })}
                            className={`text-left text-xs md:text-sm font-bold leading-tight px-1 py-1 border-2 border-transparent transition-colors ${day.isPast ? 'opacity-50 cursor-not-allowed' : 'opacity-80 hover:opacity-100 hover:bg-mustard hover:text-dark hover:border-dark cursor-pointer'}`}
                            title={day.isPast ? "Tanggal sudah berlalu" : `Pilih ${m.name} untuk dipesan`}
                          >
                            + {m.name}
                          </button>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Menu;
