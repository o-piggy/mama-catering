import React, { useState } from 'react';
import { useAppStore } from '../CartContext';
import { Package, Utensils, Calendar, Settings, Save, Plus, Trash2, X, ChefHat } from 'lucide-react';

const AdminDashboard = () => {
  const { orders, updateOrderStatus, menuData, updateMenuInfo, addNewMenu, removeMenu, riceboxOptions, addRiceboxOption, removeRiceboxOption, specialMenus, addSpecialMenu, removeSpecialMenu, updateSpecialMenu, isApiConnected } = useAppStore();
  const [activeTab, setActiveTab] = useState('orders');

  // Edit menu state
  const [editingMenu, setEditingMenu] = useState(null);
  // Add new menu state
  const [addingForDay, setAddingForDay] = useState(null);
  const [newMenu, setNewMenu] = useState({ name: '', basePrice: 0, image: '/images/menu_img_1.jpg' });
  // Add ricebox option state
  const [addingRicebox, setAddingRicebox] = useState(null); // category string
  const [newRicebox, setNewRicebox] = useState({ name: '', price: 0 });
  // Add special menu state
  const [addingSpecialDate, setAddingSpecialDate] = useState('');
  const [editingSpecialMenuId, setEditingSpecialMenuId] = useState(null);
  const [newSpecialMenu, setNewSpecialMenu] = useState({ name: '', basePrice: 0, image: '/images/menu_img_1.jpg' });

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

  // Full Month Calendar Logic
  const monthDays = React.useMemo(() => {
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

  // Process Kitchen Schedule Data
  const kitchenSchedule = {};
  orders.forEach(order => {
    if (order.status === 'Selesai') return;
    order.items.forEach(item => {
      const date = item.selectedDate || 'Tanpa Tanggal';
      if (!kitchenSchedule[date]) kitchenSchedule[date] = [];
      const existingItem = kitchenSchedule[date].find(i => 
        i.name === item.name && 
        JSON.stringify(i.removedItems) === JSON.stringify(item.removedItems) &&
        JSON.stringify(i.addedAddons) === JSON.stringify(item.addedAddons)
      );
      if (existingItem) {
        existingItem.pax += item.pax;
      } else {
        kitchenSchedule[date].push({
          name: item.name, pax: item.pax,
          removedItems: item.removedItems, addedAddons: item.addedAddons,
          isCustom: item.isCustom, customSelections: item.customSelections
        });
      }
    });
  });
  const sortedDates = Object.keys(kitchenSchedule).sort();

  const handleSaveMenu = () => {
    if (editingMenu) {
      updateMenuInfo(editingMenu.dayIndex, editingMenu.pkgIndex, editingMenu.name, editingMenu.price);
      setEditingMenu(null);
    }
  };

  const handleAddMenu = () => {
    if (addingForDay !== null && newMenu.name && newMenu.basePrice > 0) {
      addNewMenu(addingForDay, {
        name: newMenu.name,
        basePrice: Number(newMenu.basePrice),
        image: newMenu.image || '/images/menu_img_1.jpg',
        defaultItems: [{ id: 'd1', name: 'Nasi Putih', removable: false, price: 0 }],
        addons: []
      });
      setAddingForDay(null);
      setNewMenu({ name: '', basePrice: 0, image: '/images/menu_img_1.jpg' });
    }
  };

  const handleAddSpecialMenu = () => {
    if (addingSpecialDate && newSpecialMenu.name && newSpecialMenu.basePrice > 0) {
      if (editingSpecialMenuId) {
        updateSpecialMenu(addingSpecialDate, editingSpecialMenuId, {
          name: newSpecialMenu.name,
          basePrice: Number(newSpecialMenu.basePrice),
          image: newSpecialMenu.image || '/images/menu_img_1.jpg'
        });
      } else {
        addSpecialMenu(addingSpecialDate, {
          id: 'special_' + Date.now() + Math.random().toString(36).substring(2, 9),
          name: newSpecialMenu.name,
          basePrice: Number(newSpecialMenu.basePrice),
          image: newSpecialMenu.image || '/images/menu_img_1.jpg',
          defaultItems: [{ id: 'ds1', name: 'Menu Spesial', removable: false, price: 0 }],
          addons: []
        });
      }
      setEditingSpecialMenuId(null);
      setNewSpecialMenu({ name: '', basePrice: 0, image: '/images/menu_img_1.jpg' });
    }
  };

  const handleAddRicebox = () => {
    if (addingRicebox && newRicebox.name && newRicebox.price > 0) {
      addRiceboxOption(addingRicebox, newRicebox.name, Number(newRicebox.price));
      setAddingRicebox(null);
      setNewRicebox({ name: '', price: 0 });
    }
  };

  const DAYS = ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu', 'Minggu'];
  const CATEGORY_LABELS = { carbo: 'Karbohidrat', protein: 'Protein', serat: 'Sayur & Serat', buah: 'Buah Segar' };

  // Stats
  const totalOrders = orders.length;
  const activeOrders = orders.filter(o => o.status !== 'Selesai').length;
  const totalRevenue = orders.reduce((acc, o) => acc + (o.totalPrice || 0), 0);

  return (
    <div className="min-h-screen bg-[#f4f0e6] font-sans">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="p-6 flex flex-col md:flex-row justify-between items-center bg-dark text-cream gap-4">
          <div className="flex items-center gap-3">
            <ShieldIcon />
            <div>
              <h2 className="text-2xl md:text-4xl font-black uppercase tracking-tighter">Admin Dashboard</h2>
              <div className="flex items-center gap-2 text-sm mt-1">
                <span className={`w-2 h-2 rounded-full ${isApiConnected ? 'bg-green-400' : 'bg-red-400'}`}></span>
                {isApiConnected ? 'API Terhubung' : 'Mode Lokal (localStorage)'}
              </div>
            </div>
          </div>
          <button onClick={() => { window.location.hash = ''; }} className="font-bold underline hover:text-mustard text-lg bg-transparent border-none cursor-pointer text-cream">← Kembali ke Website</button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-4 md:p-6">
          <div className="bg-white border-2 border-dark brutal-shadow p-4 text-center">
            <div className="text-4xl font-black text-brick">{totalOrders}</div>
            <div className="font-bold text-sm">Total Pesanan</div>
          </div>
          <div className="bg-white border-2 border-dark brutal-shadow p-4 text-center">
            <div className="text-4xl font-black text-olive">{activeOrders}</div>
            <div className="font-bold text-sm">Pesanan Aktif</div>
          </div>
          <div className="bg-white border-2 border-dark brutal-shadow p-4 text-center">
            <div className="text-2xl font-black text-dark">Rp {totalRevenue.toLocaleString('id-ID')}</div>
            <div className="font-bold text-sm">Total Pendapatan</div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex flex-col sm:flex-row border-y-4 border-dark bg-white mx-4 md:mx-6">
          {[
            { key: 'orders', label: 'Pesanan', icon: <Package size={18} />, color: 'bg-mustard' },
            { key: 'kitchen', label: 'Dapur', icon: <Utensils size={18} />, color: 'bg-olive text-cream' },
            { key: 'menu', label: 'Menu', icon: <Settings size={18} />, color: 'bg-brick text-cream' },
            { key: 'ricebox', label: 'Ricebox', icon: <ChefHat size={18} />, color: 'bg-dark text-cream' },
          ].map(tab => (
            <button 
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`flex-1 p-3 md:p-4 font-bold text-sm md:text-lg flex justify-center items-center gap-2 border-b-2 sm:border-b-0 sm:border-r-2 last:border-r-0 border-dark transition-colors ${activeTab === tab.key ? tab.color : 'hover:bg-cream'}`}
            >
              {tab.icon} {tab.label}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="p-4 md:p-6">

          {/* ==================== TAB: PESANAN ==================== */}
          {activeTab === 'orders' && (
            <div className="space-y-6">
              <h3 className="text-2xl font-black mb-4 border-b-4 border-dark inline-block">Semua Pesanan</h3>
              {orders.length === 0 ? (
                <div className="text-center py-20 opacity-50 font-hand text-2xl bg-white border-2 border-dark">Belum ada pesanan masuk.</div>
              ) : (
                orders.map(order => (
                  <div key={order.id} className="bg-white border-2 border-dark brutal-shadow p-4 md:p-6">
                    <div className="flex flex-col md:flex-row justify-between gap-4 border-b-2 border-dark pb-4 mb-4">
                      <div>
                        <div className="flex items-center gap-2 mb-1 flex-wrap">
                          <span className="font-black text-xl">{order.id}</span>
                          <span className="text-xs bg-dark text-cream px-2 py-1 font-bold">{new Date(order.date).toLocaleDateString('id-ID')}</span>
                        </div>
                        <h4 className="font-bold text-lg">{order.customerInfo.name}</h4>
                        <p className="text-sm opacity-80">{order.customerInfo.whatsapp} &bull; {order.customerInfo.address}</p>
                      </div>
                      <div className="flex flex-col items-start md:items-end gap-2">
                        <div className="font-black text-2xl text-brick">Rp {order.totalPrice.toLocaleString('id-ID')}</div>
                        <select 
                          value={order.status}
                          onChange={(e) => updateOrderStatus(order.id, e.target.value)}
                          className="p-2 border-2 border-dark font-bold bg-mustard brutal-shadow-sm focus:outline-none cursor-pointer"
                        >
                          <option value="Menunggu">⏳ Menunggu</option>
                          <option value="Diproses">🔥 Diproses</option>
                          <option value="Dikirim">🚚 Dikirim</option>
                          <option value="Selesai">✅ Selesai</option>
                        </select>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <h5 className="font-bold border-b border-dark/20 pb-1 mb-2">Item Pesanan:</h5>
                      {order.items.map((item, idx) => (
                        <div key={idx} className="flex justify-between text-sm md:text-base border-l-4 border-mustard pl-3">
                          <div>
                            <span className="font-bold">{item.pax}x {item.name}</span>
                            <span className="text-olive text-xs font-bold ml-2">📅 {item.selectedDate}</span>
                            <div className="text-xs opacity-70 mt-1">
                              {item.removedItems?.length > 0 && <div>Tanpa: {item.removedItems.join(', ')}</div>}
                              {item.addedAddons?.length > 0 && <div>Ekstra: {item.addedAddons.join(', ')}</div>}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))
              )}
            </div>
          )}

          {/* ==================== TAB: DAPUR ==================== */}
          {activeTab === 'kitchen' && (
            <div className="space-y-8">
              <h3 className="text-2xl font-black mb-2 border-b-4 border-dark inline-block">Jadwal Dapur</h3>
              <p className="mb-6 opacity-70 italic font-bold">Total porsi yang harus dimasak berdasarkan hari pengiriman.</p>
              {sortedDates.length === 0 ? (
                <div className="text-center py-20 opacity-50 font-hand text-2xl bg-white border-2 border-dark">Tidak ada jadwal masak aktif.</div>
              ) : (
                sortedDates.map(date => (
                  <div key={date} className="bg-white border-2 border-dark brutal-shadow overflow-hidden">
                    <div className="bg-dark text-cream p-3 md:p-4 flex items-center gap-3">
                      <Calendar className="text-mustard" />
                      <h3 className="font-black text-xl md:text-2xl uppercase">{date}</h3>
                    </div>
                    <div className="p-4 md:p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                      {kitchenSchedule[date].map((item, idx) => (
                        <div key={idx} className="border-2 border-dark p-4 bg-cream brutal-shadow-sm">
                          <div className="flex justify-between items-start mb-3 border-b-2 border-dark pb-3">
                            <h4 className="font-bold text-xl leading-tight pr-2">{item.name}</h4>
                            <span className="bg-brick text-cream font-black px-3 py-1 text-xl brutal-shadow-sm rotate-2 shrink-0">{item.pax} Porsi</span>
                          </div>
                          <div className="text-base space-y-2 font-bold">
                            {item.isCustom ? (
                              <>
                                {item.customSelections?.carbo && <div>Karbo: {item.customSelections.carbo.name}</div>}
                                {item.customSelections?.protein && <div>Protein: {item.customSelections.protein.name}</div>}
                                {item.customSelections?.serat && <div>Serat: {item.customSelections.serat.name}</div>}
                                {item.customSelections?.buah && <div>Pelengkap: {item.customSelections.buah.name}</div>}
                              </>
                            ) : (
                              <>
                                {item.removedItems?.length > 0 && <div className="text-brick">Tanpa: {item.removedItems.join(', ')}</div>}
                                {item.addedAddons?.length > 0 && <div className="text-olive">Ekstra: {item.addedAddons.join(', ')}</div>}
                                {(!item.removedItems?.length && !item.addedAddons?.length) && <div className="opacity-60 font-hand text-xl">Masak Standar</div>}
                              </>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))
              )}
            </div>
          )}

          {/* ==================== TAB: MANAJEMEN MENU ==================== */}
          {activeTab === 'menu' && (
            <div className="space-y-12">
              
              {/* Bagian: Menu Bulanan Spesial */}
              <div className="space-y-4">
                <div className="flex flex-col sm:flex-row justify-between items-center mb-2 gap-4">
                  <div>
                    <h3 className="text-2xl font-black border-b-4 border-dark inline-block text-brick">Kalender Menu Bulanan</h3>
                    <p className="mt-2 opacity-70 font-bold">Tetapkan menu khusus untuk tanggal tertentu. Menu ini akan menimpa menu harian reguler.</p>
                  </div>
                  <div className="flex items-center gap-4 bg-white border-2 border-dark p-2 brutal-shadow-sm">
                    <button onClick={handlePrevMonth} className="p-2 hover:bg-mustard border-2 border-transparent hover:border-dark transition-colors font-bold">&lt; Prev</button>
                    <span className="font-black text-xl uppercase min-w-[150px] text-center">{monthLabel}</span>
                    <button onClick={handleNextMonth} className="p-2 hover:bg-mustard border-2 border-transparent hover:border-dark transition-colors font-bold">Next &gt;</button>
                  </div>
                </div>
                
                {/* Form Tambah Menu Spesial */}
                {addingSpecialDate && (
                  <div className="bg-mustard border-2 border-dark brutal-shadow p-4 md:p-6 mb-8 relative animate-in fade-in zoom-in-95 duration-200">
                    <button onClick={() => { setAddingSpecialDate(''); setEditingSpecialMenuId(null); }} className="absolute top-2 right-2 hover:text-white p-1 bg-dark text-cream font-bold border-2 border-dark"><X size={16} /></button>
                    <h4 className="font-black text-xl mb-4 border-b-2 border-dark/20 pb-2">Manajemen Menu: {addingSpecialDate}</h4>
                    
                    {/* List Existing Special Menus */}
                    {specialMenus && specialMenus[addingSpecialDate] && specialMenus[addingSpecialDate].length > 0 && (
                      <div className="mb-6 space-y-2">
                        <p className="text-sm font-bold opacity-80">Daftar Menu Spesial di tanggal ini:</p>
                        {specialMenus[addingSpecialDate].map((m) => (
                          <div key={m.id} className="flex justify-between items-center bg-white border-2 border-dark p-2 flex-wrap gap-2">
                            <div className="flex items-center gap-2">
                              <span className="font-black">{m.name}</span>
                              <span className="font-bold text-brick text-sm">Rp {m.basePrice.toLocaleString('id-ID')}</span>
                            </div>
                            <div className="flex gap-2">
                              <button 
                                onClick={() => {
                                  setEditingSpecialMenuId(m.id);
                                  setNewSpecialMenu({ name: m.name, basePrice: m.basePrice, image: m.image || '/images/menu_img_1.jpg' });
                                }}
                                className="px-3 py-1 bg-olive text-cream text-xs font-bold border-2 border-dark hover:bg-dark transition-colors"
                              >
                                Edit
                              </button>
                              <button 
                                onClick={() => removeSpecialMenu(addingSpecialDate, m.id)}
                                className="px-3 py-1 bg-brick text-cream text-xs font-bold border-2 border-dark hover:bg-dark transition-colors"
                              >
                                Hapus
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Form Input */}
                    <div className="bg-white border-2 border-dark p-4">
                      <h5 className="font-bold text-sm mb-3 uppercase flex items-center gap-2">
                        {editingSpecialMenuId ? <><Settings size={16}/> Edit Menu Spesial</> : <><Plus size={16}/> Tambah Menu Baru</>}
                      </h5>
                      <div className="flex flex-col sm:flex-row gap-4 mb-2">
                        <div className="flex-1">
                          <label className="text-xs font-bold uppercase mb-1 block">Nama Menu</label>
                          <input type="text" placeholder="Contoh: Nasi Tumpeng" value={newSpecialMenu.name} onChange={e => setNewSpecialMenu({...newSpecialMenu, name: e.target.value})} className="w-full p-2 border-2 border-dark font-bold focus:outline-none" />
                        </div>
                        <div className="flex-1">
                          <label className="text-xs font-bold uppercase mb-1 block">Harga Dasar (Rp)</label>
                          <input type="number" placeholder="Harga" value={newSpecialMenu.basePrice || ''} onChange={e => setNewSpecialMenu({...newSpecialMenu, basePrice: e.target.value})} className="w-full p-2 border-2 border-dark font-bold focus:outline-none" />
                        </div>
                        <div className="flex items-end gap-2 mt-2 sm:mt-0">
                          <button onClick={handleAddSpecialMenu} className="bg-dark text-cream px-6 py-2 border-2 border-dark font-bold hover:bg-olive transition-colors h-[44px] whitespace-nowrap">Simpan</button>
                          {editingSpecialMenuId && (
                            <button onClick={() => { setEditingSpecialMenuId(null); setNewSpecialMenu({ name: '', basePrice: 0, image: '/images/menu_img_1.jpg' }); }} className="bg-brick text-cream px-4 py-2 border-2 border-dark font-bold hover:bg-dark transition-colors h-[44px]">Batal</button>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Grid Kalender */}
                <div className="grid grid-cols-7 gap-1 md:gap-2 mb-8">
                  {/* Header Hari */}
                  {['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu', 'Minggu'].map(hari => (
                    <div key={hari} className="bg-olive text-cream font-black text-center py-2 text-xs md:text-sm border-2 border-dark truncate px-1">
                      {hari}
                    </div>
                  ))}
                  
                  {monthDays.map((day, idx) => {
                    if (day.empty) {
                      return <div key={`empty-${idx}`} className="min-h-[120px]"></div>;
                    }
                    
                    const isSpecial = specialMenus && specialMenus[day.fullLabel];
                    const dayMenus = isSpecial ? specialMenus[day.fullLabel] : (menuData[day.dayIndex] || []);
                    const isAddingHere = addingSpecialDate === day.fullLabel;
                    
                    return (
                      <div 
                        key={idx} 
                        className={`border-2 border-dark p-1 md:p-2 flex flex-col transition-all cursor-pointer min-h-[100px] md:min-h-[130px] hover:-translate-y-1 ${isSpecial ? 'bg-mustard/30 border-brick' : 'bg-white hover:bg-cream'} ${isAddingHere ? 'ring-4 ring-dark z-10' : ''} ${day.isPast ? 'opacity-50 grayscale bg-gray-100 hover:bg-gray-100 cursor-not-allowed' : ''}`}
                        onClick={() => {
                          if (day.isPast) return; // Optional: prevent editing past menus
                          setAddingSpecialDate(day.fullLabel);
                          setEditingSpecialMenuId(null);
                          setNewSpecialMenu({ name: '', basePrice: 0, image: '/images/menu_img_1.jpg' });
                          window.scrollTo({ top: 300, behavior: 'smooth' });
                        }}
                      >
                        <div className="flex justify-between items-start mb-1 flex-wrap gap-1">
                          <span className="font-black text-lg md:text-2xl text-brick leading-none">{day.date}</span>
                          {isSpecial && <span className="text-[8px] md:text-[10px] bg-brick text-white px-1 font-bold rotate-2 brutal-shadow-sm">Spesial</span>}
                        </div>
                        <div className="flex flex-col gap-1 overflow-hidden flex-1">
                          {dayMenus.map((m, mIdx) => (
                            <div key={mIdx} className="text-left text-[10px] md:text-xs font-bold leading-tight opacity-80 mt-1 line-clamp-2" title={m.name}>
                              + {m.name}
                            </div>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Bagian: Menu Harian */}
              <div className="space-y-4">
                <h3 className="text-2xl font-black mb-2 border-b-4 border-dark inline-block">Manajemen Menu Harian Reguler</h3>
                <p className="mb-6 opacity-70 font-bold">Menu yang berulang setiap minggu berdasarkan hari. Klik menu untuk mengedit.</p>
                
                <div className="space-y-8">
                {menuData.map((dayMenus, dIndex) => (
                  <div key={dIndex} className="bg-white border-2 border-dark brutal-shadow overflow-hidden">
                    <div className="bg-olive text-cream p-3 flex justify-between items-center">
                      <h4 className="text-xl font-black">{DAYS[dIndex]}</h4>
                      <button 
                        onClick={() => { setAddingForDay(dIndex); setNewMenu({ name: '', basePrice: 0, image: '/images/menu_img_1.jpg' }); }}
                        className="bg-mustard text-dark px-3 py-1 border-2 border-dark font-bold flex items-center gap-1 hover:bg-cream transition-colors text-sm"
                      >
                        <Plus size={14} /> Tambah Menu
                      </button>
                    </div>
                    
                    <div className="p-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                      {dayMenus.map((pkg, pIndex) => {
                        const isEditing = editingMenu && editingMenu.dayIndex === dIndex && editingMenu.pkgIndex === pIndex;
                        return (
                          <div key={pIndex} className={`p-4 border-2 border-dark transition-all ${isEditing ? 'bg-mustard brutal-shadow -rotate-1' : 'bg-cream hover:bg-white'}`}>
                            {isEditing ? (
                              <div className="space-y-3">
                                <div>
                                  <label className="text-xs font-bold uppercase mb-1 block">Nama Menu</label>
                                  <input type="text" value={editingMenu.name}
                                    onChange={e => setEditingMenu({...editingMenu, name: e.target.value})}
                                    className="w-full p-2 border-2 border-dark focus:outline-none font-bold" />
                                </div>
                                <div>
                                  <label className="text-xs font-bold uppercase mb-1 block">Harga Dasar (Rp)</label>
                                  <input type="number" value={editingMenu.price}
                                    onChange={e => setEditingMenu({...editingMenu, price: e.target.value})}
                                    className="w-full p-2 border-2 border-dark focus:outline-none font-bold" />
                                </div>
                                <div className="flex gap-2 pt-2">
                                  <button onClick={handleSaveMenu} className="flex-1 bg-dark text-cream py-2 font-bold flex justify-center items-center gap-2 hover:bg-olive transition-colors border-2 border-dark">
                                    <Save size={16} /> Simpan
                                  </button>
                                  <button onClick={() => setEditingMenu(null)} className="px-4 bg-white text-dark py-2 font-bold hover:bg-brick hover:text-cream transition-colors border-2 border-dark">
                                    Batal
                                  </button>
                                </div>
                              </div>
                            ) : (
                              <div className="flex justify-between items-start">
                                <div className="cursor-pointer flex-1" onClick={() => setEditingMenu({ dayIndex: dIndex, pkgIndex: pIndex, name: pkg.name, price: pkg.basePrice })}>
                                  <h5 className="font-bold leading-tight mb-1">{pkg.name}</h5>
                                  <p className="font-hand text-brick font-bold text-xl">Rp {pkg.basePrice.toLocaleString('id-ID')}</p>
                                  <div className="text-[10px] uppercase font-black text-dark/50 mt-2 flex items-center gap-1">
                                    <Settings size={10} /> Klik untuk Edit
                                  </div>
                                </div>
                                <button 
                                  onClick={() => { if (confirm(`Hapus "${pkg.name}" dari ${DAYS[dIndex]}?`)) removeMenu(dIndex, pIndex); }}
                                  className="p-2 text-brick hover:bg-brick hover:text-cream border-2 border-transparent hover:border-dark transition-colors shrink-0"
                                  title="Hapus menu ini"
                                >
                                  <Trash2 size={16} />
                                </button>
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>

                    {/* Add Menu Form */}
                    {addingForDay === dIndex && (
                      <div className="p-4 bg-mustard border-t-2 border-dark">
                        <h5 className="font-bold mb-3 flex items-center gap-2"><Plus size={16} /> Tambah Menu Baru untuk {DAYS[dIndex]}</h5>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                          <input type="text" placeholder="Nama Menu" value={newMenu.name}
                            onChange={e => setNewMenu({...newMenu, name: e.target.value})}
                            className="p-2 border-2 border-dark focus:outline-none font-bold" />
                          <input type="number" placeholder="Harga (Rp)" value={newMenu.basePrice || ''}
                            onChange={e => setNewMenu({...newMenu, basePrice: e.target.value})}
                            className="p-2 border-2 border-dark focus:outline-none font-bold" />
                          <div className="flex gap-2">
                            <button onClick={handleAddMenu} className="flex-1 bg-dark text-cream py-2 font-bold border-2 border-dark hover:bg-olive transition-colors">Simpan</button>
                            <button onClick={() => setAddingForDay(null)} className="px-4 bg-white py-2 font-bold border-2 border-dark hover:bg-brick hover:text-cream transition-colors">
                              <X size={16} />
                            </button>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
            </div>
          )}

          {/* ==================== TAB: RICEBOX OPTIONS ==================== */}
          {activeTab === 'ricebox' && (
            <div className="space-y-8">
              <h3 className="text-2xl font-black mb-2 border-b-4 border-dark inline-block">Manajemen Opsi Custom Ricebox</h3>
              <p className="mb-6 opacity-70 font-bold">Tambah, hapus, atau ubah pilihan menu yang tersedia untuk pelanggan saat merakit ricebox sendiri.</p>
              
              {Object.entries(CATEGORY_LABELS).map(([cat, label]) => {
                const options = riceboxOptions?.[cat] || [];
                return (
                  <div key={cat} className="bg-white border-2 border-dark brutal-shadow overflow-hidden">
                    <div className="bg-dark text-cream p-3 flex justify-between items-center">
                      <h4 className="text-xl font-black">{label}</h4>
                      <button 
                        onClick={() => { setAddingRicebox(cat); setNewRicebox({ name: '', price: 0 }); }}
                        className="bg-mustard text-dark px-3 py-1 border-2 border-dark font-bold flex items-center gap-1 hover:bg-cream transition-colors text-sm"
                      >
                        <Plus size={14} /> Tambah
                      </button>
                    </div>
                    
                    <div className="p-4">
                      {options.length === 0 ? (
                        <div className="text-center py-6 opacity-50 font-hand text-lg">
                          {riceboxOptions ? 'Belum ada opsi.' : 'Mulai server API untuk mengelola opsi ricebox.'}
                        </div>
                      ) : (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                          {options.map(opt => (
                            <div key={opt.id} className="flex justify-between items-center p-3 border-2 border-dark bg-cream">
                              <div>
                                <div className="font-bold">{opt.name}</div>
                                <div className="text-sm text-brick font-bold">Rp {opt.price.toLocaleString('id-ID')}</div>
                              </div>
                              <button 
                                onClick={() => { if (confirm(`Hapus "${opt.name}"?`)) removeRiceboxOption(cat, opt.id); }}
                                className="p-2 text-brick hover:bg-brick hover:text-cream border-2 border-transparent hover:border-dark transition-colors"
                              >
                                <Trash2 size={14} />
                              </button>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Add Ricebox Option Form */}
                    {addingRicebox === cat && (
                      <div className="p-4 bg-mustard border-t-2 border-dark">
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                          <input type="text" placeholder="Nama Opsi" value={newRicebox.name}
                            onChange={e => setNewRicebox({...newRicebox, name: e.target.value})}
                            className="p-2 border-2 border-dark focus:outline-none font-bold" />
                          <input type="number" placeholder="Harga (Rp)" value={newRicebox.price || ''}
                            onChange={e => setNewRicebox({...newRicebox, price: e.target.value})}
                            className="p-2 border-2 border-dark focus:outline-none font-bold" />
                          <div className="flex gap-2">
                            <button onClick={handleAddRicebox} className="flex-1 bg-dark text-cream py-2 font-bold border-2 border-dark hover:bg-olive transition-colors">Simpan</button>
                            <button onClick={() => setAddingRicebox(null)} className="px-4 bg-white py-2 font-bold border-2 border-dark hover:bg-brick hover:text-cream transition-colors">
                              <X size={16} />
                            </button>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}

        </div>
      </div>
    </div>
  );
};

const ShieldIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/></svg>
);

export default AdminDashboard;
