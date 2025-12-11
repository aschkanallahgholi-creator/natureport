'use client';

import { Bell } from 'lucide-react';
import { useAuth } from '../../app/hooks/useAuth'; // Dein bestehender Hook

export function TopBar({ title }: { title: string }) {
  const { username } = useAuth();

  return (
    <header className="h-20 px-8 flex items-center justify-between border-b border-white/5 bg-black/40 backdrop-blur-md sticky top-0 z-10">
      
      {/* Page Title */}
      <h1 className="text-xl font-bold text-white tracking-wide">
        {title}
      </h1>

      {/* Right Side Actions */}
      <div className="flex items-center gap-6">
        
        {/* Notification Bell */}
        <button className="relative p-2 text-white/60 hover:text-white transition-colors rounded-full hover:bg-white/5">
          <Bell className="w-5 h-5" />
          <span className="absolute top-2 right-2 w-2 h-2 bg-[#59FF85] rounded-full border border-black"></span>
        </button>

        {/* User Profile Pill */}
        <div className="flex items-center gap-3 pl-6 border-l border-white/10">
          <div className="text-right hidden sm:block">
            <div className="text-sm font-bold text-white">{username || 'Developer'}</div>
            <div className="text-xs text-white/40 font-medium">Organization Admin</div>
          </div>
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#00CC36] to-[#59FF85] p-[1px]">
            <div className="w-full h-full rounded-full bg-black flex items-center justify-center text-[#59FF85] font-bold">
              {username ? username.charAt(0).toUpperCase() : 'D'}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}