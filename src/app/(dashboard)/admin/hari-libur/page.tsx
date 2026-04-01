'use client';

import { useAuth } from '@/lib/auth-context';
import { mockHolidays } from '@/lib/mock-data';
import { Calendar as CalendarIcon, Edit2, Plus, Trash2, Umbrella } from 'lucide-react';
import { useState } from 'react';

export default function AdminHariLibur() {
  const { user } = useAuth();
  if (!user || user.role !== 'ADMIN') return null;

  return (
    <div className="animate-in fade-in duration-300">
      <div className="flex flex-col sm:flex-row justify-between sm:items-end gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Hari Libur Nasional</h1>
          <p className="text-sm text-gray-500 mt-1">Konfigurasi cuti bersama dan tanggal merah yang menonaktifkan absensi otomatis</p>
        </div>
        <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2.5 rounded-xl font-semibold shadow-lg shadow-blue-500/30 transition-all flex items-center justify-center gap-2">
          <Plus className="w-5 h-5" /> Tambah Libur
        </button>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden mb-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          {mockHolidays.map((holiday, idx) => {
            const dateObj = new Date(holiday.date);
            const isPassed = dateObj < new Date();

            return (
              <div key={holiday.id} className={`p-5 sm:p-6 border-b border-slate-100 md:border-r transition-colors group ${
                isPassed ? 'bg-slate-50/50 grayscale-[50%] opacity-70 hover:opacity-100 hover:grayscale-0' : 'hover:bg-slate-50'
              }`}>
                <div className="flex justify-between items-start mb-4">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center border shadow-sm ${
                    isPassed ? 'bg-slate-100 border-slate-200 text-slate-500' : 'bg-red-50 border-red-100 text-red-500'
                  }`}>
                    <CalendarIcon className="w-6 h-6" />
                  </div>
                  <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button className="w-8 h-8 rounded-lg bg-white border border-slate-200 text-slate-400 hover:text-blue-600 hover:bg-blue-50 flex items-center justify-center transition-colors shadow-sm">
                      <Edit2 className="w-4 h-4" />
                    </button>
                    <button className="w-8 h-8 rounded-lg bg-white border border-slate-200 text-slate-400 hover:text-red-500 hover:bg-red-50 flex items-center justify-center transition-colors shadow-sm">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                
                <h3 className="font-bold text-gray-900 text-lg mb-1 group-hover:text-blue-700 transition-colors">{holiday.name}</h3>
                
                <div className="flex items-center gap-2 mb-3">
                  <span className={`text-[10px] items-center flex gap-1 font-bold px-2 py-0.5 rounded border uppercase tracking-wider ${
                    isPassed ? 'bg-slate-100 text-slate-600 border-slate-200' : 'bg-green-100 text-green-700 border-green-200'
                  }`}>
                    {isPassed ? 'Selesai' : 'Mendatang'}
                  </span>
                  
                  {holiday.isNational && (
                    <span className="text-[10px] items-center flex gap-1 font-bold px-2 py-0.5 rounded border uppercase tracking-wider bg-purple-100 text-purple-700 border-purple-200">
                      NASIONAL
                    </span>
                  )}
                </div>

                <p className="text-xl font-medium text-gray-700 mt-2  tracking-tight">
                  {dateObj.toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric'})}
                </p>
              </div>
            );
          })}
        </div>

        {mockHolidays.length === 0 && (
           <div className="text-center py-16 bg-white">
              <Umbrella className="w-12 h-12 text-slate-300 mx-auto mb-3" />
              <p className="text-gray-900 font-semibold mb-1">Daftar hari libur kosong.</p>
           </div>
        )}
      </div>
    </div>
  );
}
