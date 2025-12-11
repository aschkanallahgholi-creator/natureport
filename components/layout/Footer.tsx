'use client';

import React from 'react';
import { usePathname } from 'next/navigation';

export function Footer({ dict, lang }: { dict: any; lang: string }) {
  const pathname = usePathname();
  
  // Wenn Onboarding -> Kein Footer rendern
  if (pathname?.includes('/onboarding')) {
      return null;
  }

  return (
    <footer className="relative bg-black border-t border-white/10 pt-20 pb-10 overflow-hidden">
       {/* Dein bestehender Footer Code hier... */}
       <div className="container mx-auto px-6">
           {/* ... */}
           <div className="text-gray-500">© 2025 NaturePort</div>
       </div>
    </footer>
  );
}