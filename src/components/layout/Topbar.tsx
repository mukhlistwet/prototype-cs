import { Bell, Menu, Search } from 'lucide-react';
import { useAuth } from '@/lib/auth-context';
import { usePathname } from 'next/navigation';

interface TopbarProps {
  onMenuClick: () => void;
}

export function Topbar({ onMenuClick }: TopbarProps) {
  const { user } = useAuth();
  const pathname = usePathname();

  // Simple title mapping
  const getPageTitle = () => {
    const segments = pathname.split('/').filter(Boolean);
    if (segments.length > 1) {
      const last = segments[segments.length - 1];
      if (last === 'dashboard') return 'Dashboard';
      return last.split('-').map(s => s.charAt(0).toUpperCase() + s.slice(1)).join(' ');
    }
    return 'Dashboard';
  };

  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-30">
      <div className="px-4 sm:px-6 h-14 flex items-center justify-between">
        
        <div className="flex items-center gap-2">
          <button 
            onClick={onMenuClick} 
            className="lg:hidden p-2 -ml-2 text-gray-600 hover:bg-slate-100 rounded-lg transition-colors"
          >
            <Menu className="w-5 h-5" />
          </button>
          <h2 className="text-sm font-semibold text-gray-900 hidden lg:block">
            {getPageTitle()}
          </h2>
        </div>

        <div className="flex items-center gap-3">
          {user?.role === 'ADMIN' && (
            <div className="hidden sm:flex items-center border border-slate-200 rounded-xl px-3 py-2 gap-2 w-64 bg-slate-50 focus-within:bg-white focus-within:ring-2 focus-within:ring-blue-500 transition-all">
              <Search className="w-4 h-4 text-gray-400" />
              <input 
                type="text" 
                placeholder="Cari..." 
                className="text-sm outline-none w-full bg-transparent"
              />
            </div>
          )}

          <button className="relative p-2 text-gray-500 hover:bg-slate-100 rounded-lg transition-colors">
            <Bell className="w-5 h-5" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 border border-white rounded-full"></span>
          </button>

          {user?.role === 'STAF' && (
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-green-500 to-green-700 flex items-center justify-center text-white text-xs font-bold ring-2 ring-white">
              {user.name.charAt(0).toUpperCase()}
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
