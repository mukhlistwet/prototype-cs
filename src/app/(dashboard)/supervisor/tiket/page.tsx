'use client';

import { useAuth } from '@/lib/auth-context';
import { getStaffByLocation, mockLocations, mockTickets, mockUsers } from '@/lib/mock-data';
import { AlertCircle, Calendar, CheckCircle, Clock, MapPin, Search, Ticket as TicketIcon } from 'lucide-react';
import { useState } from 'react';

export default function SupervisorTiket() {
  const { user } = useAuth();
  const [filter, setFilter] = useState('ALL');
  
  if (!user || user.role !== 'SUPERVISOR') return null;

  // Real app: filter tickets by supervisor's location tree
  const tickets = mockTickets;
  
  const filteredTickets = tickets.filter(t => filter === 'ALL' || t.status === filter);

  const getUrgencyBadge = (priority: string) => {
    switch(priority) {
      case 'URGENT': return <span className="bg-red-100 text-red-700 px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase border border-red-200">Sangat Mendesak</span>;
      case 'HIGH': return <span className="bg-orange-100 text-orange-700 px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase border border-orange-200">Tinggi</span>;
      case 'MEDIUM': return <span className="bg-amber-100 text-amber-700 px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase border border-amber-200">Sedang</span>;
      default: return <span className="bg-slate-100 text-slate-700 px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase border border-slate-200">Rendah</span>;
    }
  };

  const getStatusBadge = (status: string) => {
    switch(status) {
      case 'OPEN': return <span className="bg-amber-50 text-amber-600 px-2.5 py-1 rounded-lg text-xs font-semibold border border-amber-200 shadow-sm">Baru (Belum Assign)</span>;
      case 'IN_PROGRESS': return <span className="bg-blue-50 text-blue-600 px-2.5 py-1 rounded-lg text-xs font-semibold border border-blue-200 shadow-sm">Sedang Dikerjakan</span>;
      case 'RESOLVED': return <span className="bg-green-50 text-green-600 px-2.5 py-1 rounded-lg text-xs font-semibold border border-green-200 shadow-sm">Selesai (Butuh Tutup)</span>;
      case 'CLOSED': return <span className="bg-slate-50 text-slate-500 px-2.5 py-1 rounded-lg text-xs font-semibold border border-slate-200 shadow-sm">Ditutup</span>;
    }
  };

  const getLocationName = (id: string) => mockLocations.find(l => l.id === id)?.name || 'Unknown';
  const getUserName = (id: string) => mockUsers.find(u => u.id === id)?.name || 'Unknown';
  
  const myStaff = getStaffByLocation(user.locationId || '');

  return (
    <div className="animate-in fade-in duration-300">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8 gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Manajemen Tiket</h1>
          <p className="text-gray-500 mt-1">Kelola dan tugaskan tiket ke staf teknisi/CS</p>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden mb-6">
        <div className="p-4 sm:p-5 border-b border-slate-100 flex flex-col sm:flex-row gap-4 items-center justify-between bg-slate-50/50">
          <div className="relative w-full sm:max-w-xs">
            <Search className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input 
              type="text" 
              placeholder="Cari ID tiket, judul..." 
              className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all text-sm shadow-sm"
            />
          </div>
          <div className="flex items-center gap-2 w-full sm:w-auto overflow-x-auto pb-1 sm:pb-0">
            {['ALL', 'OPEN', 'IN_PROGRESS', 'RESOLVED'].map(st => (
              <button 
                key={st}
                onClick={() => setFilter(st)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap transition-colors border shadow-sm ${
                  filter === st 
                    ? 'bg-blue-600 border-blue-600 text-white' 
                    : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                }`}
              >
                {st === 'ALL' ? 'Semua' : st === 'OPEN' ? 'Baru' : st === 'IN_PROGRESS' ? 'Berjalan' : 'Butuh Close'}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1">
          {filteredTickets.map(ticket => (
            <div key={ticket.id} className="p-5 border-b border-slate-100 hover:bg-slate-50 transition-colors flex flex-col xl:flex-row gap-6">
              
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-xs font-mono font-bold text-gray-400 px-2 py-1 bg-slate-100 rounded-md">#{ticket.id.toUpperCase()}</span>
                  {getUrgencyBadge(ticket.priority)}
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-1">{ticket.title}</h3>
                <p className="text-sm text-gray-600 mb-4 line-clamp-2 pr-4">{ticket.description}</p>
                
                <div className="flex flex-wrap items-center gap-4 text-xs">
                  <span className="flex items-center gap-1.5 text-gray-500 font-medium">
                    <MapPin className="w-4 h-4 text-gray-400" /> {getLocationName(ticket.locationId)}
                  </span>
                  <span className="flex items-center gap-1.5 text-gray-500 font-medium border-l border-slate-200 pl-4 items-center">
                    <AlertCircle className="w-4 h-4 text-gray-400" /> Oleh: <span className="text-gray-900 font-semibold">{getUserName(ticket.reportedBy)}</span>
                  </span>
                  <span className="flex items-center gap-1.5 text-gray-500 font-medium border-l border-slate-200 pl-4 items-center">
                    <Calendar className="w-4 h-4 text-gray-400" /> {new Date(ticket.createdAt).toLocaleString('id-ID')}
                  </span>
                </div>
              </div>

              <div className="w-full xl:w-72 bg-slate-50 rounded-xl border border-slate-200 p-4 flex flex-col shadow-inner">
                <div className="flex items-center justify-between mb-4">
                  <h4 className="font-semibold text-gray-700 text-sm">Status Delegasi</h4>
                  {getStatusBadge(ticket.status)}
                </div>
                
                {ticket.status === 'OPEN' ? (
                  <div className="flex-1 flex flex-col justify-end">
                    <select className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-sm mb-2 outline-none focus:border-blue-500 shadow-sm appearance-none">
                      <option value="">-- Tugaskan ke staf --</option>
                      {myStaff.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
                    </select>
                    <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 rounded-lg text-sm transition-colors shadow-md shadow-blue-600/20 active:scale-[0.98]">
                      Assign Tim CS
                    </button>
                  </div>
                ) : ticket.status === 'IN_PROGRESS' ? (
                  <div className="flex-1 flex flex-col justify-end">
                     <p className="text-sm text-gray-600 flex justify-between mb-3 bg-white p-2 rounded-lg border border-slate-100 shadow-sm">
                      <span className="font-semibold">{getUserName(ticket.assignedTo || '')}</span>
                      <span className="text-blue-600 flex items-center gap-1 text-xs font-bold"><Clock className="w-3 h-3" /> Berjalan</span>
                     </p>
                     <button className="w-full bg-slate-200 text-slate-500 font-bold py-2 rounded-lg text-sm border border-slate-300 pointer-events-none">
                      Menunggu Perbaikan
                     </button>
                  </div>
                ) : (
                  <div className="flex-1 flex flex-col justify-end">
                     <p className="text-sm text-gray-600 flex justify-between mb-3 bg-white p-2 rounded-lg border border-slate-100 shadow-sm">
                      <span className="font-semibold">{getUserName(ticket.assignedTo || '')}</span>
                      <span className="text-green-600 flex items-center gap-1 text-xs font-bold"><CheckCircle className="w-3 h-3" /> Selesai</span>
                     </p>
                     <button className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-2 rounded-lg text-sm transition-colors shadow-md shadow-green-600/30 flex justify-center items-center gap-2 active:scale-[0.98]">
                      <CheckCircle className="w-4 h-4" /> Verifikasi & Tutup
                     </button>
                  </div>
                )}
              </div>
            </div>
          ))}

          {filteredTickets.length === 0 && (
            <div className="text-center py-16">
              <TicketIcon className="w-16 h-16 text-slate-200 mx-auto mb-4" />
              <h3 className="text-gray-900 font-semibold text-xl">Belum ada tiket</h3>
              <p className="text-gray-500 mt-1">Sistem tidak menemukan data tiket matching.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
