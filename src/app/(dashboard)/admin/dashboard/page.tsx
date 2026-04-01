'use client';

import { useAuth } from '@/lib/auth-context';
import { mockAssignments, mockLocations, mockTickets, mockUsers } from '@/lib/mock-data';
import { Activity, Building2, Ticket as TicketIcon, Users } from 'lucide-react';

export default function AdminDashboard() {
  const { user } = useAuth();
  if (!user || user.role !== 'ADMIN') return null;

  const totalUsers = mockUsers.length;
  const totalLocations = mockLocations.length;
  const activeTickets = mockTickets.filter(t => t.status !== 'CLOSED').length;
  const todayTasks = mockAssignments.length;
  
  const doneTasks = mockAssignments.filter(a => a.status === 'DONE').length;
  const progressPercent = todayTasks === 0 ? 0 : Math.round((doneTasks / todayTasks) * 100);

  return (
    <div className="animate-in fade-in duration-300">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Dashboard Utama</h1>
        <p className="text-sm text-gray-500 mt-1">Ringkasan operasional sistem CleanPro</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-8">
        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-gray-600 text-sm">Total Pengguna</h3>
            <div className="p-2 bg-blue-50 text-blue-600 rounded-lg"><Users className="w-5 h-5" /></div>
          </div>
          <div className="flex items-baseline gap-2">
            <h2 className="text-3xl font-bold text-gray-900">{totalUsers}</h2>
            <span className="text-sm font-medium text-gray-500">Akun Aktif</span>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-gray-600 text-sm">Titik Lokasi</h3>
            <div className="p-2 bg-purple-50 text-purple-600 rounded-lg"><Building2 className="w-5 h-5" /></div>
          </div>
          <div className="flex items-baseline gap-2">
            <h2 className="text-3xl font-bold text-gray-900">{totalLocations}</h2>
            <span className="text-sm font-medium text-gray-500">Area & Ruangan</span>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-gray-600 text-sm">Tiket Aktif</h3>
            <div className="p-2 bg-amber-50 text-amber-600 rounded-lg"><TicketIcon className="w-5 h-5" /></div>
          </div>
          <div className="flex items-baseline gap-2">
            <h2 className="text-3xl font-bold text-gray-900">{activeTickets}</h2>
            <span className="text-sm font-medium text-gray-500">Perlu Penanganan</span>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-gray-600 text-sm">Penyelesaian Hari Ini</h3>
            <div className="p-2 bg-green-50 text-green-600 rounded-lg"><Activity className="w-5 h-5" /></div>
          </div>
          <div className="flex items-baseline gap-2">
            <h2 className="text-3xl font-bold text-gray-900">{progressPercent}%</h2>
            <span className="text-sm font-medium text-gray-500">Tugas Harian</span>
          </div>
          <div className="w-full bg-slate-100 rounded-full h-2 mt-4 overflow-hidden border border-slate-200">
            <div className="bg-green-500 h-2 rounded-full transition-all duration-1000" style={{ width: `${progressPercent}%` }}></div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 flex flex-col items-center justify-center min-h-[400px]">
         <Activity className="w-16 h-16 text-slate-300 mb-4" />
         <h2 className="text-lg font-semibold text-gray-900">Grafik Kinerja Bulanan</h2>
         <p className="text-gray-500 text-sm">Chart komponen akan dimuat di sini menggunakan library Recharts/Chart.js pada tahap integrasi backend.</p>
      </div>
    </div>
  );
}
