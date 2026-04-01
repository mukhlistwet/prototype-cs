'use client';

import { useAuth } from '@/lib/auth-context';
import { mockInventory, mockRequests, mockUsers } from '@/lib/mock-data';
import { Check, CheckCircle2, Clock, Package, PackageSearch, X, XCircle } from 'lucide-react';
import { useState } from 'react';

export default function SupervisorPermintaan() {
  const { user } = useAuth();
  const [filter, setFilter] = useState('ALL');

  if (!user || user.role !== 'SUPERVISOR') return null;

  // Real app: filter requests by supervisor's location staff
  const requests = mockRequests;
  
  const filteredRequests = requests.filter(r => filter === 'ALL' || r.status === filter);

  const getStatusIcon = (status: string) => {
    switch(status) {
      case 'PENDING': return <Clock className="w-5 h-5 text-amber-500" />;
      case 'APPROVED': return <CheckCircle2 className="w-5 h-5 text-green-500" />;
      case 'REJECTED': return <XCircle className="w-5 h-5 text-red-500" />;
      default: return null;
    }
  };

  const getUserName = (id: string) => mockUsers.find(u => u.id === id)?.name || 'Unknown';

  return (
    <div className="animate-in fade-in duration-300">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Permintaan Barang</h1>
          <p className="text-sm text-gray-500 mt-1">Review dan approval permintaan stok alat/bahan dari staf</p>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden mb-8">
        <div className="p-4 sm:p-5 border-b border-slate-100 flex flex-col sm:flex-row gap-4 items-center justify-between bg-slate-50/50">
          <div className="flex items-center gap-2 text-sm font-semibold text-gray-700">
            <PackageSearch className="w-5 h-5 text-gray-400" /> Filter Status
          </div>
          <div className="flex items-center gap-2 w-full sm:w-auto overflow-x-auto pb-1 sm:pb-0">
            {['ALL', 'PENDING', 'APPROVED', 'REJECTED'].map(st => (
              <button 
                key={st}
                onClick={() => setFilter(st)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap transition-colors border shadow-sm ${
                  filter === st 
                    ? 'bg-blue-600 border-blue-600 text-white' 
                    : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                }`}
              >
                {st === 'ALL' ? 'Semua' : st === 'PENDING' ? 'Menunggu Approval' : st === 'APPROVED' ? 'Disetujui' : 'Ditolak'}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 divide-y divide-slate-100">
          {filteredRequests.map(req => (
            <div key={req.id} className="p-5 sm:p-6 hover:bg-slate-50 transition-colors">
              <div className="flex flex-col lg:flex-row gap-6 justify-between">
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h3 className="font-bold text-gray-900 text-lg flex items-center gap-2">
                        {req.reqNumber}
                        <span className={`text-[10px] items-center flex gap-1 font-bold px-2 py-0.5 rounded border uppercase ${
                          req.status === 'PENDING' ? 'bg-amber-100 text-amber-700 border-amber-200' :
                          req.status === 'APPROVED' ? 'bg-green-100 text-green-700 border-green-200' :
                          'bg-red-100 text-red-700 border-red-200'
                        }`}>
                          {getStatusIcon(req.status)}
                          {req.status === 'PENDING' ? 'Menunggu Review' : req.status === 'APPROVED' ? 'Disetujui' : 'Ditolak'}
                        </span>
                      </h3>
                      <p className="text-xs text-gray-500 mt-1">Mengajukan pada: {new Date(req.date).toLocaleDateString('id-ID', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'})}</p>
                    </div>
                    
                    <div className="text-right">
                      <p className="text-xs text-gray-500 uppercase font-semibold">Pemohon</p>
                      <p className="font-bold text-gray-900">Oleh: {getUserName(req.requestedBy)}</p>
                    </div>
                  </div>

                  <div className="bg-slate-50 rounded-xl border border-slate-200 overflow-hidden shadow-inner">
                    <table className="w-full text-left text-sm">
                      <thead className="bg-slate-100/50 border-b border-slate-200 text-gray-500 font-semibold text-xs uppercase">
                        <tr>
                          <th className="px-4 py-3">Nama Barang</th>
                          <th className="px-4 py-3 text-center w-24">Jumlah Diminta</th>
                          <th className="px-4 py-3 text-center w-24">Stok Saat Ini</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 text-gray-700 font-medium">
                        {req.items.map((it, idx) => {
                          const inventory = mockInventory.find(i => i.id === it.itemId);
                          const isLowStock = (inventory?.stock || 0) < (inventory?.minStock || 0) + it.qty;
                          
                          return (
                            <tr key={idx} className="hover:bg-white transition-colors">
                              <td className="px-4 py-3">{inventory?.name || 'Unknown Item'}</td>
                              <td className="px-4 py-3 text-center font-bold text-blue-600 bg-blue-50/30">{it.qty} {inventory?.unit}</td>
                              <td className={`px-4 py-3 text-center font-bold ${isLowStock ? 'text-red-500 bg-red-50/50' : 'text-green-600 bg-green-50/30'}`}>
                                {inventory?.stock} {inventory?.unit}
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>

                  {req.notes && (
                    <div className="mt-4 bg-amber-50 border border-amber-100 p-3 rounded-lg text-sm text-amber-900 shadow-sm flex gap-2">
                       <span className="font-bold">Catatan Penoakan:</span> {req.notes}
                    </div>
                  )}
                </div>

                {req.status === 'PENDING' && (
                  <div className="w-full lg:w-72 shrink-0 flex flex-col gap-3 pt-4 border-t border-slate-200 lg:border-t-0 lg:pt-0 lg:border-l lg:pl-6">
                    <h4 className="font-semibold text-gray-900 text-sm mb-1">Aksi Approval</h4>
                    <textarea 
                      placeholder="Tambahkan catatan (opsional, wajib jika menolak)" 
                      className="w-full text-sm border border-slate-200 rounded-xl p-3 h-24 bg-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none resize-none shadow-sm transition-all"
                    />
                    <div className="flex items-center gap-3">
                      <button className="flex-1 bg-white border-2 border-red-200 hover:border-red-500 hover:bg-red-50 text-red-600 font-bold py-2.5 rounded-xl transition-all shadow-sm flex justify-center items-center gap-1">
                        <X className="w-4 h-4" /> Tolak
                      </button>
                      <button className="flex-1 bg-green-600 hover:bg-green-700 text-white font-bold py-2.5 border-2 border-transparent rounded-xl transition-all shadow-lg shadow-green-600/30 flex justify-center items-center gap-1 active:scale-[0.98]">
                        <Check className="w-4 h-4 text-white" strokeWidth={3} /> Setujui
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}

          {filteredRequests.length === 0 && (
            <div className="text-center py-20 px-4">
              <Package className="w-16 h-16 text-slate-200 mx-auto mb-4" />
              <h3 className="text-gray-900 font-semibold text-xl">Tidak ada permintaan</h3>
              <p className="text-gray-500 mt-2">Belum ada staf yang mengajukan permintaan barang sesuai filter tersebut.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
