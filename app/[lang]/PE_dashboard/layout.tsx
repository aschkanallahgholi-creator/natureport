import React from 'react';
import { DeveloperSidebar } from '../../../components/PE_dashboard/DeveloperSidebar';

export default async function DeveloperLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;

  return (
    // Wir nutzen hier flex-row, damit Sidebar links und Content rechts ist
    // Hintergrund ist schwarz, Text weiß, Font Sans (wie gewünscht)
    <div className="flex min-h-screen bg-black text-white font-sans">
      
      {/* Sidebar - Fixiert links */}
      <DeveloperSidebar lang={lang} />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col relative overflow-hidden bg-[#0A0A0A]"> 
        {/* bg-[#0A0A0A] ist ein minimal helleres Schwarz, um sich vom Sidebar-Schwarz abzuheben */}
        
        {/* Hier könnte optional noch eine Topbar rein, falls nicht in page.tsx enthalten */}
        
        <main className="flex-1 overflow-y-auto p-0">
          {children}
        </main>
      </div>
    </div>
  );
}