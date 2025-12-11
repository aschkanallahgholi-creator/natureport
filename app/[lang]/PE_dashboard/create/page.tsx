'use client';

import { useState } from 'react';
import { TopBar } from '../../../../components/PE_dashboard/TopBar';
import { ChevronRight, CheckCircle2, Circle } from 'lucide-react';

// Wir nutzen hier vorerst Dummy-Templates. Später laden wir die aus der API.
const MOCK_TEMPLATES = [
  { id: 't_forest', name: 'Reforestation', desc: 'Tree planting and forest management', color: '#10B981' },
  { id: 't_water', name: 'Water Protection', desc: 'Ocean cleanup and river preservation', color: '#3B82F6' },
  { id: 't_bio', name: 'Biodiversity', desc: 'Protecting endangered species', color: '#F59E0B' },
];

export default function CreateProjectPage() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    type: ''
  });

  const nextStep = () => setStep(s => s + 1);
  const prevStep = () => setStep(s => s - 1);

  return (
    <div className="min-h-screen bg-[#0A0A0A] pb-20">
      <TopBar title="Create New Project" />

      <div className="max-w-3xl mx-auto mt-10 px-6">
        
        {/* Progress Steps */}
        <div className="flex items-center justify-between mb-12 relative">
          <div className="absolute top-1/2 left-0 w-full h-px bg-white/10 -z-10"></div>
          
          {[1, 2, 3].map((s) => (
            <div key={s} className={`flex flex-col items-center gap-2 bg-[#0A0A0A] px-2`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm border-2 transition-all ${
                step >= s 
                  ? 'bg-[#59FF85] border-[#59FF85] text-black' 
                  : 'bg-black border-white/20 text-white/40'
              }`}>
                {step > s ? <CheckCircle2 className="w-5 h-5" /> : s}
              </div>
              <span className={`text-xs font-bold ${step >= s ? 'text-white' : 'text-white/40'}`}>
                {s === 1 ? 'General' : s === 2 ? 'Type' : 'Metrics'}
              </span>
            </div>
          ))}
        </div>

        {/* --- STEP 1: GENERAL INFO --- */}
        {step === 1 && (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4">
            <div className="bg-[#111] border border-white/10 rounded-[20px] p-8">
              <h2 className="text-xl font-bold text-white mb-6">General Information</h2>
              
              <div className="space-y-5">
                <div>
                  <label className="block text-xs font-bold text-white/60 mb-2 uppercase">Project Title</label>
                  <input 
                    type="text" 
                    value={formData.title}
                    onChange={(e) => setFormData({...formData, title: e.target.value})}
                    className="w-full bg-black border border-white/10 rounded-xl px-4 py-3 text-white focus:border-[#59FF85] focus:outline-none transition-colors"
                    placeholder="e.g. Bavarian Forest Restoration"
                  />
                </div>
                
                <div>
                  <label className="block text-xs font-bold text-white/60 mb-2 uppercase">Short Description</label>
                  <textarea 
                    value={formData.description}
                    onChange={(e) => setFormData({...formData, description: e.target.value})}
                    className="w-full bg-black border border-white/10 rounded-xl px-4 py-3 text-white focus:border-[#59FF85] focus:outline-none transition-colors h-32 resize-none"
                    placeholder="Describe the main goals of your project..."
                  />
                </div>
              </div>
            </div>
            
            <div className="flex justify-end">
              <button onClick={nextStep} className="px-8 py-3 bg-[#59FF85] hover:bg-[#46db70] text-black font-bold rounded-full transition-transform hover:scale-105 flex items-center gap-2">
                Next Step <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* --- STEP 2: PROJECT TYPE --- */}
        {step === 2 && (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4">
            <h2 className="text-xl font-bold text-white mb-4">Select Project Type</h2>
            
            <div className="grid grid-cols-1 gap-4">
              {MOCK_TEMPLATES.map((t) => (
                <div 
                  key={t.id}
                  onClick={() => setFormData({...formData, type: t.id})}
                  className={`
                    p-6 rounded-[20px] border cursor-pointer transition-all flex items-center justify-between group
                    ${formData.type === t.id 
                      ? 'bg-white/10 border-[#59FF85]' 
                      : 'bg-[#111] border-white/10 hover:border-white/30'}
                  `}
                >
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold" style={{ backgroundColor: `${t.color}20`, color: t.color }}>
                      {t.name.charAt(0)}
                    </div>
                    <div>
                      <h3 className="font-bold text-white text-lg">{t.name}</h3>
                      <p className="text-white/40 text-sm">{t.desc}</p>
                    </div>
                  </div>
                  
                  <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${formData.type === t.id ? 'border-[#59FF85] bg-[#59FF85]' : 'border-white/20'}`}>
                    {formData.type === t.id && <CheckCircle2 className="w-4 h-4 text-black" />}
                  </div>
                </div>
              ))}
            </div>

            <div className="flex justify-between pt-6">
              <button onClick={prevStep} className="px-6 py-3 text-white/60 hover:text-white font-bold transition-colors">
                Back
              </button>
              <button 
                onClick={nextStep} 
                disabled={!formData.type}
                className="px-8 py-3 bg-[#59FF85] hover:bg-[#46db70] disabled:opacity-50 disabled:cursor-not-allowed text-black font-bold rounded-full transition-transform hover:scale-105 flex items-center gap-2"
              >
                Next Step <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* --- STEP 3: DYNAMIC METRICS --- */}
        {step === 3 && (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4">
             <div className="bg-[#111] border border-white/10 rounded-[20px] p-8 text-center py-20">
                <h2 className="text-white font-bold text-lg mb-2">Dynamic Form Loader</h2>
                <p className="text-white/40 text-sm">
                  Here we will inject the <code>DynamicFormRenderer</code> based on the Template ID: 
                  <span className="text-[#59FF85] ml-1 font-mono">{formData.type}</span>
                </p>
                {/* 
                   Hier binden wir später die Komponente ein:
                   <DynamicFormRenderer template={fetchedTemplate} /> 
                */}
             </div>

             <div className="flex justify-between pt-6">
              <button onClick={prevStep} className="px-6 py-3 text-white/60 hover:text-white font-bold transition-colors">
                Back
              </button>
              <button 
                onClick={() => alert('Create Project Logic here!')}
                className="px-8 py-3 bg-[#59FF85] hover:bg-[#46db70] text-black font-bold rounded-full transition-transform hover:scale-105 flex items-center gap-2"
              >
                Create Project
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}