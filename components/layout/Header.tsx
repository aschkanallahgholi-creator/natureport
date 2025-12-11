'use client';

import React from 'react';
import { Logo } from '../ui/Logo';
import { useAuth } from '../../app/hooks/useAuth';
import { usePathname, useRouter } from 'next/navigation';

export function Header({ dict }: { dict: any }) {
  const { login, logout, authenticated, username } = useAuth();
  const router = useRouter();
  const pathname = usePathname();
  const lang = pathname?.split('/')[1] || 'de';

  // NEU: Prüfung, ob wir im Onboarding sind
  const isOnboarding = pathname?.includes('/onboarding');

  return (
    <nav className="absolute top-0 left-0 w-full z-50 flex justify-between items-center py-6 px-6 lg:px-12 max-w-[1440px] left-1/2 -translate-x-1/2">
      <div className="flex items-center gap-2">
        <Logo className="h-8 w-auto" />
      </div>

      {/* Menu Pill - Nur anzeigen, wenn NICHT Onboarding */}
      {!isOnboarding && (
        <div className="hidden md:flex flex-row items-center px-8 gap-6 h-[48px] bg-black/10 backdrop-blur-[8px] rounded-[120px] border border-white/5">
            <a href="#" className="text-white hover:text-[#59FF85] transition-colors text-base">{dict.home}</a>
            <div className="h-3 w-px bg-white/5 rotate-90"></div>
            <a href="#" className="text-white hover:text-[#59FF85] transition-colors text-base">{dict.services}</a>
            {/* ... weitere Links ... */}
        </div>
      )}

      {/* Auth Bereich: Im Onboarding ausblenden oder nur Account zeigen */}
      <div className="flex items-center gap-4">
        {!isOnboarding && !authenticated && (
          <>
            <button onClick={() => router.push(`/${lang}/signup`)} className="h-[48px] px-8 rounded-[270px] bg-black/16 backdrop-blur-md border border-white/10 hover:bg-white/10 transition font-bold text-white">
              {dict.signup}
            </button>
            <button onClick={() => login()} className="h-[48px] px-8 rounded-[270px] bg-[linear-gradient(101.44deg,#00CC36_0.93%,#59FF85_99.17%)] text-[#00330E] font-bold shadow-[0_0_20px_rgba(89,255,133,0.4)] hover:scale-105 transition-transform">
              {dict.login}
            </button>
          </>
        )}

        {/* Falls User eingeloggt ist, zeigen wir auch im Onboarding nur den Usernamen oder Logout */}
        {authenticated && (
          <div className="flex items-center gap-3">
            <span className="text-sm text-white/70">
              {username || dict.account || 'Account'}
            </span>
            <button onClick={() => logout()} className="h-[40px] px-5 rounded-[270px] bg-white/10 hover:bg-white/20 border border-white/20 transition text-sm font-medium text-white">
              Logout
            </button>
          </div>
        )}
      </div>
    </nav>
  );
}