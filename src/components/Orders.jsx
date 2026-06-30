import React from 'react';
import { useAppStore } from '../CartContext';
import { X, Package, Clock, CheckCircle } from 'lucide-react';

const Orders = () => {
  const { orders, isOrdersOpen, setIsOrdersOpen } = useAppStore();

  if (!isOrdersOpen) return null;

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-dark/70 backdrop-blur-sm" onClick={() => setIsOrdersOpen(false)}></div>
      <div className="relative w-full max-w-3xl max-h-[90vh] bg-cream border-brutal brutal-shadow flex flex-col rotate-1">
        <div className="p-4 md:p-6 border-b-4 border-dark flex justify-between items-center bg-olive text-cream">
          <h2 className="text-3xl md:text-4xl font-bold flex items-center gap-3">
            <Package size={32} /> Pesanan Saya
          </h2>
          <button onClick={() => setIsOrdersOpen(false)} className="p-2 border-2 border-dark hover:bg-brick hover:text-white brutal-shadow bg-cream text-dark">
            <X size={24} />
          </button>
        </div>
        
        <div className="flex-1 overflow-y-auto p-4 md:p-6 bg-white">
          {orders.length === 0 ? (
            <div className="text-center py-20 opacity-60 font-hand text-2xl text-brick">
              Belum ada riwayat pesanan.
            </div>
          ) : (
            <div className="space-y-6">
              {orders.map((order) => (
                <div key={order.id} className="border-2 border-dark brutal-shadow p-6 bg-cream relative overflow-hidden group">
                  {/* Status Ribbon */}
                  <div className={`absolute top-4 right-[-40px] px-12 py-1 rotate-45 text-white font-bold text-sm border-2 border-dark ${order.status === 'Selesai' ? 'bg-olive' : order.status === 'Diproses' ? 'bg-mustard text-dark' : order.status === 'Dikirim' ? 'bg-olive' : 'bg-brick'}`}>
                    {order.status}
                  </div>

                  <div className="flex justify-between items-start mb-4 pr-20">
                    <div>
                      <h3 className="font-black text-xl mb-1">{order.id}</h3>
                      <div className="text-sm opacity-80">{new Date(order.date).toLocaleString('id-ID')}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm opacity-80">Total Pembayaran</div>
                      <div className="font-bold text-xl">Rp {order.totalPrice.toLocaleString('id-ID')}</div>
                    </div>
                  </div>

                  <div className="border-t-2 border-dashed border-dark pt-4 mb-4">
                    <h4 className="font-bold mb-2">Daftar Item:</h4>
                    <ul className="list-none space-y-2 text-sm">
                      {order.items.map((item, idx) => (
                        <li key={idx} className="border-l-4 border-mustard pl-3">
                          <div className="font-bold">{item.pax}x {item.name} (Rp {item.totalPrice.toLocaleString('id-ID')})</div>
                          <div className="text-xs text-olive font-bold">📅 {item.selectedDate || 'Tanpa Tanggal'}</div>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex justify-between items-end border-t-2 border-dark pt-4">
                    <div className="text-sm">
                      <span className="font-bold">Dikirim ke:</span> {order.customerInfo.name} <br/>
                      <span className="opacity-80">{order.customerInfo.address}</span>
                    </div>
                    
                    {order.status === 'Diproses' && (
                      <div className="text-xs font-hand text-olive flex items-center gap-1 animate-pulse">
                        <Clock size={14} /> Koki sedang memasak...
                      </div>
                    )}
                    {order.status === 'Selesai' && (
                      <div className="text-xs font-hand text-olive flex items-center gap-1">
                        <CheckCircle size={14} /> Pesanan Terkirim!
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Orders;
