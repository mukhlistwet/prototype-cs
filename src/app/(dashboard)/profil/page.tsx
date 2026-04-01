'use client';

import { useAuth } from '@/lib/auth-context';
import { Camera, LogOut, Mail, User as UserIcon } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function ProfilPage() {
  const { user, logout } = useAuth();
  const router = useRouter();

  if (!user) return null;

  const handleLogout = () => {
    logout();
    router.push('/login');
  };

  return (
    <div className="animate-in fade-in duration-300 max-w-md mx-auto py-6">
      <div className="text-center mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Profil Saya</h1>
        <p className="text-sm text-gray-500 mt-1">Kelola informasi akun Anda</p>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm mb-6">
        <div className="h-24 bg-gradient-to-r from-blue-600 to-blue-800"></div>
        <div className="px-6 pb-6 relative">
          <div className="flex justify-center -mt-12 mb-4 relative z-10">
            <div className="relative">
              <div className="w-24 h-24 rounded-full bg-slate-100 border-4 border-white flex items-center justify-center text-3xl font-bold text-blue-600 shadow-md">
                {user.name.charAt(0).toUpperCase()}
              </div>
              <button className="absolute bottom-0 right-0 w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center border-2 border-white hover:bg-blue-700 transition-colors shadow-sm">
                <Camera className="w-4 h-4" />
              </button>
            </div>
          </div>
          
          <div className="text-center mb-6">
            <h2 className="text-xl font-bold text-gray-900">{user.name}</h2>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-semibold mt-2 border border-blue-100 uppercase tracking-wide">
              {user.role}
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-center gap-4 p-3 bg-slate-50 rounded-xl border border-slate-100">
              <div className="w-10 h-10 rounded-lg bg-white flex items-center justify-center border border-slate-200 shadow-sm shrink-0">
                <Mail className="w-5 h-5 text-gray-400" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Email Akun</p>
                <p className="text-sm font-medium text-gray-900 truncate mt-0.5">{user.email}</p>
              </div>
            </div>

            <div className="flex items-center gap-4 p-3 bg-slate-50 rounded-xl border border-slate-100">
              <div className="w-10 h-10 rounded-lg bg-white flex items-center justify-center border border-slate-200 shadow-sm shrink-0">
                <UserIcon className="w-5 h-5 text-gray-400" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">ID Pegawai</p>
                <p className="text-sm font-mono font-medium text-gray-900 truncate mt-0.5 uppercase">{user.id}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm mb-6 p-4">
        <h3 className="text-sm font-semibold flex items-center gap-2 mb-4 text-gray-900 px-2 pt-2">
          Keamanan Akun
        </h3>
        <button className="w-full text-left px-4 py-3 rounded-xl hover:bg-slate-50 transition-colors border border-transparent hover:border-slate-200 text-sm font-medium text-gray-700 flex justify-between items-center group">
          Ubah Password
          <span className="text-xs px-2 py-0.5 rounded bg-slate-100 text-slate-500 font-normal group-hover:bg-blue-100 group-hover:text-blue-700 transition-colors">Perbarui</span>
        </button>
      </div>

      <button 
        onClick={handleLogout}
        className="w-full bg-white border border-red-200 hover:bg-red-50 text-red-600 font-semibold py-4 rounded-2xl shadow-sm transition-all active:scale-[0.98] flex items-center justify-center gap-2"
      >
        <LogOut className="w-5 h-5" /> Keluar dari Sistem
      </button>

      <div className="mt-8 text-center text-xs text-slate-400 mb-20 lg:mb-0">
        <p>CleanPro v1.0.0 Prototype</p>
      </div>
    </div>
  );
}
