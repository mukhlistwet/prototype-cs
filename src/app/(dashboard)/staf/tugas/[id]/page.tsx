'use client';

import { useAuth } from '@/lib/auth-context';
import { mockAssignments, mockLocations, mockScopes } from '@/lib/mock-data';
import { ArrowLeft, Camera, Check, Clock, Info, MapPin, ClipboardList } from 'lucide-react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

export default function ChecklistDetailPage() {
  const { user } = useAuth();
  const params = useParams();
  const router = useRouter();
  
  const id = params.id as string;
  const [task, setTask] = useState<any>(null);
  const [scope, setScope] = useState<any>(null);
  const [locationName, setLocationName] = useState('');
  
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({});
  const [notes, setNotes] = useState('');
  const [cameraOpen, setCameraOpen] = useState(false);
  const [photo, setPhoto] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!user) return;
    const t = mockAssignments.find(a => a.id === id && a.staffId === user.id);
    if (!t) {
      router.push('/staf/tugas');
      return;
    }
    setTask(t);
    
    const s = mockScopes.find(s => s.id === t.scopeId);
    if (s) {
      setScope(s);
      
      const getLocName = (lid: string): string => {
        const l = mockLocations.find(x => x.id === lid);
        if (!l) return '';
        if (l.parentId) return `${l.name}, ${getLocName(l.parentId)}`;
        return l.name;
      };
      setLocationName(getLocName(s.locationId));
      
      // Initialize checked state if task is DONE (mock simulation)
      if (t.status === 'DONE') {
        const initialChecked: Record<string, boolean> = {};
        s.checklist.forEach((c: any) => initialChecked[c.id] = true);
        setCheckedItems(initialChecked);
        setPhoto('/placeholder/toilet.jpg');
      } else {
        const initialChecked: Record<string, boolean> = {};
        s.checklist.forEach((c: any) => initialChecked[c.id] = false);
        setCheckedItems(initialChecked);
      }
    }
  }, [id, user, router]);

  if (!task || !scope) return null;

  const toggleCheck = (itemId: string) => {
    if (task.status === 'DONE') return;
    setCheckedItems(prev => ({ ...prev, [itemId]: !prev[itemId] }));
  };

  const handleSimulatePhoto = () => {
    setCameraOpen(true);
    setTimeout(() => {
      setPhoto('/placeholder/toilet.jpg'); // Demo photo
      setCameraOpen(false);
    }, 1500);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (task.status === 'DONE') return;
    
    const mandatoryItems = scope.checklist.filter((c: any) => c.isMandatory);
    const allMandatoryChecked = mandatoryItems.every((c: any) => checkedItems[c.id]);
    
    if (!allMandatoryChecked) {
      alert('Mohon centang semua pekerjaan wajib (Mandatori) terlebih dahulu.');
      return;
    }
    if (!photo) {
      alert('Mohon ambil foto bukti kebersihan sebelum submit.');
      return;
    }

    setSubmitting(true);
    setTimeout(() => {
      alert('Checklist berhasil dikirim ke Supervisor!');
      router.push('/staf/tugas');
    }, 1000);
  };

  const isDone = task.status === 'DONE';

  return (
    <div className="animate-in slide-in-from-bottom-4 duration-300 pb-20 lg:pb-0">
      <div className="flex items-center gap-3 mb-6 bg-white p-4 rounded-xl border border-slate-200">
        <Link href="/staf/tugas" className="p-2 -ml-2 hover:bg-slate-100 rounded-lg transition-colors">
          <ArrowLeft className="w-5 h-5 text-gray-500" />
        </Link>
        <div className="flex-1 min-w-0">
          <h1 className="text-lg font-bold text-gray-900 truncate">{scope.name}</h1>
          <p className="text-sm text-gray-500 flex items-center gap-1.5 mt-0.5 truncate">
            <MapPin className="w-3.5 h-3.5 flex-shrink-0" /> {locationName}
          </p>
        </div>
        {isDone && (
          <div className="bg-green-100 text-green-700 px-2 py-1 flex items-center gap-1 rounded font-bold text-xs uppercase border border-green-200">
            <Check className="w-3 h-3" /> Selesai
          </div>
        )}
      </div>

      <div className="bg-blue-50 border border-blue-100 rounded-xl p-4 mb-6 flex gap-3 text-blue-900">
        <Info className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
        <div className="text-sm">
          <p className="font-semibold">Instruksi Pengerjaan</p>
          <p className="text-blue-700/80 mt-1 leading-relaxed">Pastikan semua area dibersihkan sesuai standar. Wajib melampirkan foto hasil pembersihan yang jelas.</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm">
          <div className="bg-slate-50 px-4 py-3 border-b border-slate-200 flex justify-between items-center">
            <h2 className="font-semibold text-gray-800 flex items-center gap-2">
              <ClipboardList className="w-4 h-4 text-gray-500" /> Item Checklist
            </h2>
            <span className="text-xs text-slate-500 font-medium">{Object.values(checkedItems).filter(Boolean).length} / {scope.checklist.length} Selesai</span>
          </div>
          <div className="divide-y divide-slate-100">
            {scope.checklist.map((item: any) => (
              <label 
                key={item.id} 
                className={`flex items-start gap-4 p-4 transition-colors cursor-pointer ${
                  checkedItems[item.id] ? 'bg-blue-50/30' : 'hover:bg-slate-50'
                } ${isDone ? 'opacity-70 pointer-events-none' : ''}`}
              >
                <div className="pt-0.5">
                  <div className={`w-6 h-6 rounded-md border-2 flex items-center justify-center transition-all ${
                    checkedItems[item.id] 
                      ? 'bg-blue-600 border-blue-600' 
                      : 'border-slate-300 bg-white'
                  }`}>
                    {checkedItems[item.id] && <Check className="w-4 h-4 text-white" strokeWidth={3} />}
                  </div>
                </div>
                <div className="flex-1 min-w-0">
                  <p className={`text-base font-medium transition-colors ${
                    checkedItems[item.id] ? 'text-gray-900' : 'text-gray-700'
                  }`}>
                    {item.description}
                  </p>
                  {item.isMandatory && (
                    <span className="inline-block mt-1 text-[10px] uppercase tracking-wider font-bold px-1.5 py-0.5 rounded bg-red-100 text-red-600">
                      Wajib
                    </span>
                  )}
                </div>
              </label>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm">
          <div className="bg-slate-50 px-4 py-3 border-b border-slate-200">
            <h2 className="font-semibold text-gray-800 flex items-center gap-2">
              <Camera className="w-4 h-4 text-gray-500" /> Foto Bukti
            </h2>
          </div>
          <div className="p-4">
            {photo ? (
              <div className="relative rounded-xl overflow-hidden border border-slate-200 group">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={photo} alt="Bukti kebersihan" className="w-full h-48 sm:h-64 object-cover" />
                {!isDone && (
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-sm">
                    <button type="button" onClick={() => setPhoto(null)} className="px-4 py-2 bg-white rounded-lg text-sm font-semibold text-gray-900">
                      Ubah Foto
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <button 
                type="button"
                onClick={handleSimulatePhoto}
                disabled={cameraOpen || isDone}
                className="w-full h-32 sm:h-48 rounded-xl border-2 border-dashed border-slate-300 bg-slate-50 hover:bg-blue-50 hover:border-blue-400 hover:text-blue-600 transition-all flex flex-col items-center justify-center gap-3 text-slate-500 group"
              >
                {cameraOpen ? (
                  <>
                    <div className="w-8 h-8 rounded-full border-4 border-slate-200 border-t-blue-500 animate-spin"></div>
                    <span className="text-sm font-medium">Membuka Kamera...</span>
                  </>
                ) : (
                  <>
                    <div className="w-12 h-12 rounded-full bg-white shadow-sm flex items-center justify-center border border-slate-200 group-hover:border-blue-200 group-hover:bg-white transition-colors">
                      <Camera className="w-6 h-6" />
                    </div>
                    <span className="text-sm font-medium font-semibold">Ambil Foto Bukti (Kamera)</span>
                  </>
                )}
              </button>
            )}
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm">
          <div className="bg-slate-50 px-4 py-3 border-b border-slate-200">
            <h2 className="font-semibold text-gray-800">Catatan Tambahan</h2>
          </div>
          <div className="p-4">
            <textarea 
              value={notes}
              onChange={e => setNotes(e.target.value)}
              disabled={isDone}
              placeholder="Tulis catatan opsional di sini jika ada kendala atau temuan..."
              className="w-full border border-slate-200 rounded-xl p-3 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none resize-y min-h-[100px] bg-slate-50 focus:bg-white transition-colors disabled:opacity-50"
            />
          </div>
        </div>

        {!isDone && (
          <div className="fixed bottom-0 left-0 right-0 p-4 bg-white border-t border-slate-200 lg:static lg:bg-transparent lg:border-none lg:p-0 z-40 pb-safe shadow-[0_-4px_20px_-10px_rgba(0,0,0,0.1)] lg:shadow-none">
            <div className="max-w-7xl mx-auto flex gap-3">
              <button 
                type="submit" 
                disabled={submitting || (Object.values(checkedItems).filter(Boolean).length === 0)}
                className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3.5 px-4 rounded-xl shadow-lg shadow-blue-500/30 transition-all active:scale-[0.98] disabled:opacity-50 disabled:active:scale-100 flex items-center justify-center gap-2"
              >
                {submitting ? (
                  <><div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div> Memproses...</>
                ) : (
                  <><Check className="w-5 h-5" /> Submit Pekerjaan</>
                )}
              </button>
            </div>
          </div>
        )}
      </form>
    </div>
  );
}
