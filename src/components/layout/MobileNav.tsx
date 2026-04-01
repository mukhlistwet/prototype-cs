import { ClipboardList, Home, Ticket, User as UserIcon } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export function MobileNav() {
  const pathname = usePathname();

  const navItems = [
    { label: 'Beranda', href: '/staf/dashboard', match: '/staf/dashboard', icon: Home },
    { label: 'Tugas', href: '/staf/tugas', match: '/staf/tugas', icon: ClipboardList },
    { label: 'Tiket', href: '/staf/tiket', match: '/staf/tiket', icon: Ticket },
    { label: 'Profil', href: '/profil', match: '/profil', icon: UserIcon },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 z-50 lg:hidden safe-area-bottom">
      <div className="max-w-md mx-auto flex items-center justify-around py-2">
        {navItems.map((item) => {
          const isActive = pathname === item.match || pathname.startsWith(item.match + '/');
          const Icon = item.icon;
          
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex flex-col items-center gap-1 p-2 min-w-[64px] rounded-xl transition-colors ${
                isActive 
                  ? 'text-blue-600' 
                  : 'text-gray-400 hover:bg-slate-50'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span className="text-[10px] font-medium">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
