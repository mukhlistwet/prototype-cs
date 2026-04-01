'use client';

import { useAuth } from '@/lib/auth-context';
import { mockLocations } from '@/lib/mock-data';
import { Building2, ChevronDown, ChevronRight, Edit2, Layers, MapPin, MapPinned, Plus, Trash2 } from 'lucide-react';
import { useState } from 'react';

export default function AdminLokasiPage() {
  const { user } = useAuth();
  const [expandedNodes, setExpandedNodes] = useState<Record<string, boolean>>({
    'loc-b1': true,
    'loc-b2': true,
  });

  if (!user || user.role !== 'ADMIN') return null;

  const toggleNode = (id: string) => {
    setExpandedNodes(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const LocationNode = ({ location, depth = 0 }: { location: any, depth?: number }) => {
    const isExpanded = expandedNodes[location.id];
    const children = mockLocations.filter(l => l.parentId === location.id);
    const hasChildren = children.length > 0;

    const getIcon = () => {
      switch(location.type) {
        case 'BUILDING': return <Building2 className="w-5 h-5 text-blue-600" />;
        case 'FLOOR': return <Layers className="w-5 h-5 text-purple-500" />;
        case 'AREA': return <MapPinned className="w-5 h-5 text-amber-500" />;
        case 'ROOM': return <MapPin className="w-4 h-4 text-emerald-500" />;
        default: return <MapPin className="w-4 h-4 text-slate-400" />;
      }
    };

    return (
      <div className="w-full">
        <div 
          className={`flex items-center justify-between p-3 rounded-xl transition-all group ${
            depth === 0 ? 'bg-white border text-gray-900 border-slate-200 shadow-sm mt-3 hover:border-blue-300' : 'hover:bg-slate-50 border-l-2 border-transparent hover:border-blue-200 mt-1'
          }`}
          style={{ paddingLeft: `${depth * 24 + 12}px` }}
        >
          <div className="flex items-center gap-3">
            <button 
              onClick={() => hasChildren && toggleNode(location.id)}
              className={`w-6 h-6 rounded-md flex items-center justify-center transition-colors ${
                hasChildren ? 'text-slate-400 bg-slate-100/50 hover:bg-slate-200 hover:text-slate-600' : 'opacity-0 cursor-default'
              }`}
            >
              {isExpanded ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
            </button>
            <div className={`p-1.5 rounded-lg ${depth === 0 ? 'bg-blue-50' : 'bg-slate-50 border border-slate-100'}`}>
              {getIcon()}
            </div>
            <div>
              <p className={`font-semibold ${depth === 0 ? 'text-base text-gray-900' : 'text-sm text-gray-700'}`}>{location.name}</p>
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">{location.type}</p>
            </div>
          </div>

          <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
            <button title="Tambah Sub-Lokasi" className="w-8 h-8 rounded-lg bg-white border border-slate-200 text-blue-600 flex items-center justify-center hover:bg-blue-50 hover:border-blue-200 shadow-sm transition-colors">
              <Plus className="w-4 h-4" />
            </button>
            <button title="Edit Lokasi" className="w-8 h-8 rounded-lg bg-white border border-slate-200 text-slate-500 flex items-center justify-center hover:bg-slate-50 shadow-sm transition-colors">
              <Edit2 className="w-4 h-4" />
            </button>
            {depth > 0 && (
              <button title="Hapus" className="w-8 h-8 rounded-lg bg-white border border-slate-200 text-red-500 flex items-center justify-center hover:bg-red-50 hover:border-red-200 shadow-sm transition-colors">
                <Trash2 className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {isExpanded && hasChildren && (
          <div className="relative mt-1">
            <div className="absolute left-[26px] top-0 bottom-4 w-px bg-slate-200/60 z-0"></div>
            <div className="relative z-10 w-full">
              {children.map(child => (
                <LocationNode key={child.id} location={child} depth={depth + 1} />
              ))}
            </div>
          </div>
        )}
      </div>
    );
  };

  const rootLocations = mockLocations.filter(l => !l.parentId);

  return (
    <div className="animate-in fade-in duration-300">
      <div className="flex flex-col sm:flex-row justify-between sm:items-end gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Struktur Lokasi</h1>
          <p className="text-sm text-gray-500 mt-1">Kelola hierarki gedung, lantai, dan ruangan kerja</p>
        </div>
        <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2.5 rounded-xl font-semibold shadow-lg shadow-blue-500/30 transition-all flex items-center justify-center gap-2">
          <Plus className="w-5 h-5" /> Tambah Gedung Baru
        </button>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-4 sm:p-6 mb-8">
        <div className="max-w-4xl mx-auto">
          {rootLocations.map(root => (
            <LocationNode key={root.id} location={root} />
          ))}

          {rootLocations.length === 0 && (
            <div className="text-center py-16 bg-slate-50 rounded-2xl border border-dashed border-slate-300">
              <Building2 className="w-12 h-12 text-slate-400 mx-auto mb-3" />
              <p className="text-gray-900 font-semibold mb-1">Belum ada struktur lokasi.</p>
              <p className="text-sm text-gray-500">Silakan tambahkan Gedung Baru untuk memulai.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
