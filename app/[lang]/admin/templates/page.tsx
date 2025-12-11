'use client';

import { useState } from 'react';
import { TopBar } from '../../../../components/dashboard/TopBar';
import { TemplateBuilder } from '../../../../components/admin/TemplateBuilder'; // Pfad anpassen falls nötig
import { Layers } from 'lucide-react';

// Mock Data
const LIBRARY_FIELDS = [
  { id: 'area_ha', label: 'Project Size', type: 'number', unit: 'Hectares' },
  { id: 'co2_est', label: 'Est. CO2 Capture', type: 'number', unit: 'Tons/Year' },
  { id: 'water_vol', label: 'Water Cleaned', type: 'number', unit: 'Liters' },
  { id: 'cert_pdf', label: 'Certificate', type: 'file', unit: 'PDF' },
];

export default function TemplatesPage() {
  const [templates, setTemplates] = useState([
    { id: 't_forest', name: 'Reforestation' },
    { id: 't_water', name: 'Water Protection' }
  ]);

  const handleSaveTemplate = (name: string, fields: string[]) => {
    alert(`Saving Template "${name}" with fields: ${fields.join(', ')}`);
    // Hier würde die Server Action aufgerufen werden
  };

  return (
    <div className="min-h-screen bg-[#0A0A0A] pb-20">
      <TopBar title="Template Builder" />

      <div className="p-8 max-w-[1600px] mx-auto">
        
        {/* Intro */}
        <div className="mb-8 flex items-center gap-4">
          <div className="w-12 h-12 bg-violet-600/20 rounded-lg flex items-center justify-center text-violet-500">
            <Layers className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-white">Project Templates</h2>
            <p className="text-white/40 text-sm">Assemble data fields into project blueprints.</p>
          </div>
        </div>

        {/* Builder Component */}
        <TemplateBuilder 
          initialFields={LIBRARY_FIELDS} 
          onSave={handleSaveTemplate} 
        />

        {/* Existing Templates List (Simple View) */}
        <div className="mt-12">
          <h3 className="text-lg font-bold text-white mb-4">Existing Templates</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {templates.map(t => (
              <div key={t.id} className="bg-[#111] border border-white/5 p-6 rounded-xl hover:border-violet-500/50 transition-colors cursor-pointer group">
                <div className="flex justify-between items-start mb-4">
                  <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-white font-bold">
                    {t.name.charAt(0)}
                  </div>
                  <span className="text-xs text-slate-500 bg-slate-900 px-2 py-1 rounded">ID: {t.id}</span>
                </div>
                <h4 className="font-bold text-white group-hover:text-violet-400 transition-colors">{t.name}</h4>
                <p className="text-xs text-slate-500 mt-2">Click to edit structure</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}