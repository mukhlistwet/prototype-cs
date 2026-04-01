'use client';

import { useAuth } from '@/lib/auth-context';
import { mockLocations, mockScopes } from '@/lib/mock-data';
import { CheckSquare, Clock, Edit2, ListChecks, MapPin, Plus, Trash2 } from 'lucide-react';
import { useState } from 'react';

export default function AdminLingkupKerja() {
  const { user } = useAuth();
  if (!user || user.role !== 'ADMIN') return null;

  const getLocationName = (id: string) => mockLocations.find(l => l.id === id)?.name || 'Unknown';

  return (
    <div className="animate-in fade-in duration-300">
      <div className="flex flex-col sm:flex-row justify-between sm:items-end gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Lingkup Kerja (Scope)</h1>
          <p className="text-sm text-gray-500 mt-1">Standarisasi pekerjaan berdasarkan area dan shift</p>
        </div>
        <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2.5 rounded-xl font-semibold shadow-lg shadow-blue-500/30 transition-all flex items-center justify-center gap-2">
          <Plus className="w-5 h-5" /> Tambah Template
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 mb-8">
        {mockScopes.map(scope => (
          <div key={scope.id} className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col group hover:shadow-md transition-all hover:border-blue-200">
            <div className="p-5 border-b border-slate-100 relative">
              <div className="flex justify-between items-start mb-3">
                <div className="flex items-center gap-2 text-xs font-semibold text-gray-500 bg-slate-100 px-2 py-1 rounded-md">
                  <MapPin className="w-3.5 h-3.5 text-blue-600" /> {getLocationName(scope.locationId)}
                </div>
                <div className="flex gap-2">
                  <button className="w-8 h-8 rounded-lg bg-white border border-slate-200 text-slate-400 hover:text-blue-600 hover:bg-blue-50 hover:border-blue-200 flex items-center justify-center transition-colors shadow-sm">
                    <Edit2 className="w-4 h-4" />
                  </button>
                  <button className="w-8 h-8 rounded-lg bg-white border border-slate-200 text-slate-400 hover:text-red-500 hover:bg-red-50 hover:border-red-200 flex items-center justify-center transition-colors shadow-sm">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
              <h3 className="font-bold text-gray-900 text-lg group-hover:text-blue-700 transition-colors">{scope.name}</h3>
              <p className="text-sm text-gray-500 flex items-center gap-1.5 mt-2">
                <Clock className="w-4 h-4 text-slate-400" /> Waktu: <span className="font-semibold text-gray-700">{scope.estimatedTime} menit</span>
              </p>
            </div>
            
            <div className="p-5 flex-1 bg-slate-50/50">
              <h4 className="font-semibold text-gray-700 text-sm mb-3 flex items-center gap-2">
                <ListChecks className="w-4 h-4 text-gray-400" /> Kriteria Hasil Pekerjaan ({scope.checklist.length})
              </h4>
              <ul className="space-y-3">
                {scope.checklist.map((item, idx) => (
                  <li key={idx} className="flex gap-3 text-sm text-gray-600 items-start">
                    <div className="mt-0.5">
                      <CheckSquare className={`w-4 h-4 ${item.isMandatory ? 'text-blue-600' : 'text-slate-300'}`} />
                    </div>
                    <div>
                      <span className={item.isMandatory ? 'font-medium text-gray-800' : ''}>{item.description}</span>
                      {item.isMandatory && <span className="ml-2 text-[10px] bg-red-100 text-red-600 px-1.5 py-0.5 rounded font-bold uppercase tracking-wider">Wajib Foto</span>}
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}

        {mockScopes.length === 0 && (
          <div className="col-span-full py-16 text-center bg-white rounded-2xl border border-dashed border-slate-300">
            <ListChecks className="w-12 h-12 text-slate-300 mx-auto mb-3" />
            <h3 className="font-semibold text-xl text-gray-900">Belum ada template</h3>
            <p className="text-gray-500 mt-1">Buat template lingkup kerja pertama untuk di-assign ke tugas harian.</p>
          </div>
        )}
      </div>
    </div>
  );
}
