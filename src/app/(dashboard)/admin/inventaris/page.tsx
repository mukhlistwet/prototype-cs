'use client';

import { useAuth } from '@/lib/auth-context';
import { mockInventory } from '@/lib/mock-data';
import { ArrowDownRight, ArrowUpRight, Box, Edit2, Filter, PackageSearch, Plus, Search, Trash2 } from 'lucide-react';
import { useState } from 'react';

export default function AdminInventaris() {
  const { user } = useAuth();
  const [searchTerm, setSearchTerm] = useState('');

  if (!user || user.role !== 'ADMIN') return null;

  const filteredInventory = mockInventory.filter(i => 
    i.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="animate-in fade-in duration-300">
      <div className="flex flex-col sm:flex-row justify-between sm:items-end gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Inventaris & Gudang</h1>
          <p className="text-sm text-gray-500 mt-1">Kelola stok alat kebersihan, bahan kimia, dan consumable</p>
        </div>
        <div className="flex gap-3">
          <button className="bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 px-4 py-2.5 rounded-xl font-semibold shadow-sm transition-all flex items-center justify-center gap-2">
            <Filter className="w-5 h-5" /> <span className="hidden sm:inline">Filter Kategori</span>
          </button>
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2.5 rounded-xl font-semibold shadow-lg shadow-blue-500/30 transition-all flex items-center justify-center gap-2">
            <Plus className="w-5 h-5" /> Tambah Barang
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-2">Total Item</p>
            <h2 className="text-3xl font-bold text-gray-900">{mockInventory.length} <span className="text-lg font-medium text-gray-400">SKU</span></h2>
          </div>
          <div className="w-14 h-14 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center shadow-inner">
            <Box className="w-8 h-8" />
          </div>
        </div>
        
        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm flex items-center justify-between group hover:border-red-200 transition-colors cursor-pointer">
          <div>
            <p className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-2 flex items-center gap-1.5 group-hover:text-red-600">
              <ArrowDownRight className="w-4 h-4" /> Stok Menipis
            </p>
            <h2 className="text-3xl font-bold text-gray-900">{mockInventory.filter(i => i.stock <= i.minStock).length} <span className="text-lg font-medium text-gray-400">Item</span></h2>
          </div>
          <div className="w-14 h-14 bg-red-50 text-red-600 rounded-2xl flex items-center justify-center shadow-inner group-hover:scale-110 transition-transform">
            <PackageSearch className="w-8 h-8" />
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-2 flex items-center gap-1.5">
              <ArrowUpRight className="w-4 h-4 text-green-500" /> Masuk Bulan Ini
            </p>
            <h2 className="text-3xl font-bold text-gray-900">12 <span className="text-lg font-medium text-gray-400">Transaksi</span></h2>
          </div>
          <div className="w-14 h-14 bg-green-50 text-green-600 rounded-2xl flex items-center justify-center shadow-inner">
            <Plus className="w-8 h-8 text-green-500" />
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden mb-6">
        <div className="p-4 sm:p-5 border-b border-slate-100 bg-slate-50/50">
          <div className="relative w-full max-w-md">
            <Search className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input 
              type="text" 
              placeholder="Cari nama barang atau kode SKU..." 
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all text-sm shadow-sm"
            />
          </div>
        </div>

        <div className="overflow-x-auto min-h-[400px]">
          <table className="w-full text-left text-sm text-gray-600">
            <thead className="bg-white border-b border-slate-200 text-gray-500 font-semibold text-xs uppercase tracking-wider">
              <tr>
                <th className="px-6 py-4">Kode SKU</th>
                <th className="px-6 py-4">Nama Barang</th>
                <th className="px-6 py-4 text-center">Stok Fisik</th>
                <th className="px-6 py-4 text-center">Batas Minimum</th>
                <th className="px-6 py-4 text-center">Status</th>
                <th className="px-6 py-4 text-center">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium">
              {filteredInventory.map(inv => {
                const isLowStock = inv.stock <= inv.minStock;
                return (
                  <tr key={inv.id} className="hover:bg-slate-50 transition-colors group">
                    <td className="px-6 py-4 font-mono text-xs text-gray-400">
                      {inv.id.toUpperCase()}
                    </td>
                    <td className="px-6 py-4 text-gray-900 font-bold">
                      {inv.name}
                    </td>
                    <td className="px-6 py-4 text-center">
                       <span className={`text-base font-bold ${isLowStock ? 'text-red-600' : 'text-gray-900'}`}>{inv.stock}</span>
                       <span className="text-gray-500 text-xs ml-1">{inv.unit}</span>
                    </td>
                    <td className="px-6 py-4 text-center text-gray-500">
                      {inv.minStock} {inv.unit}
                    </td>
                    <td className="px-6 py-4 text-center">
                      {isLowStock ? (
                        <span className="bg-red-50 text-red-600 border border-red-200 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider">
                          Restock Segera
                        </span>
                      ) : (
                        <span className="bg-green-50 text-green-700 border border-green-200 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider">
                          Aman
                        </span>
                      )}
                    </td>
                    <td className="px-6 py-4 align-middle">
                      <div className="flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button className="w-8 h-8 rounded-lg outline-none hover:bg-slate-200 flex flex-col items-center justify-center text-slate-500 transition-colors border border-slate-200 bg-white">
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button className="w-8 h-8 rounded-lg outline-none hover:bg-red-50 hover:text-red-600 hover:border-red-200 bg-white flex flex-col items-center justify-center text-slate-500 transition-colors border border-slate-200">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
              
              {filteredInventory.length === 0 && (
                <tr>
                  <td colSpan={6} className="py-16 text-center">
                    <Box className="w-12 h-12 text-slate-300 mx-auto mb-3" />
                    <p className="text-gray-500 font-medium text-lg">Tidak ada data inventaris</p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
