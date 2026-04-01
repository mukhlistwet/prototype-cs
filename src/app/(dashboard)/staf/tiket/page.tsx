'use client';

import { useAuth } from '@/lib/auth-context';
import { mockLocations, mockTickets } from '@/lib/mock-data';
import { AlertCircle, CheckCircle2, CircleDashed, Clock, MapPin, Plus, Ticket } from 'lucide-react';
import Link from 'next/link';

export default function StafTiketPage() {
  const { user } = useAuth();
  
  if (!user) return null;

  const myTickets = mockTickets.filter(t => t.reportedBy === user.id);

  const getUrgencyColor = (priority: string) => {
    switch(priority) {
      case 'URGENT': return 'bg-red-100 text-red-700 border-red-200';
      case 'HIGH': return 'bg-orange-100 text-orange-700 border-orange-200';
      case 'MEDIUM': return 'bg-amber-100 text-amber-700 border-amber-200';
      default: return 'bg-slate-100 text-slate-700 border-slate-200';
    }
  };

  const getStatusIcon = (status: string) => {
    switch(status) {
      case 'OPEN': return <AlertCircle className="w-5 h-5 text-amber-500" />;
      case 'IN_PROGRESS': return <CircleDashed className="w-5 h-5 text-blue-500 animate-[spin_3s_linear_infinite]" />;
      case 'RESOLVED': return <CheckCircle2 className="w-5 h-5 text-green-500" />;
      default: return <CheckCircle2 className="w-5 h-5 text-slate-500" />;
    }
  };
  
  const getStatusText = (status: string) => {
    switch(status) {
      case 'OPEN': return 'Menunggu';
      case 'IN_PROGRESS': return 'Dikerjakan';
      case 'RESOLVED': return 'Selesai';
      default: return 'Ditutup';
    }
  };

  const getLocationName = (id: string) => {
    const loc = mockLocations.find(l => l.id === id);
    return loc ? loc.name : 'Unknown';
  };

  return (
    <div className="animate-in fade-in duration-300">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-gray-900">Tiket Saya</h1>
          <p className="text-sm text-gray-500 mt-1">Laporan kerusakan atau masalah</p>
        </div>
        <Link 
          href="/staf/tiket/baru"
          className="bg-blue-600 text-white p-2 sm:px-4 sm:py-2.5 rounded-xl hover:bg-blue-700 transition-colors shadow-lg shadow-blue-500/30 flex items-center gap-2"
        >
          <Plus className="w-5 h-5" />
          <span className="hidden sm:inline font-semibold">Buat Tiket</span>
        </Link>
      </div>

      <div className="space-y-4 mb-20">
        {myTickets.length > 0 ? (
          myTickets.map(ticket => (
            <div key={ticket.id} className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden hover:border-blue-200 hover:shadow-md transition-all">
              <div className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <span className="text-xs font-semibold text-gray-500">#{ticket.id.toUpperCase()}</span>
                    <span className={`text-[10px] items-center flex gap-1 font-bold px-2 py-0.5 rounded border uppercase ${getUrgencyColor(ticket.priority)}`}>
                      {ticket.priority}
                    </span>
                    <div className="flex items-center gap-1.5 ml-auto sm:hidden text-xs text-gray-400">
                      <Clock className="w-3.5 h-3.5" />
                      {new Date(ticket.createdAt).toLocaleDateString('id-ID')}
                    </div>
                  </div>
                  <h3 className="font-bold text-gray-900text-base mb-1">{ticket.title}</h3>
                  <p className="text-sm text-gray-500 line-clamp-2 mr-4">{ticket.description}</p>
                  
                  <div className="flex flex-wrap items-center gap-4 mt-3">
                    <div className="flex items-center gap-1.5 text-xs text-gray-500 bg-slate-50 px-2 py-1 rounded-md border border-slate-100">
                      <MapPin className="w-3.5 h-3.5 flex-shrink-0" />
                      <span className="truncate max-w-[150px]">{getLocationName(ticket.locationId)}</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center sm:items-end justify-between sm:flex-col shrink-0 gap-3 border-t sm:border-t-0 border-slate-100 pt-3 sm:pt-0">
                  <div className="hidden sm:flex items-center gap-1.5 text-xs text-gray-400">
                    <Clock className="w-3.5 h-3.5 flex-shrink-0" />
                    {new Date(ticket.createdAt).toLocaleDateString('id-ID')}
                  </div>
                  <div className="flex items-center gap-2 bg-slate-50 px-3 py-1.5 rounded-lg border border-slate-100">
                    {getStatusIcon(ticket.status)}
                    <span className="text-sm font-semibold text-gray-700">{getStatusText(ticket.status)}</span>
                  </div>
                </div>

              </div>
            </div>
          ))
        ) : (
          <div className="text-center py-16 bg-white rounded-xl border border-slate-200 border-dashed">
            <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4">
              <Ticket className="w-8 h-8 text-slate-400" />
            </div>
            <h3 className="text-gray-900 font-medium text-lg">Belum ada tiket</h3>
            <p className="text-sm text-gray-500 mt-1 mb-6">Anda belum melaporkan masalah apapun.</p>
            <Link 
              href="/staf/tiket/baru"
              className="inline-flex items-center gap-2 text-blue-600 bg-blue-50 px-4 py-2 rounded-lg font-medium hover:bg-blue-100 transition-colors"
            >
              <Plus className="w-4 h-4" /> Buat Laporan Baru
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
