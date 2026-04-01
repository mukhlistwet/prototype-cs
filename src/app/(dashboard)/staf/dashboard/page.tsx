'use client';

import { useAuth } from '@/lib/auth-context';
import { mockAssignments, mockTickets } from '@/lib/mock-data';
import { 
  AlertCircle, CheckCircle2, ClipboardList, MapPin, 
  Megaphone, Package, Ticket 
} from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

export default function StafDashboard() {
  const { user } = useAuth();
  const router = useRouter();
  
  const [hasCheckedIn, setHasCheckedIn] = useState(false);

  // Client-safe date rendering
  const [currentDate, setCurrentDate] = useState('');
  useEffect(() => {
    const today = new Date();
    const options: Intl.DateTimeFormatOptions = { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' };
    setCurrentDate(today.toLocaleDateString('id-ID', options));
  }, []);

  if (!user) return null;

  // Stats
  const myTasks = mockAssignments.filter(a => a.staffId === user.id);
  const pendingTasks = myTasks.filter(a => a.status === 'PENDING').length;
  const doneTasks = myTasks.filter(a => a.status === 'DONE').length;
  
  const myTickets = mockTickets.filter(t => t.reportedBy === user.id && t.status !== 'CLOSED');

  return (
    <div className="animate-in fade-in duration-300">
      <div className="mb-6">
        <h1 className="text-xl sm:text-2xl font-bold text-gray-900">Selamat Pagi, {user.name.split(' ')[0]} 👋</h1>
        <p className="text-sm text-gray-500 mt-1">{currentDate}</p>
      </div>

      {/* Attendance Card */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-2xl p-5 sm:p-6 mb-6 text-white shadow-lg shadow-blue-500/20">
        <div className="flex items-center justify-between mb-4">
          <div>
            <p className="text-blue-100 text-sm">Status Kehadiran</p>
            <p className="text-lg font-bold mt-1">
              {hasCheckedIn ? 'Sudah Absen — 08:01' : 'Belum Absen'}
            </p>
          </div>
          <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
            <MapPin className="w-6 h-6 text-white" />
          </div>
        </div>
        <button 
          onClick={() => {
            if (!hasCheckedIn) router.push('/staf/absensi');
            else alert('Anda sudah absen keluar.');
          }}
          className="w-full bg-white text-blue-700 font-semibold py-3.5 rounded-xl hover:bg-blue-50 transition-all duration-200 active:scale-[0.98] text-sm sm:text-base flex items-center justify-center gap-2"
        >
          📍 {hasCheckedIn ? 'Absen Keluar' : 'Absen Masuk Sekarang'}
        </button>
        {/* DEV HACK */}
        <button className="absolute opacity-0 w-10 h-10 right-0" onClick={() => setHasCheckedIn(!hasCheckedIn)}></button>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 mb-6">
        <div className="bg-white rounded-xl p-4 border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
          <div className="w-9 h-9 rounded-lg bg-amber-100 flex items-center justify-center mb-2">
            <ClipboardList className="w-5 h-5 text-amber-600" />
          </div>
          <p className="text-2xl font-bold text-gray-900">{pendingTasks}</p>
          <p className="text-xs text-gray-500 mt-0.5">Tugas Pending</p>
        </div>
        <div className="bg-white rounded-xl p-4 border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
          <div className="w-9 h-9 rounded-lg bg-green-100 flex items-center justify-center mb-2">
            <CheckCircle2 className="w-5 h-5 text-green-600" />
          </div>
          <p className="text-2xl font-bold text-gray-900">{doneTasks}</p>
          <p className="text-xs text-gray-500 mt-0.5">Selesai</p>
        </div>
        <div className="bg-white rounded-xl p-4 border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
          <div className="w-9 h-9 rounded-lg bg-red-100 flex items-center justify-center mb-2">
            <AlertCircle className="w-5 h-5 text-red-600" />
          </div>
          <p className="text-2xl font-bold text-gray-900">{myTickets.length}</p>
          <p className="text-xs text-gray-500 mt-0.5">Tiket Aktif</p>
        </div>
        <div className="bg-white rounded-xl p-4 border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
          <div className="w-9 h-9 rounded-lg bg-blue-100 flex items-center justify-center mb-2">
            <Package className="w-5 h-5 text-blue-600" />
          </div>
          <p className="text-2xl font-bold text-gray-900">0</p>
          <p className="text-xs text-gray-500 mt-0.5">Permintaan</p>
        </div>
      </div>

      {/* Quick Actions */}
      <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-3">Aksi Cepat</h2>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
        <Link href="/staf/tugas" className="flex flex-col items-center gap-2 bg-white rounded-xl p-4 border border-slate-100 hover:border-blue-200 hover:bg-blue-50/50 transition-all duration-200 active:scale-[0.97]">
          <div className="w-11 h-11 rounded-xl bg-blue-100 flex items-center justify-center"><ClipboardList className="w-5 h-5 text-blue-600" /></div>
          <span className="text-xs font-medium text-gray-700">Tugas Hari Ini</span>
        </Link>
        <Link href="/staf/tiket" className="flex flex-col items-center gap-2 bg-white rounded-xl p-4 border border-slate-100 hover:border-amber-200 hover:bg-amber-50/50 transition-all duration-200 active:scale-[0.97]">
          <div className="w-11 h-11 rounded-xl bg-amber-100 flex items-center justify-center"><Ticket className="w-5 h-5 text-amber-600" /></div>
          <span className="text-xs font-medium text-gray-700">Tiket</span>
        </Link>
        <Link href="/staf/permintaan" className="flex flex-col items-center gap-2 bg-white rounded-xl p-4 border border-slate-100 hover:border-green-200 hover:bg-green-50/50 transition-all duration-200 active:scale-[0.97]">
          <div className="w-11 h-11 rounded-xl bg-green-100 flex items-center justify-center"><Package className="w-5 h-5 text-green-600" /></div>
          <span className="text-xs font-medium text-gray-700">Minta Barang</span>
        </Link>
      </div>

      {/* Announcement */}
      <div className="bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200 rounded-xl p-4 mb-4">
        <div className="flex items-start gap-3">
          <div className="w-8 h-8 rounded-lg bg-amber-100 flex items-center justify-center flex-shrink-0 mt-0.5">
            <Megaphone className="w-4 h-4 text-amber-600" />
          </div>
          <div>
            <p className="font-semibold text-sm text-amber-900">Pengumuman</p>
            <p className="text-xs text-amber-700 mt-1">Jadwal cuci karpet area lobby dilaksanakan hari Jumat, 4 April 2026. Harap koordinasi dengan Supervisor.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
