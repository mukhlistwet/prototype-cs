'use client';

import { useAuth } from '@/lib/auth-context';
import { mockAssignments, mockLocations, mockMonitorings, mockScopes, mockUsers } from '@/lib/mock-data';
import { Camera, CheckCircle2, ChevronDown, Check, X, ClipboardList } from 'lucide-react';
import { useState } from 'react';

export default function SupervisorMonitoring() {
  const { user } = useAuth();
  const [expandedId, setExpandedId] = useState<string | null>(null);

  if (!user || user.role !== 'SUPERVISOR') return null;

  // Real app: fetch submitted monitorings for my area
  const pendingReviews = mockMonitorings.filter(m => m.status === 'SUBMITTED');
  const pastReviews = mockMonitorings.filter(m => m.status !== 'SUBMITTED');

  const getLocationName = (id: string) => {
    const loc = mockLocations.find(l => l.id === id);
    return loc ? loc.name : 'Unknown';
  };

  const ReviewCard = ({ m, isPending }: { m: any, isPending: boolean }) => {
    const task = mockAssignments.find(a => a.id === m.assignmentId);
    if (!task) return null;
    const scope = mockScopes.find(s => s.id === task.scopeId);
    const staff = mockUsers.find(u => u.id === task.staffId);
    const isExpanded = expandedId === m.id;

    return (
      <div className={`bg-white rounded-2xl border ${isPending ? 'border-amber-200 shadow-md' : 'border-slate-200 shadow-sm'} overflow-hidden transition-all duration-300`}>
        <div 
          className="p-4 sm:p-5 flex items-center justify-between cursor-pointer hover:bg-slate-50 transition-colors"
          onClick={() => setExpandedId(isExpanded ? null : m.id)}
        >
          <div className="flex items-center gap-4 flex-1 min-w-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={m.photoUrl} alt="Thumbnail" className="w-16 h-16 rounded-xl object-cover border border-slate-200 flex-shrink-0" />
            <div className="flex-1 min-w-0">
              <h3 className="font-bold text-gray-900 truncate">{scope?.name}</h3>
              <p className="text-sm text-gray-500 mt-0.5 truncate flex items-center gap-2">
                <span className="font-medium text-gray-700">{staff?.name}</span>
                <span className="w-1 h-1 rounded-full bg-slate-400"></span>
                {getLocationName(scope?.locationId || '')}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-4 shrink-0 pl-4">
            {isPending ? (
              <span className="bg-amber-100 text-amber-700 px-3 py-1 rounded-lg text-xs font-bold uppercase tracking-wide border border-amber-200 truncate hidden sm:inline-block">Perlu Review</span>
            ) : m.status === 'APPROVED' ? (
              <span className="bg-green-100 text-green-700 px-3 py-1 rounded-lg text-xs font-bold uppercase tracking-wide border border-green-200 truncate hidden sm:inline-block">Disetujui</span>
            ) : (
              <span className="bg-red-100 text-red-700 px-3 py-1 rounded-lg text-xs font-bold uppercase tracking-wide border border-red-200 truncate hidden sm:inline-block">Ditolak</span>
            )}
            <ChevronDown className={`w-5 h-5 text-gray-400 transition-transform duration-300 ${isExpanded ? 'rotate-180' : ''}`} />
          </div>
        </div>

        {isExpanded && (
          <div className="border-t border-slate-100 bg-slate-50/50 p-4 sm:p-5">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              
              <div className="space-y-4">
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2 flex items-center gap-2">
                    <ClipboardList className="w-4 h-4 text-gray-500" /> Detail Checklist
                  </h4>
                  <ul className="space-y-2 bg-white rounded-xl p-4 border border-slate-200 text-sm">
                    {scope?.checklist.map((c: any) => (
                      <li key={c.id} className="flex items-start gap-2">
                        {m.completedItems.includes(c.id) ? (
                            <CheckCircle2 className="w-4 h-4 text-green-500 shrink-0 mt-0.5" />
                        ) : (
                            <div className="w-4 h-4 rounded-full border-2 border-slate-300 shrink-0 mt-0.5"></div>
                        )}
                        <span className={m.completedItems.includes(c.id) ? 'text-gray-900' : 'text-gray-500'}>{c.description}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                {m.notes && (
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">Catatan Staf</h4>
                    <div className="bg-amber-50 rounded-xl p-3 border border-amber-100 text-sm text-amber-900">
                      {m.notes}
                    </div>
                  </div>
                )}
              </div>

              <div className="space-y-4">
                <h4 className="font-semibold text-gray-900 flex items-center gap-2">
                  <Camera className="w-4 h-4 text-gray-500" /> Foto Lampiran
                </h4>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={m.photoUrl} alt="Bukti Kebersihan" className="w-full h-48 sm:h-64 object-cover rounded-xl border border-slate-200 shadow-sm" />
                
                {isPending && (
                  <div className="flex items-center gap-3 pt-4">
                    <button onClick={() => { alert('Tugas Ditolak!'); setExpandedId(null); }} className="flex-1 bg-white border-2 border-red-200 hover:border-red-500 hover:bg-red-50 text-red-600 font-bold py-3 rounded-xl transition-all flex items-center justify-center gap-2 active:scale-[0.98]">
                      <X className="w-5 h-5" /> Tolak
                    </button>
                    <button onClick={() => { alert('Tugas Disetujui!'); setExpandedId(null); }} className="flex-1 bg-green-600 hover:bg-green-700 text-white font-bold py-3 border border-transparent rounded-xl transition-all shadow-lg shadow-green-600/30 flex items-center justify-center gap-2 active:scale-[0.98]">
                      <Check className="w-5 h-5" /> Setujui
                    </button>
                  </div>
                )}
              </div>

            </div>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="animate-in fade-in duration-300">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Review Monitoring</h1>
        <p className="text-sm text-gray-500 mt-1">Periksa hasil kerja staf berserta bukti foto</p>
      </div>

      <div className="space-y-6">
        <div>
          <h2 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-4 px-1 flex items-center justify-between">
            <span>Butuh Review Segera</span>
            <span className="bg-amber-100 text-amber-700 px-2.5 py-1 rounded-lg text-xs">{pendingReviews.length} Tugas</span>
          </h2>
          {pendingReviews.length > 0 ? (
            <div className="space-y-4">
              {pendingReviews.map(m => <ReviewCard key={m.id} m={m} isPending={true} />)}
            </div>
          ) : (
            <div className="text-center py-12 bg-white rounded-2xl border border-slate-200 border-dashed">
              <CheckCircle2 className="w-12 h-12 text-green-400 mx-auto mb-3" />
              <p className="font-semibold text-gray-900 text-lg">Semua review selesai</p>
            </div>
          )}
        </div>

        {pastReviews.length > 0 && (
          <div className="pt-6">
            <h2 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-4 px-1">Riwayat Review Hari Ini</h2>
            <div className="space-y-4 opacity-80 hover:opacity-100 transition-opacity">
              {pastReviews.map(m => <ReviewCard key={m.id} m={m} isPending={false} />)}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
