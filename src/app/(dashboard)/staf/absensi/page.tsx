'use client';

import { useAuth } from '@/lib/auth-context';
import { Camera, CheckCircle2, Clock, MapPin, MapPinOff } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

export default function AbsensiPage() {
  const { user } = useAuth();
  const router = useRouter();
  
  const [locStatus, setLocStatus] = useState<'checking' | 'in_range' | 'out_of_range'>('checking');
  const [currTime, setCurrTime] = useState('');
  const [photo, setPhoto] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    // Current time ticking
    const timer = setInterval(() => {
      setCurrTime(new Date().toLocaleTimeString('id-ID', { hour12: false }));
    }, 1000);
    
    // Simulate GPS Range Check
    setTimeout(() => {
      setLocStatus('in_range'); // Simulate always in range for prototype
    }, 2000);

    return () => clearInterval(timer);
  }, []);

  const handleAmbilFoto = () => {
    // Simulate taking photo
    setPhoto('/placeholder/selfie.jpg'); // In a real app we'd open the device camera
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (locStatus !== 'in_range') {
      alert('Anda berada di luar radius lokasi kerja.');
      return;
    }
    if (!photo) {
      alert('Mohon ambil foto selfie kehadiran.');
      return;
    }
    
    setSubmitting(true);
    setTimeout(() => {
      alert('Absen masuk berhasil dicatat!');
      router.push('/staf/dashboard');
    }, 1500);
  };

  if (!user) return null;

  return (
    <div className="animate-in fade-in duration-300 max-w-md mx-auto">
      <div className="text-center mb-8 pt-4">
        <h1 className="text-2xl font-bold text-gray-900">Absensi Shift</h1>
        <p className="text-gray-500 mt-2">Pastikan Anda berada di area kerja yang ditentukan.</p>
        
        <div className="mt-8 mb-4">
          <div className="text-5xl font-mono items-center justify-center flex font-bold tracking-tight text-blue-600 bg-blue-50/50 py-6 rounded-3xl border border-blue-100 shadow-inner">
            <Clock className="w-8 h-8 mr-4 text-blue-400" />
            {currTime || '00:00:00'}
          </div>
        </div>
      </div>

      <div className="space-y-4">
        {/* GPS Check */}
        <div className={`p-4 rounded-xl border flex items-center gap-4 transition-all ${
          locStatus === 'checking' ? 'bg-slate-50 border-slate-200' :
          locStatus === 'in_range' ? 'bg-green-50 border-green-200' :
          'bg-red-50 border-red-200'
        }`}>
          <div className={`w-12 h-12 rounded-full flex items-center justify-center shrink-0 ${
            locStatus === 'checking' ? 'bg-slate-200 animate-pulse' :
            locStatus === 'in_range' ? 'bg-green-100 text-green-600' :
            'bg-red-100 text-red-600'
          }`}>
            {locStatus === 'in_range' ? <MapPin className="w-6 h-6" /> : <MapPinOff className="w-6 h-6 text-slate-400" />}
          </div>
          <div>
            <h3 className={`font-semibold text-sm ${
              locStatus === 'checking' ? 'text-slate-600' :
              locStatus === 'in_range' ? 'text-green-800' :
              'text-red-800'
            }`}>Validasi Lokasi (GPS)</h3>
            <p className={`text-xs mt-0.5 ${
              locStatus === 'checking' ? 'text-slate-500' :
              locStatus === 'in_range' ? 'text-green-600' :
              'text-red-600'
            }`}>
              {locStatus === 'checking' ? 'Mencari sinyal GPS...' :
               locStatus === 'in_range' ? `Jarak 15m dari titik pusat lokasi.` :
               'Anda berada di luar radius 100m dari lokasi tugas.'}
            </p>
          </div>
        </div>

        {/* Camera Capture */}
        <div className="border border-slate-200 rounded-xl overflow-hidden bg-white shadow-sm">
          <div className="p-4 border-b border-slate-100 flex items-center justify-between">
            <h3 className="font-semibold text-sm text-gray-800 flex items-center gap-2">
              <Camera className="w-4 h-4 text-gray-400" /> Foto Kehadiran
            </h3>
            {photo && <CheckCircle2 className="w-5 h-5 text-green-500" />}
          </div>
          <div className="p-4 bg-slate-50">
            {photo ? (
              <div className="relative rounded-xl overflow-hidden border border-slate-200">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={photo} alt="Selfie Absensi" className="w-full h-64 object-cover" />
                <button 
                  onClick={() => setPhoto(null)} 
                  className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-slate-900/80 backdrop-blur-sm text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-slate-900 transition-colors"
                >
                  Ulangi Foto
                </button>
              </div>
            ) : (
              <button 
                onClick={handleAmbilFoto}
                disabled={locStatus !== 'in_range'}
                className="w-full h-64 border-2 border-dashed border-slate-300 rounded-xl flex flex-col items-center justify-center gap-4 hover:border-blue-400 hover:bg-blue-50/50 transition-all disabled:opacity-50 disabled:hover:border-slate-300 disabled:hover:bg-transparent"
              >
                <div className="w-16 h-16 rounded-full bg-slate-100 flex items-center justify-center border border-slate-200">
                  <Camera className="w-8 h-8 text-slate-400" />
                </div>
                <div className="text-center">
                  <p className="font-semibold text-slate-700">Ambil Foto Selfie</p>
                  <p className="text-xs text-slate-500 mt-1">Harus menggunakan seragam lengkap</p>
                </div>
              </button>
            )}
          </div>
        </div>

        {/* Submit Button */}
        <div className="pt-4">
          <button 
            type="submit"
            onClick={handleSubmit}
            disabled={!photo || locStatus !== 'in_range' || submitting}
            className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-slate-200 disabled:text-slate-400 text-white font-bold py-4 rounded-xl shadow-[0_8px_15px_-4px_rgba(37,99,235,0.4)] disabled:shadow-none transition-all active:scale-[0.98] disabled:active:scale-100 flex justify-center items-center gap-2"
          >
            {submitting ? (
              <><div className="w-5 h-5 border-2 border-slate-400/30 border-t-slate-500 rounded-full animate-spin"></div> Memproses...</>
            ) : (
              'Absen Masuk Sekarang'
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
