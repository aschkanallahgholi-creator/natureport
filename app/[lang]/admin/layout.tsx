import React from 'react';
import { AdminSidebar } from '../../../components/admin/AdminSidebar';

export default async function AdminLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;

  return (
    <div className="flex min-h-screen bg-black text-white font-sans">
      
      {/* Admin Sidebar */}
      <AdminSidebar lang={lang} />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col relative overflow-hidden bg-[#0A0A0A]">
        <main className="flex-1 overflow-y-auto p-0">
          {children}
        </main>
      </div>
    </div>
  );
}