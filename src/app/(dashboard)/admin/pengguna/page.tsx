'use client';

import { useAuth } from '@/lib/auth-context';
import { mockLocations, mockUsers } from '@/lib/mock-data';
import { Download, Edit2, Plus, Search, Trash2, Users } from 'lucide-react';
import { useState } from 'react';

export default function AdminPenggunaTab() {
  const { user } = useAuth();
  const [searchTerm, setSearchTerm] = useState('');
  const [roleFilter, setRoleFilter] = useState('ALL');

  if (!user || user.role !== 'ADMIN') return null;

  const filteredUsers = mockUsers.filter(u => {
    const matchRole = roleFilter === 'ALL' || u.role === roleFilter;
    const matchSearch = u.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                        u.email.toLowerCase().includes(searchTerm.toLowerCase());
    return matchRole && matchSearch;
  });

  const getRoleBadge = (role: string) => {
    switch (role) {
      case 'ADMIN': return <span className="bg-purple-100 text-purple-700 px-3 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider border border-purple-200">Admin</span>;
      case 'SUPERVISOR': return <span className="bg-amber-100 text-amber-700 px-3 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider border border-amber-200">Supervisor</span>;
      case 'STAF': return <span className="bg-green-100 text-green-700 px-3 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider border border-green-200">Staf</span>;
    }
  };

  const getLocationName = (id?: string) => {
    if (!id) return '-';
    const loc = mockLocations.find(l => l.id === id);
    return loc ? loc.name : '-';
  };

  return (
    <div className="animate-in fade-in duration-300">
      <div className="flex flex-col sm:flex-row justify-between sm:items-end gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Manajemen Pengguna</h1>
          <p className="text-sm text-gray-500 mt-1">Kelola data akun Admin, Supervisor, dan Staf CS</p>
        </div>
        <div className="flex gap-3">
          <button className="bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 px-4 py-2.5 rounded-xl font-semibold shadow-sm transition-all flex items-center justify-center gap-2">
            <Download className="w-5 h-5" /> <span className="hidden sm:inline">Export</span>
          </button>
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2.5 rounded-xl font-semibold shadow-lg shadow-blue-500/30 transition-all flex items-center justify-center gap-2">
            <Plus className="w-5 h-5" /> Tambah User
          </button>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden mb-6">
        <div className="p-4 sm:p-5 border-b border-slate-100 bg-slate-50/50 flex flex-col sm:flex-row gap-4 items-center justify-between">
          <div className="relative w-full sm:max-w-md">
            <Search className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input 
              type="text" 
              placeholder="Cari nama atau email..." 
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all text-sm shadow-sm"
            />
          </div>
          <div className="flex bg-white border border-slate-200 p-1 rounded-xl w-full sm:w-auto shadow-sm">
            {['ALL', 'SUPERVISOR', 'STAF', 'ADMIN'].map(role => (
              <button 
                key={role}
                onClick={() => setRoleFilter(role)}
                className={`flex-1 sm:flex-none px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  roleFilter === role ? 'bg-blue-50 text-blue-700 shadow-sm' : 'text-slate-500 hover:text-slate-700'
                }`}
              >
                {role === 'ALL' ? 'Semua' : role}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto min-h-[400px]">
          <table className="w-full text-left text-sm text-gray-600">
            <thead className="bg-white border-b border-slate-200 text-gray-500 font-semibold text-xs uppercase tracking-wider">
              <tr>
                <th className="px-6 py-4">Nama User</th>
                <th className="px-6 py-4">Role</th>
                <th className="px-6 py-4">Penempatan</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-center">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredUsers.map(u => (
                <tr key={u.id} className="hover:bg-slate-50 transition-colors group">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-slate-100 text-slate-500 flex items-center justify-center font-bold text-lg border border-slate-200 shrink-0">
                        {u.name.charAt(0)}
                      </div>
                      <div className="min-w-0">
                        <div className="font-bold text-gray-900 text-sm truncate">{u.name} <span className="text-gray-400 font-mono font-normal ml-1">#{u.id}</span></div>
                        <div className="text-xs text-gray-500 mt-0.5 truncate">{u.email}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 align-middle">
                    {getRoleBadge(u.role)}
                  </td>
                  <td className="px-6 py-4 align-middle">
                    <span className="text-gray-700 font-medium">{getLocationName(u.locationId)}</span>
                  </td>
                  <td className="px-6 py-4 align-middle">
                    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold ${
                      u.isActive ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'
                    }`}>
                      <span className={`w-1.5 h-1.5 rounded-full ${u.isActive ? 'bg-green-500' : 'bg-red-500'}`}></span>
                      {u.isActive ? 'Aktif' : 'Nonaktif'}
                    </span>
                  </td>
                  <td className="px-6 py-4 align-middle">
                    <div className="flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button className="w-8 h-8 rounded-lg outline-none hover:bg-slate-200 flex flex-col items-center justify-center text-slate-500 transition-colors">
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button className="w-8 h-8 rounded-lg outline-none hover:bg-red-50 hover:text-red-600 flex flex-col items-center justify-center text-slate-500 transition-colors">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              
              {filteredUsers.length === 0 && (
                <tr>
                  <td colSpan={5} className="py-16 text-center">
                    <Users className="w-12 h-12 text-slate-300 mx-auto mb-3" />
                    <p className="text-gray-500 font-medium text-lg">Tidak ada data pengguna</p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        <div className="p-4 border-t border-slate-100 bg-slate-50 text-sm text-slate-500 flex justify-between items-center">
          <p>Menampilkan <span className="font-bold text-gray-900">{filteredUsers.length}</span> dari <span className="font-bold text-gray-900">{mockUsers.length}</span> pengguna</p>
          <div className="flex gap-1">
            <button disabled className="px-3 py-1 border rounded bg-white text-slate-300 pointer-events-none">Prev</button>
            <button className="px-3 py-1 border rounded bg-white text-slate-700">Next</button>
          </div>
        </div>
      </div>
    </div>
  );
}
