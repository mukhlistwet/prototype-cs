'use client';

import { useAuth } from '@/lib/auth-context';
import { Role, User } from '@/lib/types';
import { 
  BarChart3, Building2, CalendarCheck, CalendarOff, ClipboardList, 
  LayoutDashboard, LogOut, MapPin, Megaphone, Package, 
  PackageCheck, SearchCheck, Sparkles, Ticket, Users 
} from 'lucide-react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  role: Role;
  user: User;
}

export function Sidebar({ isOpen, onClose, role, user }: SidebarProps) {
  const pathname = usePathname();
  const router = useRouter();
  const { logout } = useAuth();

  const handleLogout = () => {
    logout();
    router.push('/login');
  };

  const menuConfig = {
    ADMIN: [
      { section: 'Utama', items: [{ label: 'Dashboard', href: '/admin/dashboard', icon: LayoutDashboard }] },
      { section: 'Kelola', items: [
        { label: 'Pengguna', href: '/admin/pengguna', icon: Users },
        { label: 'Lokasi', href: '/admin/lokasi', icon: MapPin },
        { label: 'Lingkup Kerja', href: '/admin/lingkup-kerja', icon: ClipboardList },
        { label: 'Inventaris', href: '/admin/inventaris', icon: Package },
      ]},
      { section: 'Lainnya', items: [
        { label: 'Laporan', href: '/admin/laporan', icon: BarChart3 },
        { label: 'Pengumuman', href: '/admin/pengumuman', icon: Megaphone },
        { label: 'Hari Libur', href: '/admin/hari-libur', icon: CalendarOff },
      ]}
    ],
    SUPERVISOR: [
      { section: '', items: [
        { label: 'Dashboard', href: '/supervisor/dashboard', icon: LayoutDashboard },
        { label: 'Penugasan', href: '/supervisor/penugasan', icon: CalendarCheck },
        { label: 'Monitoring', href: '/supervisor/monitoring', icon: SearchCheck },
        { label: 'Tiket', href: '/supervisor/tiket', icon: Ticket },
        { label: 'Permintaan', href: '/supervisor/permintaan', icon: PackageCheck },
      ]}
    ],
    STAF: [
      { section: '', items: [
        { label: 'Dashboard', href: '/staf/dashboard', icon: LayoutDashboard },
        { label: 'Tugas', href: '/staf/tugas', icon: ClipboardList },
        { label: 'Tiket', href: '/staf/tiket', icon: Ticket },
        { label: 'Profil Saya', href: '/profil', icon: Users },
      ]}
    ]
  };

  const getMenuItems = () => menuConfig[role] || menuConfig.STAF;

  const getRoleColors = () => {
    switch (role) {
      case 'ADMIN': return 'from-purple-500 to-purple-700 text-purple-600 bg-purple-100';
      case 'SUPERVISOR': return 'from-amber-500 to-amber-700 text-amber-600 bg-amber-100';
      case 'STAF': return 'from-green-500 to-green-700 text-green-600 bg-green-100';
      default: return 'from-blue-500 to-blue-700 text-blue-600 bg-blue-100';
    }
  };

  const roleColors = getRoleColors();

  return (
    <aside className={`fixed inset-y-0 left-0 z-50 w-64 bg-white border-r border-slate-200 transform ${isOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0 lg:static transition-transform duration-300 flex flex-col`}>
      <div className="flex items-center gap-3 h-14 lg:h-16 px-6 border-b border-slate-100 shrink-0">
        <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center">
          <Sparkles className="w-4 h-4 text-white" />
        </div>
        <span className="font-bold text-gray-900">CleanPro</span>
      </div>

      <div className="p-4 flex-1 overflow-y-auto">
        <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl mb-4 border border-slate-100">
          <div className={`w-9 h-9 rounded-full bg-gradient-to-br ${roleColors.split(' ')[0]} ${roleColors.split(' ')[1]} flex items-center justify-center text-white text-sm font-bold`}>
            {user.name.charAt(0).toUpperCase()}
          </div>
          <div className="min-w-0">
            <p className="text-sm font-semibold text-gray-900 truncate">{user.name}</p>
            <p className="text-xs text-gray-500 capitalize">{role.toLowerCase()}</p>
          </div>
        </div>

        {getMenuItems().map((section, idx) => (
          <div key={idx} className="mb-4">
            {section.section && (
              <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider px-3 mb-2">
                {section.section}
              </p>
            )}
            <nav className="space-y-1">
              {section.items.map((item, i) => {
                const isActive = pathname === item.href || pathname.startsWith(item.href + '/');
                return (
                  <Link 
                    key={i} 
                    href={item.href}
                    onClick={() => onClose()}
                    className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                      isActive 
                        ? 'text-white bg-blue-600 shadow-md shadow-blue-500/20' 
                        : 'text-gray-600 hover:bg-slate-100'
                    }`}
                  >
                    <item.icon className={`w-5 h-5 ${isActive ? 'text-white' : 'text-gray-500'}`} />
                    {item.label}
                  </Link>
                );
              })}
            </nav>
          </div>
        ))}
      </div>

      <div className="p-4 border-t border-slate-100 shrink-0">
        <button 
          onClick={handleLogout} 
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-red-600 hover:bg-red-50 transition-colors"
        >
          <LogOut className="w-5 h-5" />
          Keluar
        </button>
      </div>
    </aside>
  );
}
