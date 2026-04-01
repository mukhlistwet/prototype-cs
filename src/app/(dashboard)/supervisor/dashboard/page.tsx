'use client';

import { useAuth } from '@/lib/auth-context';
import { getStaffByLocation, mockAssignments, mockLocations, mockMonitorings, mockTickets, mockUsers } from '@/lib/mock-data';
import { Activity, AlertCircle, CheckCircle2, ChevronRight, ClipboardList, Map as MapIcon, Users } from 'lucide-react';
import Link from 'next/link';
import { useEffect, useState } from 'react';

export default function SupervisorDashboard() {
  const { user } = useAuth();
  
  const [currentDate, setCurrentDate] = useState('');
  useEffect(() => {
    const today = new Date();
    const options: Intl.DateTimeFormatOptions = { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' };
    setCurrentDate(today.toLocaleDateString('id-ID', options));
  }, []);

  if (!user || user.role !== 'SUPERVISOR') return null;

  const myLocation = mockLocations.find(l => l.id === user.locationId);
  const myStaff = getStaffByLocation(user.locationId || '');
  
  const todayAssignments = mockAssignments; // In real app, filter by location & today
  const pendingTasks = todayAssignments.filter(a => a.status !== 'DONE').length;
  const doneTasks = todayAssignments.filter(a => a.status === 'DONE').length;
  const totalTasks = todayAssignments.length;
  const progressPercent = totalTasks === 0 ? 0 : Math.round((doneTasks / totalTasks) * 100);

  const pendingMonitorings = mockMonitorings.filter(m => m.status === 'SUBMITTED').length;
  const criticalTickets = mockTickets.filter(t => t.status === 'OPEN' || t.status === 'IN_PROGRESS');

  return (
    <div className="animate-in fade-in duration-300">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Halo, {user.name} 👋</h1>
          <p className="text-gray-500 mt-1 flex items-center gap-1.5"><MapIcon className="w-4 h-4 text-gray-400" /> {myLocation?.name || 'Area Supervisor'}</p>
        </div>
        <div className="bg-white px-4 py-2 rounded-xl border border-slate-200 shadow-sm text-sm font-semibold text-gray-600 self-start sm:self-auto">
          {currentDate}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-8">
        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-gray-600 text-sm">Progress Hari Ini</h3>
            <div className="p-2 bg-blue-50 text-blue-600 rounded-lg"><Activity className="w-5 h-5" /></div>
          </div>
          <div className="flex items-baseline gap-2">
            <h2 className="text-3xl font-bold text-gray-900">{progressPercent}%</h2>
            <span className="text-sm font-medium text-gray-500">{doneTasks}/{totalTasks} Selesai</span>
          </div>
          <div className="w-full bg-slate-100 rounded-full h-2 mt-4 overflow-hidden border border-slate-200">
            <div className="bg-blue-600 h-2 rounded-full transition-all duration-1000" style={{ width: `${progressPercent}%` }}></div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-gray-600 text-sm">Review Monitoring</h3>
            <div className={`p-2 rounded-lg ${pendingMonitorings > 0 ? 'bg-amber-50 text-amber-600 animate-pulse' : 'bg-slate-50 text-slate-500'}`}><ClipboardList className="w-5 h-5" /></div>
          </div>
          <div className="flex items-baseline gap-2">
            <h2 className="text-3xl font-bold text-gray-900">{pendingMonitorings}</h2>
          </div>
          <p className="text-sm font-medium text-gray-500 mt-4">Pekerjaan menunggu di-review</p>
        </div>

        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-gray-600 text-sm">Staf Aktif</h3>
            <div className="p-2 bg-green-50 text-green-600 rounded-lg"><Users className="w-5 h-5" /></div>
          </div>
          <div className="flex items-baseline gap-2">
            <h2 className="text-3xl font-bold text-gray-900">{myStaff.length}</h2>
          </div>
          <div className="flex -space-x-2 mt-4 p-1">
            {myStaff.slice(0, 4).map((s, i) => (
              <div key={i} className="w-8 h-8 rounded-full bg-gradient-to-br from-green-400 to-green-600 ring-2 ring-white flex items-center justify-center text-[10px] text-white font-bold border-2 border-green-700/20 shadow-sm">
                {s.name.charAt(0)}
              </div>
            ))}
            {myStaff.length > 4 && (
              <div className="w-8 h-8 rounded-full bg-slate-100 ring-2 ring-white flex items-center justify-center text-xs font-semibold text-slate-500 border-2 border-slate-200">
                +{myStaff.length - 4}
              </div>
            )}
            {myStaff.length === 0 && <span className="text-xs text-slate-400 italic">Belum ada data</span>}
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-gray-600 text-sm">Insiden/Tiket</h3>
            <div className="p-2 bg-red-50 text-red-600 rounded-lg"><AlertCircle className="w-5 h-5" /></div>
          </div>
          <div className="flex items-baseline gap-2">
            <h2 className="text-3xl font-bold text-gray-900">{criticalTickets.length}</h2>
          </div>
          <p className="text-sm font-medium text-gray-500 mt-4">Tiket terbuka & berjalan</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col">
          <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between flex-shrink-0">
            <h2 className="font-bold text-gray-900 flex items-center gap-2">
              <ClipboardList className="w-5 h-5 text-amber-500" /> Butuh Review Segera
            </h2>
            <Link href="/supervisor/monitoring" className="text-sm text-blue-600 font-semibold hover:text-blue-700 flex items-center gap-1 group">
              Lihat Semua <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
          <div className="p-0 flex-1 flex flex-col justify-center">
            {pendingMonitorings > 0 ? (
              <div className="divide-y divide-slate-100 h-full overflow-y-auto max-h-[400px]">
                {mockMonitorings.filter(m => m.status === 'SUBMITTED').map(m => {
                  const task = mockAssignments.find(a => a.id === m.assignmentId);
                  const staff = mockUsers.find(u => u.id === task?.staffId); // mockUsers is not imported, let's just use myStaff or a helper
                  return (
                    <div key={m.id} className="p-6 flex items-center justify-between hover:bg-slate-50 transition-colors">
                      <div className="flex items-center gap-4">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={m.photoUrl} alt="Thumbnail" className="w-16 h-16 rounded-xl object-cover border border-slate-200 shadow-sm" />
                        <div>
                          <p className="font-bold text-gray-900 text-base">{task?.scopeId ? 'Tugas Selesai' : 'Tidak Diketahui'}</p>
                          <p className="text-sm text-gray-500 mt-0.5">Oleh Staf ID: {task?.staffId}</p>
                        </div>
                      </div>
                      <Link href="/supervisor/monitoring" className="px-4 py-2 bg-blue-50 text-blue-700 rounded-lg text-sm font-semibold hover:bg-blue-100 transition-colors border border-blue-100">
                        Review
                      </Link>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="text-center py-10">
                <CheckCircle2 className="w-12 h-12 text-green-400 mx-auto mb-3" />
                <p className="text-gray-500 font-medium text-lg">Semua tugas clear!</p>
                <p className="text-sm text-gray-400 mt-1">Tidak ada pekerjaan yang menunggu review.</p>
              </div>
            )}
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
            <h2 className="font-bold text-gray-900 flex items-center gap-2">
              <AlertCircle className="w-5 h-5 text-red-500" /> Tiket Prioritas
            </h2>
            <Link href="/supervisor/tiket" className="text-sm text-blue-600 font-semibold hover:text-blue-700 flex items-center gap-1 group">
              Ke Tiket <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
          <div className="divide-y divide-slate-100 max-h-[400px] overflow-y-auto">
            {criticalTickets.slice(0, 3).map(ticket => (
              <div key={ticket.id} className="p-6 hover:bg-slate-50 transition-colors group">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-bold text-gray-900 text-base group-hover:text-blue-700 transition-colors">{ticket.title}</h3>
                  <span className={`text-[10px] items-center flex gap-1 font-bold px-2 py-0.5 rounded border uppercase ${
                    ticket.priority === 'HIGH' || ticket.priority === 'URGENT' ? 'bg-red-100 text-red-700 border-red-200' : 'bg-amber-100 text-amber-700 border-amber-200'
                  }`}>
                    {ticket.priority}
                  </span>
                </div>
                <p className="text-sm text-gray-500 line-clamp-2">{ticket.description}</p>
              </div>
            ))}
            {criticalTickets.length === 0 && (
              <div className="text-center py-10">
                <CheckCircle2 className="w-12 h-12 text-green-400 mx-auto mb-3" />
                <p className="text-gray-500 font-medium text-lg">Tidak ada masalah!</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
