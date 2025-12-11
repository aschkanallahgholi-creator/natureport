'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  LayoutDashboard, 
  PlusCircle, 
  Wallet, 
  Settings, 
  LogOut, 
  Leaf 
} from 'lucide-react';
import { Logo } from '../ui/Logo'; // Falls du das Logo wiederverwenden willst

export function DeveloperSidebar({ lang }: { lang: string }) {
  const pathname = usePathname();

  const navItems = [
    { name: 'Dashboard', href: `/${lang}/PE_dashboard`, icon: LayoutDashboard, exact: true },
    { name: 'Create Project', href: `/${lang}/PE_dashboard/create`, icon: PlusCircle },
    { name: 'Payouts', href: `/${lang}/PE_dashboard/payouts`, icon: Wallet },
    { name: 'Settings', href: `/${lang}/PE_dashboard/settings`, icon: Settings },
  ];

  return (
    <aside className="w-72 bg-black border-r border-white/10 flex flex-col h-screen p-6 relative z-20">
      
      {/* Logo Area */}
      <div className="flex items-center gap-2 mb-10 pl-2">
         {/* Hier könntest du dein SVG Logo nutzen */}
         <Leaf className="w-6 h-6 text-[#59FF85]" />
         <span className="font-bold text-xl tracking-tight">NaturePort</span>
      </div>

      <div className="text-xs font-bold text-white/40 uppercase tracking-widest mb-4 pl-3">
        Developer Zone
      </div>
      
      <nav className="flex flex-col gap-2 flex-1">
        {navItems.map((item) => {
          const isActive = item.exact 
            ? pathname === item.href
            : pathname?.startsWith(item.href);

          return (
            <Link
              key={item.name}
              href={item.href}
              className={`
                flex items-center gap-3 px-4 py-3.5 rounded-[16px] text-sm font-bold transition-all duration-200
                ${isActive 
                  ? 'bg-white/10 text-[#59FF85] border border-white/5 shadow-[0_0_15px_rgba(89,255,133,0.1)]' 
                  : 'text-white/60 hover:text-white hover:bg-white/5'}
              `}
            >
              <item.icon className={`w-5 h-5 ${isActive ? 'text-[#59FF85]' : 'text-white/40'}`} />
              {item.name}
            </Link>
          );
        })}
      </nav>

      {/* Logout Area */}
      <div className="mt-auto pt-6 border-t border-white/10">
        <button className="flex items-center gap-3 px-4 py-3 w-full text-white/50 hover:text-red-400 hover:bg-red-500/10 rounded-[16px] text-sm font-bold transition-all">
          <LogOut className="w-5 h-5" />
          Logout
        </button>
      </div>
    </aside>
  );
}