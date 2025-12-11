import React from 'react';

export function LegalPageLayout({ title, children }: { title: string, children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-black text-white pt-32 pb-20 px-6 lg:px-12">
      <div className="max-w-[800px] mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold mb-8 text-[#59FF85]">{title}</h1>
        <div className="prose prose-invert prose-lg max-w-none text-gray-300">
          {children}
        </div>
      </div>
    </div>
  );
}