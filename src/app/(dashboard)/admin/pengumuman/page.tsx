'use client';

import { useAuth } from '@/lib/auth-context';
import { mockAnnouncements } from '@/lib/mock-data';
import { Bell, BellRing, Briefcase, Calendar, ChevronRight, Edit2, Info, Plus, Trash2 } from 'lucide-react';
import { useState } from 'react';

export default function AdminPengumuman() {
  const { user } = useAuth();
  if (!user || user.role !== 'ADMIN') return null;

  const [expandedId, setExpandedId] = useState<string | null>(null);

  const getPriorityIcon = (priority: string) => {
    switch(priority) {
      case 'HIGH': return <BellRing className="w-5 h-5 text-red-500" />;
      case 'MEDIUM': return <Bell className="w-5 h-5 text-amber-500" />;
      default: return <Info className="w-5 h-5 text-blue-500" />;
    }
  };

  const getTargetBadge = (target: string) => {
    switch(target) {
      case 'ALL': return <span className="text-[10px] font-bold uppercase tracking-wider bg-slate-100 text-slate-600 px-2.5 py-1 rounded-lg border border-slate-200">Semua User</span>;
      case 'SUPERVISOR': return <span className="text-[10px] font-bold uppercase tracking-wider bg-amber-100 text-amber-700 px-2.5 py-1 rounded-lg border border-amber-200">Supervisor Saja</span>;
      case 'STAF': return <span className="text-[10px] font-bold uppercase tracking-wider bg-green-100 text-green-700 px-2.5 py-1 rounded-lg border border-green-200">Staf Saja</span>;
    }
  };

  return (
    <div className="animate-in fade-in duration-300">
      <div className="flex flex-col sm:flex-row justify-between sm:items-end gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Pengumuman</h1>
          <p className="text-sm text-gray-500 mt-1">Sistem broadcast pesan resmi terkait operasional, libur, dan kebijakan HR</p>
        </div>
        <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2.5 rounded-xl font-semibold shadow-lg shadow-blue-500/30 transition-all flex items-center justify-center gap-2">
          <Plus className="w-5 h-5" /> Buat Pesan
        </button>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden mb-6 flex flex-col">
          {mockAnnouncements.map((ann, idx) => (
            <div key={ann.id} className="border-b border-slate-100 hover:bg-slate-50 transition-colors last:border-b-0">
              <div 
                className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 cursor-pointer"
                onClick={() => setExpandedId(expandedId === ann.id ? null : ann.id)}
              >
                <div className="flex items-center gap-4 flex-1 min-w-0">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 border shadow-sm ${
                    ann.priority === 'HIGH' ? 'bg-red-50 border-red-100 text-red-600' :
                    ann.priority === 'MEDIUM' ? 'bg-amber-50 border-amber-100 text-amber-600' :
                    'bg-blue-50 border-blue-100 text-blue-600'
                  }`}>
                    {getPriorityIcon(ann.priority || 'LOW')}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-bold text-gray-900 text-base mb-1">{ann.title}</h3>
                    <div className="flex items-center gap-3 text-xs">
                      <span className="flex items-center gap-1.5 text-gray-500 font-medium">
                        <Calendar className="w-3.5 h-3.5 text-gray-400" /> {new Date(ann.createdAt).toLocaleDateString('id-ID', { year: 'numeric', month: 'long', day: 'numeric'})}
                      </span>
                      {getTargetBadge(ann.targetRole || 'ALL')}
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center gap-3 self-end sm:self-center">
                  <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${
                    ann.status === 'PUBLISHED' ? 'bg-green-100 text-green-700 border border-green-200' : 'bg-slate-100 text-slate-600 border border-slate-200'
                  }`}>
                    {ann.status === 'PUBLISHED' ? 'Terkirim' : 'Draf'}
                  </span>
                  <ChevronRight className={`w-5 h-5 text-gray-400 transition-transform ${expandedId === ann.id ? 'rotate-90' : ''}`} />
                </div>
              </div>

              {expandedId === ann.id && (
                <div className="bg-slate-50/50 p-5 sm:p-6 border-t border-slate-100 border-dashed animate-in slide-in-from-top-2">
                  <div className="max-w-3xl">
                    <p className="text-gray-700 mb-6 leading-relaxed bg-white p-6 rounded-xl border border-slate-200 whitespace-pre-line shadow-sm">
                      {ann.content}
                    </p>
                    
                    <div className="flex gap-3 pt-2">
                      <button className="flex-1 sm:flex-none border border-slate-200 bg-white hover:bg-slate-50 text-slate-600 font-semibold py-2 px-4 rounded-xl flex items-center justify-center gap-2 transition-colors shadow-sm">
                        <Edit2 className="w-4 h-4" /> Edit
                      </button>
                      <button className="flex-1 sm:flex-none border border-red-200 bg-white hover:bg-red-50 hover:text-red-700 text-red-600 font-semibold py-2 px-4 rounded-xl flex items-center justify-center gap-2 transition-colors shadow-sm">
                        <Trash2 className="w-4 h-4" /> Hapus
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}

          {mockAnnouncements.length === 0 && (
             <div className="text-center py-16 bg-white">
                <Briefcase className="w-12 h-12 text-slate-300 mx-auto mb-3" />
                <p className="text-gray-900 font-semibold mb-1">Belum ada pengumuman.</p>
             </div>
          )}
      </div>
    </div>
  );
}
