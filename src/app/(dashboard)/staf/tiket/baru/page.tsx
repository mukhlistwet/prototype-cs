'use client';

import { useAuth } from '@/lib/auth-context';
import { mockLocations } from '@/lib/mock-data';
import { ArrowLeft, Camera, Check, Link as LinkIcon, AlertCircle } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

export default function BuatTiketPage() {
  const { user } = useAuth();
  const router = useRouter();

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [locationId, setLocationId] = useState('');
  const [priority, setPriority] = useState('MEDIUM');
  const [photo, setPhoto] = useState<string | null>(null);
  const [cameraOpen, setCameraOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const flatLocations = mockLocations.filter(l => l.type === 'AREA' || l.type === 'ROOM');

  const handleSimulatePhoto = () => {
    setCameraOpen(true);
    setTimeout(() => {
      setPhoto('/placeholder/broken_lamp.jpg'); // Demo photo
      setCameraOpen(false);
    }, 1500);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !locationId) {
      alert('Mohon lengkapi judul dan lokasi.');
      return;
    }

    setSubmitting(true);
    setTimeout(() => {
      alert('Tiket berhasil dibuat!');
      router.push('/staf/tiket');
    }, 1500);
  };

  if (!user) return null;

  return (
    <div className="animate-in slide-in-from-bottom-4 duration-300 pb-20 lg:pb-0 max-w-2xl mx-auto">
      <div className="flex items-center gap-3 mb-6 bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
        <Link href="/staf/tiket" className="p-2 -ml-2 hover:bg-slate-100 rounded-lg transition-colors">
          <ArrowLeft className="w-5 h-5 text-gray-500" />
        </Link>
        <div className="flex-1 min-w-0">
          <h1 className="text-lg font-bold text-gray-900 truncate">Buat Tiket Laporan</h1>
          <p className="text-sm text-gray-500 truncate mt-0.5">Laporkan masalah atau kerusakan alat/fasilitas</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm p-4 sm:p-6">
          <div className="space-y-4">
            
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Judul Laporan *</label>
              <input 
                type="text" 
                maxLength={60}
                required
                value={title}
                onChange={e => setTitle(e.target.value)}
                placeholder="Misal: Pipa Wastafel Bocor, Lampu Mati" 
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all text-sm"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Pilih Lokasi *</label>
              <select 
                required
                value={locationId}
                onChange={e => setLocationId(e.target.value)}
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all text-sm appearance-none"
              >
                <option value="" disabled>-- Pilih area/ruangan --</option>
                {flatLocations.map(l => (
                  <option key={l.id} value={l.id}>{l.name}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Deskripsi Detail</label>
              <textarea 
                value={description}
                onChange={e => setDescription(e.target.value)}
                placeholder="Jelaskan detail masalahnya di sini..." 
                className="w-full min-h-[120px] px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none resize-y transition-all text-sm"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Tingkat Prioritas</label>
              <div className="grid grid-cols-3 gap-3">
                <button 
                  type="button" 
                  onClick={() => setPriority('LOW')}
                  className={`py-2 px-3 rounded-lg text-sm font-medium border transition-colors ${
                    priority === 'LOW' ? 'bg-green-100 border-green-300 text-green-700 shadow-inner' : 'bg-slate-50 border-slate-200 text-slate-500 hover:bg-slate-100'
                  }`}
                >
                  Rendah
                </button>
                <button 
                  type="button" 
                  onClick={() => setPriority('MEDIUM')}
                  className={`py-2 px-3 rounded-lg text-sm font-medium border transition-colors ${
                    priority === 'MEDIUM' ? 'bg-amber-100 border-amber-300 text-amber-700 shadow-inner' : 'bg-slate-50 border-slate-200 text-slate-500 hover:bg-slate-100'
                  }`}
                >
                  Sedang
                </button>
                <button 
                  type="button" 
                  onClick={() => setPriority('HIGH')}
                  className={`py-2 px-3 rounded-lg text-sm font-medium border transition-colors ${
                    priority === 'HIGH' ? 'bg-red-100 border-red-300 text-red-700 shadow-inner' : 'bg-slate-50 border-slate-200 text-slate-500 hover:bg-slate-100'
                  }`}
                >
                  Tinggi
                </button>
              </div>
            </div>
            
            <div className="pt-2">
              <label className="block text-sm font-semibold text-gray-700 mb-2">Lampiran Foto</label>
              {photo ? (
                <div className="relative rounded-xl overflow-hidden border border-slate-200 group h-48 sm:h-64">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={photo} alt="Bukti Masalah" className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-sm">
                    <button type="button" onClick={() => setPhoto(null)} className="px-4 py-2 bg-white rounded-lg text-sm font-semibold text-gray-900 shadow-lg">
                      Ubah Foto
                    </button>
                  </div>
                </div>
              ) : (
                <button 
                  type="button"
                  onClick={handleSimulatePhoto}
                  disabled={cameraOpen}
                  className="w-full h-32 rounded-xl border-2 border-dashed border-slate-300 bg-slate-50 hover:bg-blue-50 hover:border-blue-400 hover:text-blue-600 transition-all flex flex-col items-center justify-center gap-3 text-slate-500 group"
                >
                  {cameraOpen ? (
                     <div className="w-8 h-8 rounded-full border-4 border-slate-200 border-t-blue-500 animate-spin"></div>
                  ) : (
                    <>
                      <Camera className="w-6 h-6 text-slate-400 group-hover:text-blue-500 transition-colors" />
                      <span className="text-sm font-medium">Buka Kamera / Pilih Foto</span>
                    </>
                  )}
                </button>
              )}
            </div>

          </div>
        </div>

        <div className="fixed bottom-0 left-0 right-0 p-4 bg-white border-t border-slate-200 lg:static lg:bg-transparent lg:border-none lg:p-0 z-40 pb-safe shadow-[0_-4px_20px_-10px_rgba(0,0,0,0.1)] lg:shadow-none">
          <button 
            type="submit" 
            disabled={submitting}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-4 rounded-xl shadow-[0_8px_15px_-4px_rgba(37,99,235,0.4)] transition-all active:scale-[0.98] disabled:opacity-50 disabled:active:scale-100 flex items-center justify-center gap-2"
          >
            {submitting ? (
              <><div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div> Mengirim...</>
            ) : (
              <><Check className="w-5 h-5" /> Buat Laporan Tiket</>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
