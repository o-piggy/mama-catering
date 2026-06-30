import React, { useState, useEffect } from 'react';
import { useAppStore } from '../CartContext';
import { X, Plus, Minus, ShoppingBag } from 'lucide-react';

const Cart = () => {
  const { cartItems, removeFromCart, isCartOpen, setIsCartOpen, modalItem, closeCustomizer, addToCart, userProfile, saveProfile, addOrder, clearCart, setIsOrdersOpen, calculateShipping, SHIPPING_PER_DAY } = useAppStore();
  const [checkoutStep, setCheckoutStep] = useState(1);
  const [formData, setFormData] = useState({ name: userProfile.name, whatsapp: userProfile.whatsapp, address: '', notes: '', payment: 'transfer' });
  const [orderId, setOrderId] = useState('');

  // Reset step when cart opens/closes
  useEffect(() => {
    if (!isCartOpen) setTimeout(() => setCheckoutStep(1), 300);
  }, [isCartOpen]);

  const totalPrice = cartItems.reduce((acc, item) => acc + item.totalPrice, 0);
  const shippingFee = calculateShipping(cartItems);
  const grandTotal = totalPrice > 0 ? totalPrice + shippingFee : 0;

  // Hitung jumlah tanggal pengiriman unik untuk ditampilkan
  const uniqueDates = [...new Set(cartItems.map(i => i.selectedDate).filter(Boolean))];

  const handleCheckoutSubmit = (e) => {
    e.preventDefault();
    const newId = 'ORD-' + Math.floor(Math.random() * 1000000);
    setOrderId(newId);
    setCheckoutStep(3);
  };

  // FIX Bug #3: Gunakan orderId yang sudah dibuat, jangan buat baru
  const handlePaymentSuccess = () => {
    addOrder({
      id: orderId,
      items: cartItems,
      totalPrice: grandTotal,
      shippingFee: shippingFee,
      customerInfo: formData,
      status: 'Diproses'
    });
    saveProfile({ name: formData.name, whatsapp: formData.whatsapp });
    clearCart();
    setIsCartOpen(false);
    setTimeout(() => setIsOrdersOpen(true), 500);
  };

  return (
    <>
      {/* Floating Cart Button */}
      <button 
        onClick={() => setIsCartOpen(true)}
        className="fixed bottom-8 right-8 z-40 bg-brick text-cream p-4 border-brutal brutal-shadow rounded-full rotate-2 hover:rotate-0 transition-transform flex items-center justify-center"
      >
        <ShoppingBag size={28} />
        {cartItems.length > 0 && (
          <span className="absolute -top-2 -right-2 bg-mustard text-dark w-8 h-8 flex items-center justify-center rounded-full border-2 border-dark font-bold text-lg">
            {cartItems.length}
          </span>
        )}
      </button>

      {/* Cart Sidebar */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div className="absolute inset-0 bg-dark/50 backdrop-blur-sm" onClick={() => setIsCartOpen(false)}></div>
          <div className="relative w-full max-w-md bg-cream h-full border-l-8 border-dark flex flex-col brutal-shadow animate-in slide-in-from-right duration-300">
            
            <div className="p-6 border-b-4 border-dark flex justify-between items-center bg-white">
              <h2 className="text-3xl">
                {checkoutStep === 1 ? 'Keranjang' : checkoutStep === 2 ? 'Pengiriman' : 'Pembayaran'}
              </h2>
              <button onClick={() => setIsCartOpen(false)} className="p-2 border-2 border-dark hover:bg-brick hover:text-white brutal-shadow">
                <X size={24} />
              </button>
            </div>
            
            <div className="flex-1 overflow-y-auto p-6">
              {checkoutStep === 1 && (
                <>
                  {cartItems.length === 0 ? (
                    <div className="text-center py-10 opacity-60 font-hand text-2xl">Keranjang masih kosong, ayo pesan!</div>
                  ) : (
                    <div className="flex flex-col gap-4">
                      {cartItems.map(item => (
                        <div key={item.id} className="brutal-card p-4">
                          <div className="flex justify-between items-start mb-2">
                            <h4 className="font-bold text-lg leading-tight">{item.name}</h4>
                            <button onClick={() => removeFromCart(item.id)} className="text-brick hover:text-dark">
                              <X size={20} />
                            </button>
                          </div>
                          <div className="text-sm opacity-80 mb-2">
                            {item.pax} Pax &bull; {item.selectedDate || 'Tanpa Tanggal'}
                          </div>
                          <div className="text-sm mb-2 text-olive">
                            {item.isCustom ? (
                              <div className="space-y-1 mt-1">
                                {item.customSelections?.carbo && <div>&bull; {item.customSelections.carbo.name}</div>}
                                {item.customSelections?.protein && <div>&bull; {item.customSelections.protein.name}</div>}
                                {item.customSelections?.serat && <div>&bull; {item.customSelections.serat.name}</div>}
                                {item.customSelections?.buah && <div>&bull; {item.customSelections.buah.name}</div>}
                              </div>
                            ) : (
                              <>
                                {item.removedItems?.length > 0 && <div>Mines: {item.removedItems.join(', ')}</div>}
                                {item.addedAddons?.length > 0 && <div>Ekstra: {item.addedAddons.join(', ')}</div>}
                              </>
                            )}
                          </div>
                          <div className="font-bold text-right text-lg">
                            Rp {item.totalPrice.toLocaleString('id-ID')}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </>
              )}

              {checkoutStep === 2 && (
                <form id="checkout-form" onSubmit={handleCheckoutSubmit} className="space-y-4">
                  <div>
                    <label className="block font-bold mb-2">Nama Lengkap</label>
                    <input type="text" required value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full p-3 border-2 border-dark bg-white focus:outline-none focus:ring-4 focus:ring-mustard brutal-shadow" placeholder="Nama Anda" />
                  </div>
                  <div>
                    <label className="block font-bold mb-2">Nomor WhatsApp</label>
                    <input type="tel" required value={formData.whatsapp} onChange={e => setFormData({...formData, whatsapp: e.target.value})} className="w-full p-3 border-2 border-dark bg-white focus:outline-none focus:ring-4 focus:ring-mustard brutal-shadow" placeholder="0812..." />
                  </div>
                  <div>
                    <label className="block font-bold mb-2">Alamat Pengiriman</label>
                    <textarea required value={formData.address} onChange={e => setFormData({...formData, address: e.target.value})} className="w-full p-3 border-2 border-dark bg-white focus:outline-none focus:ring-4 focus:ring-mustard brutal-shadow min-h-[100px]" placeholder="Alamat lengkap..."></textarea>
                  </div>
                  <div>
                    <label className="block font-bold mb-2">Catatan Tambahan (Opsional)</label>
                    <input type="text" value={formData.notes} onChange={e => setFormData({...formData, notes: e.target.value})} className="w-full p-3 border-2 border-dark bg-white focus:outline-none focus:ring-4 focus:ring-mustard brutal-shadow" placeholder="Cth: Jangan terlalu pedas" />
                  </div>
                  <div>
                    <label className="block font-bold mb-2">Metode Pembayaran</label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <button 
                        type="button"
                        onClick={() => setFormData({...formData, payment: 'transfer'})}
                        className={`p-4 border-2 border-dark brutal-shadow font-bold text-center transition-all ${formData.payment === 'transfer' ? 'bg-mustard rotate-1' : 'bg-white hover:bg-cream hover:-rotate-1'}`}
                      >
                        Transfer Bank (BCA)
                      </button>
                      <button 
                        type="button"
                        onClick={() => setFormData({...formData, payment: 'qris'})}
                        className={`p-4 border-2 border-dark brutal-shadow font-bold text-center transition-all ${formData.payment === 'qris' ? 'bg-mustard -rotate-1' : 'bg-white hover:bg-cream hover:rotate-1'}`}
                      >
                        QRIS / E-Wallet
                      </button>
                    </div>
                  </div>
                </form>
              )}

              {checkoutStep === 3 && (
                <div className="text-center">
                  <div className="bg-white border-brutal p-6 brutal-shadow mb-6">
                    <h3 className="text-xl font-bold mb-4 border-b-2 border-dark inline-block pb-1">Rincian Tagihan</h3>
                    <div className="flex justify-between text-sm opacity-80 mb-2">
                      <span>Subtotal ({cartItems.length} item)</span>
                      <span>Rp {totalPrice.toLocaleString('id-ID')}</span>
                    </div>
                    <div className="flex justify-between text-sm opacity-80 mb-2">
                      <span>Ongkir ({uniqueDates.length} hari × Rp {SHIPPING_PER_DAY.toLocaleString('id-ID')})</span>
                      <span>Rp {shippingFee.toLocaleString('id-ID')}</span>
                    </div>
                    <div className="text-xs text-olive mb-4 border-b-2 border-dark border-dashed pb-4">
                      Pengiriman: {uniqueDates.join(', ')}
                    </div>
                    <div className="text-4xl font-black text-brick mb-4">Rp {grandTotal.toLocaleString('id-ID')}</div>
                    
                    {formData.payment === 'transfer' ? (
                      <>
                        <div className="text-sm opacity-80 mb-1">Transfer ke Rekening BCA</div>
                        <div className="text-2xl font-bold font-mono tracking-widest border-2 border-dark p-3 bg-cream mb-2">8731 2993 00</div>
                        <div className="text-sm font-bold">a.n. PT Mama Catering Nusantara</div>
                      </>
                    ) : (
                      <>
                        <div className="text-sm opacity-80 mb-2">Scan QRIS Berikut</div>
                        <div className="w-48 h-48 bg-dark mx-auto border-4 border-mustard p-2 flex items-center justify-center relative overflow-hidden mb-2">
                           <div className="w-full h-full border-4 border-dashed border-white flex items-center justify-center">
                             <span className="text-white font-bold text-xl rotate-45">MOCK QRIS</span>
                           </div>
                        </div>
                        <div className="text-sm font-bold">Mama Catering QRIS</div>
                      </>
                    )}
                  </div>
                  <p className="font-hand text-lg text-olive">Simulasi: Klik tombol di bawah jika Anda sudah melakukan pembayaran fiktif ini.</p>
                </div>
              )}
            </div>

            <div className="p-6 border-t-4 border-dark bg-white">
              {checkoutStep === 1 && cartItems.length > 0 && (
                <>
                  <div className="flex justify-between items-center mb-1 text-sm opacity-80">
                    <span>Subtotal</span>
                    <span>Rp {totalPrice.toLocaleString('id-ID')}</span>
                  </div>
                  <div className="flex justify-between items-center mb-4 text-sm opacity-80">
                    <span>Ongkir ({uniqueDates.length} hari)</span>
                    <span>Rp {shippingFee.toLocaleString('id-ID')}</span>
                  </div>
                  <div className="flex justify-between items-center mb-4 text-xl border-t-2 border-dark pt-2">
                    <span>Total Tagihan</span>
                    <span className="font-bold">Rp {grandTotal.toLocaleString('id-ID')}</span>
                  </div>
                  <button 
                    onClick={() => setCheckoutStep(2)}
                    className="w-full py-4 bg-olive text-cream border-2 border-dark brutal-shadow font-bold text-lg hover:bg-dark transition-colors"
                  >
                    Lanjut Pengiriman
                  </button>
                </>
              )}
              
              {checkoutStep === 2 && (
                <div className="flex gap-4">
                  <button onClick={() => setCheckoutStep(1)} className="px-6 py-4 bg-white border-2 border-dark brutal-shadow font-bold hover:bg-cream">
                    Kembali
                  </button>
                  <button form="checkout-form" type="submit" className="flex-1 py-4 bg-olive text-cream border-2 border-dark brutal-shadow font-bold text-lg hover:bg-dark transition-colors">
                    Lanjut Bayar
                  </button>
                </div>
              )}

              {checkoutStep === 3 && (
                <button onClick={handlePaymentSuccess} className="w-full py-4 bg-brick text-cream border-2 border-dark brutal-shadow font-bold text-lg hover:bg-dark transition-colors">
                  Saya Sudah Bayar
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Customization Modal */}
      {modalItem && <CustomizerModal pkg={modalItem} close={closeCustomizer} addToCart={addToCart} />}
    </>
  );
};

const CustomizerModal = ({ pkg, close, addToCart }) => {
  const [pax, setPax] = useState(1);
  const [removedIds, setRemovedIds] = useState([]);
  const [addedAddons, setAddedAddons] = useState([]);

  const toggleRemove = (item) => {
    if (!item.removable) return;
    if (removedIds.includes(item.id)) {
      setRemovedIds(removedIds.filter(id => id !== item.id));
    } else {
      setRemovedIds([...removedIds, item.id]);
    }
  };

  const toggleAddon = (addon) => {
    if (addedAddons.includes(addon.id)) {
      setAddedAddons(addedAddons.filter(id => id !== addon.id));
    } else {
      setAddedAddons([...addedAddons, addon.id]);
    }
  };

  // Calculate Price
  const removedDiscount = removedIds.reduce((acc, id) => {
    const item = pkg.defaultItems.find(d => d.id === id);
    return acc + (item ? item.price : 0);
  }, 0);

  const addonsPrice = addedAddons.reduce((acc, id) => {
    const item = pkg.addons.find(a => a.id === id);
    return acc + (item ? item.price : 0);
  }, 0);

  const pricePerPax = pkg.basePrice - removedDiscount + addonsPrice;
  const totalPrice = pricePerPax * pax;

  const handleAdd = () => {
    addToCart({
      pkgId: pkg.id,
      name: pkg.name,
      pax,
      pricePerPax,
      totalPrice,
      removedItems: removedIds.map(id => pkg.defaultItems.find(d => d.id === id).name),
      addedAddons: addedAddons.map(id => pkg.addons.find(a => a.id === id).name),
      selectedDate: pkg.selectedDate || 'Tanpa Tanggal'
    });
    close();
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-dark/70 backdrop-blur-sm" onClick={close}></div>
      <div className="relative w-full max-w-2xl max-h-[90vh] bg-cream border-brutal brutal-shadow overflow-hidden flex flex-col rotate-1">
        <div className="p-4 md:p-6 border-b-4 border-dark flex justify-between items-center bg-mustard">
          <h2 className="text-2xl md:text-3xl font-bold truncate pr-4">{pkg.name}</h2>
          <button onClick={close} className="p-2 border-2 border-dark hover:bg-white brutal-shadow bg-cream shrink-0">
            <X size={24} />
          </button>
        </div>
        
        <div className="flex-1 overflow-y-auto p-4 md:p-6">
          {pkg.image && (
            <div className="w-full h-40 md:h-56 mb-6 border-2 border-dark brutal-shadow bg-cream overflow-hidden relative">
              <img src={pkg.image} alt={pkg.name} className="w-full h-full object-cover" />
              {pkg.selectedDate && (
                <div className="absolute top-2 right-2 bg-white px-3 py-1 font-bold text-sm border-2 border-dark brutal-shadow-sm rotate-2">
                  {pkg.selectedDate}
                </div>
              )}
            </div>
          )}
          <div className="mb-6">
            <h3 className="text-xl font-bold mb-3 border-b-2 border-dark inline-block">Sesuaikan Lauk</h3>
            <p className="text-sm mb-4 font-hand text-brick text-lg">Hapus lauk yang tidak diinginkan untuk mendapatkan potongan harga!</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {pkg.defaultItems.map(item => {
                const isRemoved = removedIds.includes(item.id);
                return (
                  <button
                    key={item.id}
                    onClick={() => toggleRemove(item)}
                    disabled={!item.removable}
                    className={`p-3 border-2 border-dark text-left brutal-shadow transition-all ${!item.removable ? 'bg-gray-200 opacity-60 cursor-not-allowed' : isRemoved ? 'bg-brick text-cream line-through' : 'bg-white hover:bg-cream'}`}
                  >
                    <div className="font-bold">{item.name}</div>
                    {item.removable && (
                      <div className="text-xs mt-1">{isRemoved ? `Batal Hapus` : `Hapus (-Rp ${item.price.toLocaleString('id-ID')})`}</div>
                    )}
                    {!item.removable && <div className="text-xs mt-1">Menu Wajib</div>}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mb-6">
            <h3 className="text-xl font-bold mb-3 border-b-2 border-dark inline-block">Tambah Ekstra</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {pkg.addons.map(addon => {
                const isAdded = addedAddons.includes(addon.id);
                return (
                  <button
                    key={addon.id}
                    onClick={() => toggleAddon(addon)}
                    className={`p-3 border-2 border-dark text-left brutal-shadow transition-all ${isAdded ? 'bg-olive text-cream' : 'bg-white hover:bg-cream'}`}
                  >
                    <div className="font-bold">{addon.name}</div>
                    <div className="text-xs mt-1">{isAdded ? 'Ditambahkan' : `+ Rp ${addon.price.toLocaleString('id-ID')}`}</div>
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <h3 className="text-xl font-bold mb-3 border-b-2 border-dark inline-block">Jumlah Porsi (Min. 1)</h3>
            <div className="flex items-center gap-4">
              <button 
                onClick={() => setPax(Math.max(1, pax - 1))}
                className="w-12 h-12 flex items-center justify-center bg-white border-2 border-dark brutal-shadow hover:bg-mustard"
              >
                <Minus size={20} />
              </button>
              <span className="text-3xl font-black">{pax}</span>
              <button 
                onClick={() => setPax(pax + 1)}
                className="w-12 h-12 flex items-center justify-center bg-white border-2 border-dark brutal-shadow hover:bg-mustard"
              >
                <Plus size={20} />
              </button>
            </div>
          </div>
        </div>

        <div className="p-4 md:p-6 border-t-4 border-dark bg-white flex flex-col sm:flex-row justify-between items-center gap-4">
          <div>
            <div className="text-sm opacity-80">Total Harga</div>
            <div className="text-3xl font-black">Rp {totalPrice.toLocaleString('id-ID')}</div>
            <div className="text-xs font-hand text-olive">Rp {pricePerPax.toLocaleString('id-ID')} / pax</div>
          </div>
          <button 
            onClick={handleAdd}
            className="w-full sm:w-auto px-8 py-4 bg-dark text-cream border-2 border-dark brutal-shadow font-bold text-lg hover:bg-brick hover:text-white transition-colors"
          >
            Masukkan Keranjang
          </button>
        </div>
      </div>
    </div>
  );
};

export default Cart;
