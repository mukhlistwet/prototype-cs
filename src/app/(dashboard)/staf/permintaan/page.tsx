'use client';

import { useAuth } from '@/lib/auth-context';
import { mockInventory, mockRequests } from '@/lib/mock-data';
import { Package, Plus, Search, CheckCircle2, XCircle, Clock } from 'lucide-react';
import { useState } from 'react';

export default function PermintaanBarangPage() {
  const { user } = useAuth();
  
  const [activeTab, setActiveTab] = useState<'baru' | 'riwayat'>('baru');
  const [selectedItems, setSelectedItems] = useState<{id: string, qty: number}[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  
  if (!user) return null;

  const myRequests = mockRequests.filter(r => r.requestedBy === user.id);
  
  const filteredInventory = mockInventory.filter(i => 
    i.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleAddItem = (id: string) => {
    const existing = selectedItems.find(i => i.id === id);
    if (existing) {
      setSelectedItems(selectedItems.map(i => i.id === id ? { ...i, qty: i.qty + 1 } : i));
    } else {
      setSelectedItems([...selectedItems, { id, qty: 1 }]);
    }
  };

  const updateItemQty = (id: string, delta: number) => {
    setSelectedItems(prev => {
      return prev.map(item => {
        if (item.id === id) {
          const newQty = Math.max(0, item.qty + delta);
          return { ...item, qty: newQty };
        }
        return item;
      }).filter(item => item.qty > 0);
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedItems.length === 0) {
      alert('Pilih minimal 1 barang untuk diminta.');
      return;
    }
    alert('Permintaan berhasil diajukan ke Supervisor!');
    setSelectedItems([]);
    setActiveTab('riwayat');
  };

  const getStatusIcon = (status: string) => {
    switch(status) {
      case 'PENDING': return <Clock className="w-5 h-5 text-amber-500" />;
      case 'APPROVED': return <CheckCircle2 className="w-5 h-5 text-green-500" />;
      case 'REJECTED': return <XCircle className="w-5 h-5 text-red-500" />;
      default: return null;
    }
  };

  return (
    <div className="animate-in fade-in duration-300">
      <div className="mb-6">
        <h1 className="text-xl sm:text-2xl font-bold text-gray-900">Permintaan Barang</h1>
        <p className="text-sm text-gray-500 mt-1">Ajukan alat/bahan kebersihan ke gudang</p>
      </div>

      <div className="flex bg-slate-100 p-1 rounded-xl mb-6 max-w-sm">
        <button 
          onClick={() => setActiveTab('baru')}
          className={`flex-1 py-2 text-sm font-semibold rounded-lg transition-all ${
            activeTab === 'baru' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'
          }`}
        >
          Minta Barang
        </button>
        <button 
          onClick={() => setActiveTab('riwayat')}
          className={`flex-1 py-2 text-sm font-semibold rounded-lg transition-all ${
            activeTab === 'riwayat' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'
          }`}
        >
          Riwayat
        </button>
      </div>

      {activeTab === 'baru' ? (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-20">
          <div className="lg:col-span-2 space-y-4">
            <div className="relative">
              <Search className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input 
                type="text" 
                placeholder="Cari barang..." 
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all shadow-sm text-sm"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {filteredInventory.map(item => {
                const selected = selectedItems.find(s => s.id === item.id);
                return (
                  <div key={item.id} className="bg-white border border-slate-200 rounded-xl p-4 flex items-center justify-between shadow-sm hover:border-blue-200 transition-colors">
                    <div>
                      <h3 className="font-semibold text-gray-900">{item.name}</h3>
                      <p className="text-xs text-gray-500 mt-0.5">Stok gudang: {item.stock} {item.unit}</p>
                    </div>
                    {selected ? (
                      <div className="flex items-center gap-3 bg-blue-50 rounded-lg p-1 border border-blue-100">
                        <button onClick={() => updateItemQty(item.id, -1)} className="w-7 h-7 flex items-center justify-center bg-white rounded text-blue-600 font-bold hover:bg-blue-100">-</button>
                        <span className="font-semibold text-blue-700 text-sm w-4 text-center">{selected.qty}</span>
                        <button onClick={() => updateItemQty(item.id, 1)} className="w-7 h-7 flex items-center justify-center bg-white rounded text-blue-600 font-bold hover:bg-blue-100">+</button>
                      </div>
                    ) : (
                      <button 
                        onClick={() => handleAddItem(item.id)}
                        className="w-10 h-10 rounded-lg bg-slate-50 border border-slate-200 flex items-center justify-center text-blue-600 hover:bg-blue-50 hover:border-blue-200 transition-colors"
                      >
                        <Plus className="w-5 h-5" />
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm sticky top-20 p-5">
              <h2 className="font-bold text-gray-900 border-b border-slate-100 pb-3 mb-4 flex items-center justify-between">
                <span>Keranjang Anda</span>
                <span className="bg-blue-100 text-blue-700 text-xs px-2 py-1 rounded-md">{selectedItems.length} Item</span>
              </h2>

              {selectedItems.length > 0 ? (
                <>
                  <ul className="space-y-3 mb-6">
                    {selectedItems.map(si => {
                      const item = mockInventory.find(i => i.id === si.id);
                      if (!item) return null;
                      return (
                        <li key={si.id} className="flex items-center justify-between text-sm">
                          <span className="text-gray-700">{item.name}</span>
                          <span className="font-semibold text-gray-900">{si.qty} <span className="text-xs text-gray-500 font-normal">{item.unit}</span></span>
                        </li>
                      );
                    })}
                  </ul>
                  <button onClick={handleSubmit} className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-xl shadow-lg shadow-blue-500/30 transition-all active:scale-[0.98]">
                    Ajukan Permintaan
                  </button>
                </>
              ) : (
                <div className="text-center py-8">
                  <Package className="w-10 h-10 text-slate-300 mx-auto mb-3" />
                  <p className="text-sm text-slate-500">Pilih barang disamping untuk ditambahkan ke keranjang.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-4 mb-20">
          {myRequests.length === 0 ? (
            <div className="text-center py-12 bg-white rounded-xl border border-slate-200 border-dashed">
              <Package className="w-12 h-12 text-slate-300 mx-auto mb-3" />
              <p className="text-gray-500">Belum ada riwayat permintaan.</p>
            </div>
          ) : (
            myRequests.map(req => (
              <div key={req.id} className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
                <div className="flex items-start justify-between mb-4 pb-4 border-b border-slate-100">
                  <div>
                    <h3 className="font-bold text-gray-900">{req.reqNumber}</h3>
                    <p className="text-xs text-gray-500 mt-1">{new Date(req.date).toLocaleDateString('id-ID', { year: 'numeric', month: 'long', day: 'numeric'})}</p>
                  </div>
                  <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-sm font-semibold ${
                    req.status === 'APPROVED' ? 'bg-green-50 text-green-700 border-green-200' :
                    req.status === 'REJECTED' ? 'bg-red-50 text-red-700 border-red-200' :
                    'bg-amber-50 text-amber-700 border-amber-200'
                  }`}>
                    {getStatusIcon(req.status)}
                    {req.status === 'APPROVED' ? 'Disetujui' : req.status === 'REJECTED' ? 'Ditolak' : 'Menunggu'}
                  </div>
                </div>
                
                <ul className="space-y-2 mb-3">
                  {req.items.map((rItem, idx) => {
                    const inv = mockInventory.find(i => i.id === rItem.itemId);
                    return (
                      <li key={idx} className="flex items-center justify-between text-sm">
                        <div className="flex items-center gap-2">
                          <span className="w-5 h-5 rounded bg-slate-100 flex items-center justify-center text-xs font-semibold text-slate-600">{rItem.qty}</span>
                          <span className="text-gray-700">{inv?.name || 'Item tidak diketahui'}</span>
                        </div>
                        <span className="text-xs text-slate-500">{inv?.unit}</span>
                      </li>
                    );
                  })}
                </ul>

                {req.notes && (
                  <div className="mt-4 bg-slate-50 p-3 rounded-lg border border-slate-100 text-sm flex gap-2">
                    <span className="font-semibold text-slate-700">Catatan:</span>
                    <span className="text-slate-600">{req.notes}</span>
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}
