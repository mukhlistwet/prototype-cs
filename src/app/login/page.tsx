'use client';

import { useAuth } from '@/lib/auth-context';
import { Eye, EyeOff, HardHat, Lock, Mail, Shield, Sparkles } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

export default function LoginPage() {
  const { login, user, isLoading } = useAuth();
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');

  useEffect(() => {
    if (!isLoading && user) {
      router.push(`/${user.role.toLowerCase()}/dashboard`);
    }
  }, [user, isLoading, router]);

  const handleLogin = (e?: React.FormEvent) => {
    e?.preventDefault();
    const success = login(email || 'staf'); // Default to staf if empty
    if (success) {
      // The useEffect will catch the user change and redirect
    } else {
      alert('Email tidak ditemukan di mock data. Gunakan tombol demo di bawah.');
    }
  };

  const loginAs = (role: 'admin' | 'supervisor' | 'staf') => {
    login(role);
  };

  if (isLoading || user) return null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-blue-700 to-blue-500 flex flex-col lg:flex-row">
      {/* Left Side: Branding */}
      <div className="hidden lg:flex lg:w-1/2 xl:w-3/5 flex-col justify-center items-center p-12 xl:p-20 relative overflow-hidden">
        <div className="absolute top-20 left-20 w-64 h-64 bg-white/5 rounded-full animate-[pulse_6s_ease-in-out_infinite]"></div>
        <div className="absolute bottom-32 right-16 w-48 h-48 bg-white/5 rounded-full animate-[pulse_6s_ease-in-out_infinite]" style={{ animationDelay: '2s' }}></div>
        
        <div className="relative z-10 max-w-lg text-center">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-white/10 rounded-2xl mb-8 backdrop-blur-sm border border-white/20">
            <Sparkles className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-4xl xl:text-5xl font-bold text-white mb-4">CleanPro</h1>
          <p className="text-lg xl:text-xl text-blue-100 mb-8">Sistem Manajemen Cleaning Service</p>
          <div className="grid grid-cols-3 gap-4 mt-12">
            <div className="bg-white/10 backdrop-blur-md rounded-xl p-4 text-center border border-white/20">
              <div className="text-2xl font-bold text-white">150+</div>
              <div className="text-xs text-blue-200 mt-1">Petugas Aktif</div>
            </div>
            <div className="bg-white/10 backdrop-blur-md rounded-xl p-4 text-center border border-white/20">
              <div className="text-2xl font-bold text-white">98%</div>
              <div className="text-xs text-blue-200 mt-1">Tugas Selesai</div>
            </div>
            <div className="bg-white/10 backdrop-blur-md rounded-xl p-4 text-center border border-white/20">
              <div className="text-2xl font-bold text-white">25</div>
              <div className="text-xs text-blue-200 mt-1">Lokasi</div>
            </div>
          </div>
        </div>
      </div>

      {/* Right Side: Login Form */}
      <div className="flex-1 flex items-center justify-center p-6 sm:p-8 lg:p-12">
        <div className="w-full max-w-md animate-in fade-in slide-in-from-bottom-4 duration-500">
          
          <div className="lg:hidden text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-white/10 rounded-2xl mb-4 backdrop-blur-sm border border-white/20">
              <Sparkles className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-2xl font-bold text-white">CleanPro</h1>
            <p className="text-blue-200 text-sm mt-1">Sistem Manajemen Cleaning Service</p>
          </div>

          <div className="bg-white rounded-2xl shadow-2xl p-6 sm:p-8">
            <div className="text-center mb-6">
              <h2 className="text-2xl font-bold text-gray-900">Masuk</h2>
              <p className="text-gray-500 mt-1 text-sm">Masuk untuk melanjutkan ke sistem</p>
            </div>

            <form onSubmit={handleLogin} className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Email</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                    <Mail className="w-5 h-5 text-gray-400" />
                  </div>
                  <input 
                    type="email" 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="nama@perusahaan.com" 
                    className="w-full pl-11 pr-4 py-3 border border-gray-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all duration-200 hover:border-gray-300"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Password</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                    <Lock className="w-5 h-5 text-gray-400" />
                  </div>
                  <input 
                    type={showPassword ? 'text' : 'password'} 
                    placeholder="Masukkan password" 
                    className="w-full pl-11 pr-12 py-3 border border-gray-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all duration-200 hover:border-gray-300"
                  />
                  <button 
                    type="button" 
                    onClick={() => setShowPassword(!showPassword)} 
                    className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-gray-400 hover:text-gray-600"
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" className="w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500" />
                  <span className="text-sm text-gray-600">Ingat saya</span>
                </label>
                <a href="#" className="text-sm text-blue-600 hover:text-blue-700 font-medium">Lupa password?</a>
              </div>

              <button 
                type="submit" 
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-4 rounded-xl transition-all duration-200 shadow-lg shadow-blue-500/30 hover:shadow-blue-500/40 active:scale-[0.98]"
              >
                Masuk
              </button>
            </form>

            <div className="mt-6 pt-6 border-t border-gray-100">
              <p className="text-xs text-gray-400 text-center mb-3">Akses Demo Cepat</p>
              <div className="grid grid-cols-3 gap-2">
                <button onClick={() => loginAs('admin')} className="flex flex-col items-center gap-1.5 p-3 rounded-xl border border-gray-100 hover:border-blue-200 hover:bg-blue-50 transition-all duration-200 group">
                  <div className="w-8 h-8 rounded-lg bg-purple-100 flex items-center justify-center group-hover:bg-purple-200 transition-colors">
                    <Shield className="w-4 h-4 text-purple-600" />
                  </div>
                  <span className="text-xs font-medium text-gray-600">Admin</span>
                </button>
                <button onClick={() => loginAs('supervisor')} className="flex flex-col items-center gap-1.5 p-3 rounded-xl border border-gray-100 hover:border-blue-200 hover:bg-blue-50 transition-all duration-200 group">
                  <div className="w-8 h-8 rounded-lg bg-amber-100 flex items-center justify-center group-hover:bg-amber-200 transition-colors">
                    <Eye className="w-4 h-4 text-amber-600" />
                  </div>
                  <span className="text-xs font-medium text-gray-600">Supervisor</span>
                </button>
                <button onClick={() => loginAs('staf')} className="flex flex-col items-center gap-1.5 p-3 rounded-xl border border-gray-100 hover:border-blue-200 hover:bg-blue-50 transition-all duration-200 group">
                  <div className="w-8 h-8 rounded-lg bg-green-100 flex items-center justify-center group-hover:bg-green-200 transition-colors">
                    <HardHat className="w-4 h-4 text-green-600" />
                  </div>
                  <span className="text-xs font-medium text-gray-600">Staf</span>
                </button>
              </div>
            </div>
          </div>
          <p className="text-center text-xs text-blue-200 mt-6">&copy; 2026 CleanPro. Semua hak dilindungi.</p>
        </div>
      </div>
    </div>
  );
}
