'use client';

import { useAuth } from '@/lib/auth-context';
import { Download, FileText, Search } from 'lucide-react';

export default function AdminLaporanPage() {
  const { user } = useAuth();
  if (!user || user.role !== 'ADMIN') return null;

  return (
    <div className="animate-in fade-in duration-300">
      <div className="flex flex-col sm:flex-row justify-between sm:items-end gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Laporan & Analitik</h1>
          <p className="text-sm text-gray-500 mt-1">Generate laporan absensi, kinerja, dan penggunaan alat</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 mb-8">
        {[
          { title: 'Laporan Absensi Staf', desc: 'Rekap harian/bulanan kehadiran dan GPS', type: 'HR' },
          { title: 'Kinerja Area (Monitoring)', desc: 'Skor kebersihan dan ketepatan waktu tugas per lokasi', type: 'OPS' },
          { title: 'Pemakaian Inventaris (Gudang)', desc: 'Riwayat permintaan dan stok keluar per shift', type: 'LOGISTIK' },
          { title: 'Insiden & Tiket Kerusakan', desc: 'Durasi penanganan (SLA) dan frekuensi masalah teknis', type: 'TEKNIS' },
          { title: 'Laporan Konsolidasi Bulanan', desc: 'Dokumen lengkap untuk review manajemen', type: 'EXECUTIVE' },
        ].map((report, idx) => (
          <div key={idx} className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 hover:border-blue-300 hover:shadow-md transition-all group cursor-pointer flex flex-col items-start gap-4 h-full">
            <div className="bg-slate-50 border border-slate-100 p-3 rounded-xl">
              <FileText className="w-6 h-6 text-blue-600" />
            </div>
            
            <div className="flex-1">
              <h3 className="font-bold text-gray-900 group-hover:text-blue-700 transition-colors">{report.title}</h3>
              <p className="text-sm text-gray-500 mt-1">{report.desc}</p>
            </div>
            
            <div className="w-full flex items-center justify-between border-t border-slate-100 pt-4 mt-2">
              <span className="text-[10px] font-bold tracking-wider text-slate-400 bg-slate-100 px-2 py-1 rounded uppercase">
                Kategori: {report.type}
              </span>
              <button className="flex items-center gap-1.5 text-blue-600 bg-blue-50 px-3 py-1.5 rounded-lg text-xs font-bold hover:bg-blue-100 transition-colors shadow-[0_2px_10px_-4px_rgba(37,99,235,0.4)]">
                 <Download className="w-3.5 h-3.5" /> CSV / PDF
              </button>
            </div>
          </div>
        ))}
      </div>
      
      <div className="bg-slate-50 border border-slate-200 border-dashed rounded-2xl p-10 text-center">
        <Search className="w-10 h-10 text-slate-300 mx-auto mb-3" />
        <h3 className="font-semibold text-gray-900">Custom Report Builder</h3>
        <p className="text-sm text-gray-500 mt-1">Akan tersedia pada rilis versi 2.0</p>
      </div>
    </div>
  );
}
