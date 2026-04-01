import { useAuth } from '@/lib/auth-context';
import { Eye, HardHat, Shield } from 'lucide-react';

export function RoleSwitcher() {
  const { login, user } = useAuth();
  
  if (!user) return null;

  const currentRole = user.role;

  return (
    <div className="fixed bottom-20 right-4 lg:bottom-6 lg:right-6 z-[60] group">
      <div className="bg-slate-900 border border-slate-700 text-white rounded-2xl shadow-2xl p-2 flex flex-col gap-2 overflow-hidden w-12 hover:w-48 transition-all duration-300">
        <div className="w-8 h-8 flex items-center justify-center shrink-0">
          <span className="text-[10px] font-bold text-slate-400 group-hover:hidden">DEV</span>
          <span className="text-[10px] font-bold text-slate-400 hidden group-hover:block ml-2 w-full">GANTI ROLE (DEMO)</span>
        </div>
        
        <div className="hidden group-hover:flex flex-col gap-1 px-1">
          <button 
            onClick={() => login('admin')}
            className={`flex items-center gap-2 p-2 rounded-lg text-sm transition-colors ${
              currentRole === 'ADMIN' ? 'bg-purple-500/20 text-purple-400' : 'hover:bg-slate-800'
            }`}
          >
            <Shield className="w-4 h-4" /> Admin
          </button>
          <button 
            onClick={() => login('supervisor')}
            className={`flex items-center gap-2 p-2 rounded-lg text-sm transition-colors ${
              currentRole === 'SUPERVISOR' ? 'bg-amber-500/20 text-amber-400' : 'hover:bg-slate-800'
            }`}
          >
            <Eye className="w-4 h-4" /> Supervisor
          </button>
          <button 
            onClick={() => login('staf')}
            className={`flex items-center gap-2 p-2 rounded-lg text-sm transition-colors ${
              currentRole === 'STAF' ? 'bg-green-500/20 text-green-400' : 'hover:bg-slate-800'
            }`}
          >
            <HardHat className="w-4 h-4" /> Staf
          </button>
        </div>
      </div>
    </div>
  );
}
