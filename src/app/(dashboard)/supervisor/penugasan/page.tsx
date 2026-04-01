'use client';

import { useAuth } from '@/lib/auth-context';
import { getStaffByLocation, mockAssignments, mockLocations, mockScopes } from '@/lib/mock-data';
import { CalendarCheck, ChevronRight, Clock, Plus, Search } from 'lucide-react';
import { useState } from 'react';

export default function SupervisorPenugasan() {
  const { user } = useAuth();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('ALL');

  if (!user || user.role !== 'SUPERVISOR') return null;

  const myStaff = getStaffByLocation(user.locationId || '');
  const myStaffIds = myStaff.map(s => s.id);
  
  // Get assignments for my staff
  const assignments = mockAssignments.filter(a => myStaffIds.includes(a.staffId));

  const filteredAssignments = assignments
    .filter(a => filterStatus === 'ALL' || a.status === filterStatus)
    .filter(a => {
      if (!searchTerm) return true;
      const s = mockScopes.find(sc => sc.id === a.scopeId);
      const st = myStaff.find(st => st.id === a.staffId);
      return (s?.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
              st?.name.toLowerCase().includes(searchTerm.toLowerCase()));
    });

  const getStatusBadge = (status: string) => {
    switch(status) {
      case 'DONE': return <span className="bg-green-100 text-green-700 px-2.5 py-1 rounded-lg text-xs font-semibold border border-green-200">Selesai</span>;
      case 'IN_PROGRESS': return <span className="bg-blue-100 text-blue-700 px-2.5 py-1 rounded-lg text-xs font-semibold border border-blue-200">Berjalan</span>;
      default: return <span className="bg-slate-100 text-slate-700 px-2.5 py-1 rounded-lg text-xs font-semibold border border-slate-200">Pending</span>;
    }
  };

  const getLocationName = (id: string) => {
    const loc = mockLocations.find(l => l.id === id);
    return loc ? loc.name : 'Unknown';
  };

  return (
    <div className="animate-in fade-in duration-300">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Penugasan Staf</h1>
          <p className="text-sm text-gray-500 mt-1">Kelola dan pantau tugas harian staf di area Anda</p>
        </div>
        <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2.5 rounded-xl font-semibold shadow-lg shadow-blue-500/30 transition-all flex items-center justify-center gap-2">
          <CalendarCheck className="w-5 h-5" /> Generate Tugas Hari Ini
        </button>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden mb-6">
        <div className="p-4 sm:p-5 border-b border-slate-100 flex flex-col sm:flex-row gap-4 items-center justify-between bg-slate-50/50">
          <div className="relative w-full sm:max-w-xs">
            <Search className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input 
              type="text" 
              placeholder="Cari tugas atau staf..." 
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all text-sm"
            />
          </div>
          <div className="flex items-center gap-2 w-full sm:w-auto overflow-x-auto pb-1 sm:pb-0">
            {['ALL', 'PENDING', 'IN_PROGRESS', 'DONE'].map(status => (
              <button 
                key={status}
                onClick={() => setFilterStatus(status)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors border ${
                  filterStatus === status 
                    ? 'bg-blue-600 border-blue-600 text-white shadow-sm' 
                    : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                }`}
              >
                {status === 'ALL' ? 'Semua' : status === 'DONE' ? 'Selesai' : status === 'IN_PROGRESS' ? 'Berjalan' : 'Pending'}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-gray-600">
            <thead className="text-xs text-gray-500 uppercase bg-slate-50 border-b border-slate-100 hidden sm:table-header-group">
              <tr>
                <th className="px-6 py-4 font-semibold">Tugas & Lokasi</th>
                <th className="px-6 py-4 font-semibold">Petugas assigned</th>
                <th className="px-6 py-4 font-semibold">Waktu</th>
                <th className="px-6 py-4 font-semibold">Status</th>
                <th className="px-6 py-4 font-semibold text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredAssignments.map(task => {
                const scope = mockScopes.find(s => s.id === task.scopeId);
                const staff = myStaff.find(s => s.id === task.staffId);
                
                return (
                  <tr key={task.id} className="hover:bg-slate-50/80 transition-colors flex flex-col sm:table-row">
                    <td className="px-4 sm:px-6 py-4">
                      <div className="font-semibold text-gray-900 text-base sm:text-sm">{scope?.name}</div>
                      <div className="text-xs text-gray-500 mt-1">{getLocationName(scope?.locationId || '')}</div>
                      
                      {/* Mobile elements */}
                      <div className="flex items-center justify-between mt-3 sm:hidden">
                        <div className="flex items-center gap-2">
                          <div className="w-6 h-6 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center text-xs font-bold ring-2 ring-white">
                            {staff?.name.charAt(0)}
                          </div>
                          <span className="text-sm font-medium">{staff?.name}</span>
                        </div>
                        {getStatusBadge(task.status)}
                      </div>
                    </td>
                    <td className="px-6 py-4 hidden sm:table-cell">
                      <div className="flex items-center gap-2">
                        <div className="w-7 h-7 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center text-xs font-bold ring-2 ring-white shadow-sm">
                          {staff?.name.charAt(0)}
                        </div>
                        <span className="font-medium text-gray-700">{staff?.name}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 hidden sm:table-cell">
                      {task.status !== 'PENDING' ? (
                        <div className="text-xs">
                          <span className="text-slate-500">Mulai:</span> <span className="font-medium text-gray-900">{task.startedAt}</span>
                          {task.completedAt && <><br/><span className="text-slate-500">Selesai:</span> <span className="font-medium text-gray-900">{task.completedAt}</span></>}
                        </div>
                      ) : (
                        <span className="text-slate-400 text-xs italic">Belum mulai</span>
                      )}
                    </td>
                    <td className="px-6 py-4 hidden sm:table-cell">
                      {getStatusBadge(task.status)}
                    </td>
                    <td className="px-4 sm:px-6 py-3 sm:py-4 text-right border-t border-slate-100 sm:border-0">
                      <button className="text-blue-600 bg-blue-50 hover:bg-blue-100 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors inline-block w-full sm:w-auto text-center">
                        Edit
                      </button>
                    </td>
                  </tr>
                );
              })}
              {filteredAssignments.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-6 py-12 text-center text-gray-500">
                    Tidak ada data penugasan matching kriteria.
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
