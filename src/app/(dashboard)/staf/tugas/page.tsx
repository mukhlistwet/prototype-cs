'use client';

import { useAuth } from '@/lib/auth-context';
import { mockAssignments, mockLocations, mockScopes } from '@/lib/mock-data';
import { CheckCircle2, ChevronRight, Clock, MapPin } from 'lucide-react';
import Link from 'next/link';

export default function StafTugasPage() {
  const { user } = useAuth();
  
  if (!user) return null;

  const myTasks = mockAssignments.filter(a => a.staffId === user.id);

  // Helper to get location and scope info
  const getTaskInfo = (scopeId: string) => {
    const scope = mockScopes.find(s => s.id === scopeId);
    if (!scope) return { name: 'Unknown', location: 'Unknown' };
    
    // Find deep location
    const getLocName = (id: string): string => {
      const loc = mockLocations.find(l => l.id === id);
      if (!loc) return '';
      if (loc.parentId) {
        return `${loc.name}, ${getLocName(loc.parentId)}`;
      }
      return loc.name;
    };
    
    const locationName = getLocName(scope.locationId);
    return { name: scope.name, location: locationName, isMandatory: scope.checklist.filter(c => c.isMandatory).length };
  };

  const getStatusStyle = (status: string) => {
    switch(status) {
      case 'DONE': return 'bg-green-100 text-green-700 border-green-200';
      case 'IN_PROGRESS': return 'bg-blue-100 text-blue-700 border-blue-200';
      default: return 'bg-slate-100 text-slate-700 border-slate-200';
    }
  };

  const pendingTasks = myTasks.filter(t => t.status !== 'DONE');
  const doneTasks = myTasks.filter(t => t.status === 'DONE');

  return (
    <div className="animate-in fade-in duration-300">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-gray-900">Daftar Tugas</h1>
          <p className="text-sm text-gray-500 mt-1">Tugas harian Anda untuk hari ini</p>
        </div>
        <div className="bg-blue-50 text-blue-700 px-3 py-1.5 rounded-full text-xs font-semibold inline-flex items-center gap-1.5">
          <Clock className="w-3.5 h-3.5" /> Hari Ini
        </div>
      </div>

      {pendingTasks.length > 0 && (
        <div className="mb-8">
          <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-3 px-1">Perlu Dikerjakan</h2>
          <div className="space-y-3">
            {pendingTasks.map(task => {
              const info = getTaskInfo(task.scopeId);
              return (
                <Link key={task.id} href={`/staf/tugas/${task.id}`} className="block bg-white rounded-xl p-4 border border-slate-200 shadow-sm hover:border-blue-300 hover:shadow-md transition-all active:scale-[0.99] group">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1.5">
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md border uppercase ${getStatusStyle(task.status)}`}>
                          {task.status === 'IN_PROGRESS' ? 'Berjalan' : 'Pending'}
                        </span>
                      </div>
                      <h3 className="font-semibold text-gray-900 truncate">{info.name}</h3>
                      <div className="flex items-center gap-1.5 text-xs text-gray-500 mt-1.5">
                        <MapPin className="w-3.5 h-3.5 flex-shrink-0" />
                        <span className="truncate">{info.location}</span>
                      </div>
                    </div>
                    <div className="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center group-hover:bg-blue-50 group-hover:text-blue-600 transition-colors">
                      <ChevronRight className="w-5 h-5 text-gray-400 group-hover:text-blue-600" />
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      )}

      {doneTasks.length > 0 && (
        <div className="mb-8 opacity-75">
          <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-3 px-1">Selesai</h2>
          <div className="space-y-3">
            {doneTasks.map(task => {
              const info = getTaskInfo(task.scopeId);
              return (
                <div key={task.id} className="block bg-slate-50 rounded-xl p-4 border border-slate-200 shadow-sm">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1.5">
                        <span className={`text-[10px] items-center flex gap-1 font-bold px-2 py-0.5 rounded-md border uppercase ${getStatusStyle('DONE')}`}>
                          <CheckCircle2 className="w-3 h-3" /> Selesai
                        </span>
                      </div>
                      <h3 className="font-semibold text-gray-600 line-through decoration-gray-300 truncate">{info.name}</h3>
                      <div className="flex items-center gap-1.5 text-xs text-gray-400 mt-1.5">
                        <MapPin className="w-3.5 h-3.5 flex-shrink-0" />
                        <span className="truncate">{info.location}</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-xs text-gray-400">Selesai pada</div>
                      <div className="text-sm font-medium text-gray-600">{task.completedAt}</div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {myTasks.length === 0 && (
        <div className="text-center py-12 bg-white rounded-xl border border-slate-200 border-dashed">
          <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-3">
            <CheckCircle2 className="w-8 h-8 text-green-500" />
          </div>
          <h3 className="text-gray-900 font-medium text-lg">Tidak ada tugas</h3>
          <p className="text-sm text-gray-500 mt-1">Anda sudah menyelesaikan semua tugas hari ini.</p>
        </div>
      )}
    </div>
  );
}
