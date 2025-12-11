'use client';

import { useState } from 'react';
import { TopBar } from '../../../../components/dashboard/TopBar';
import { Plus, Trash2, Edit2, Database } from 'lucide-react';

// Mock Data (Später aus Prisma: FieldDefinition)
const MOCK_FIELDS = [
  { id: 'area_ha', label: 'Project Size', type: 'number', unit: 'Hectares' },
  { id: 'co2_est', label: 'Est. CO2 Capture', type: 'number', unit: 'Tons/Year' },
  { id: 'water_vol', label: 'Water Cleaned', type: 'number', unit: 'Liters' },
  { id: 'cert_pdf', label: 'Certificate', type: 'file', unit: 'PDF' },
];

export default function FieldLibraryPage() {
  const [fields, setFields] = useState(MOCK_FIELDS);
  const [isCreating, setIsCreating] = useState(false);

  return (
    <div className="min-h-screen bg-[#0A0A0A] pb-20">
      <TopBar title="Field Library" />

      <div className="p-8 max-w-[1200px] mx-auto">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h2 className="text-xl font-bold text-white mb-1">Global Data Fields</h2>
            <p className="text-white/40 text-sm">Define reusable data points for your templates.</p>
          </div>
          <button 
            onClick={() => setIsCreating(true)}
            className="bg-violet-600 hover:bg-violet-700 text-white px-5 py-2.5 rounded-lg font-bold flex items-center gap-2 transition-colors"
          >
            <Plus className="w-4 h-4" /> Create Field
          </button>
        </div>

        {/* Create Field Card (Conditional) */}
        {isCreating && (
          <div className="bg-slate-900 border border-violet-500/30 rounded-xl p-6 mb-8 animate-in fade-in slide-in-from-top-4">
            <h3 className="text-violet-400 font-bold mb-4 flex items-center gap-2">
              <Database className="w-4 h-4" /> New Field Definition
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
              <input type="text" placeholder="ID (e.g. depth_m)" className="bg-black border border-slate-700 rounded-lg p-3 text-white text-sm" />
              <input type="text" placeholder="Label (e.g. Water Depth)" className="bg-black border border-slate-700 rounded-lg p-3 text-white text-sm" />
              <select className="bg-black border border-slate-700 rounded-lg p-3 text-white text-sm">
                <option value="number">Number</option>
                <option value="text">Text</option>
                <option value="file">File Upload</option>
                <option value="textarea">Long Text</option>
              </select>
              <input type="text" placeholder="Unit (e.g. Meters)" className="bg-black border border-slate-700 rounded-lg p-3 text-white text-sm" />
            </div>
            <div className="flex justify-end gap-3">
              <button onClick={() => setIsCreating(false)} className="px-4 py-2 text-slate-400 hover:text-white text-sm font-bold">Cancel</button>
              <button onClick={() => setIsCreating(false)} className="px-6 py-2 bg-violet-600 hover:bg-violet-700 text-white rounded-lg text-sm font-bold">Save Field</button>
            </div>
          </div>
        )}

        {/* Fields Table */}
        <div className="bg-[#111] border border-white/5 rounded-xl overflow-hidden">
          <table className="w-full text-left text-sm">
            <thead className="bg-white/5 text-white/40 uppercase font-bold text-xs">
              <tr>
                <th className="px-6 py-4">System ID</th>
                <th className="px-6 py-4">Label</th>
                <th className="px-6 py-4">Type</th>
                <th className="px-6 py-4">Unit</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {fields.map((f) => (
                <tr key={f.id} className="hover:bg-white/5 transition-colors">
                  <td className="px-6 py-4 font-mono text-violet-400">{f.id}</td>
                  <td className="px-6 py-4 font-bold text-white">{f.label}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded text-xs font-bold border ${
                      f.type === 'number' ? 'bg-blue-500/10 text-blue-400 border-blue-500/20' :
                      f.type === 'file' ? 'bg-amber-500/10 text-amber-400 border-amber-500/20' :
                      'bg-slate-500/10 text-slate-400 border-slate-500/20'
                    }`}>
                      {f.type}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-slate-400">{f.unit || '-'}</td>
                  <td className="px-6 py-4 text-right flex justify-end gap-3">
                    <button className="text-slate-500 hover:text-white"><Edit2 className="w-4 h-4" /></button>
                    <button className="text-slate-500 hover:text-red-400"><Trash2 className="w-4 h-4" /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}