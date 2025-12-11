'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '../../app/hooks/useAuth';

// --- ICONS ---
const Icons = {
  LinkedIn: <svg className="size-3.5" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>,
  Instagram: <svg className="size-3.5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>,
  TikTok: <svg className="size-3.5" fill="currentColor" viewBox="0 0 24 24"><path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.03 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.49-3.35-3.98-5.6-.48-2.21.08-4.55 1.46-6.39.75-1.03 1.78-1.9 2.94-2.48.66-.33 1.35-.58 2.07-.72v4.14c-.65.24-1.22.69-1.63 1.25-.97 1.31-.76 3.17.47 4.23 1.24 1.1 3.14 1.05 4.31-.13.79-.81 1.23-1.92 1.2-3.04.02-2.99.01-5.99.01-8.99z"/></svg>,
  YouTube: <svg className="size-3.5" fill="currentColor" viewBox="0 0 24 24"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>,
  Facebook: <svg className="size-3.5" fill="currentColor" viewBox="0 0 24 24"><path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z"/></svg>,
  Telegram: <svg className="size-3.5" fill="currentColor" viewBox="0 0 24 24"><path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/></svg>,
  WhatsApp: <svg className="size-3.5" fill="currentColor" viewBox="0 0 24 24"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/></svg>
};

const SOCIAL_PLATFORMS = [
  { id: 'linkedin', label: 'LinkedIn', icon: Icons.LinkedIn },
  { id: 'instagram', label: 'Instagram', icon: Icons.Instagram },
  { id: 'tiktok', label: 'TikTok', icon: Icons.TikTok },
  { id: 'youtube', label: 'YouTube', icon: Icons.YouTube },
  { id: 'facebook', label: 'Facebook', icon: Icons.Facebook },
  { id: 'telegram', label: 'Telegram', icon: Icons.Telegram },
  { id: 'whatsapp', label: 'WhatsApp', icon: Icons.WhatsApp },
];

const InputField = ({ label, name, value, onChange, type = "text", required = false, placeholder = "" }: any) => (
  <div className="flex flex-col gap-1.5 w-full">
    <label className="text-[10px] uppercase tracking-wide text-gray-500 font-bold">
      {label} {required && <span className="text-[#59FF85]">*</span>}
    </label>
    <input type={type} name={name} value={value} onChange={onChange} placeholder={placeholder}
      className="h-11 px-4 rounded-xl bg-white/5 border border-white/10 text-white text-sm focus:border-[#59FF85] focus:outline-none focus:bg-white/10 transition-colors placeholder:text-gray-700" />
  </div>
);

type MediaItem = { id: string; type: 'image' | 'video' | 'youtube'; url: string; file?: File; isMain?: boolean; };

export function OnboardingWizard({ dict, lang }: { dict: any; lang: string }) {
  const router = useRouter();
  const { username } = useAuth();
  const mockKeycloakId = "user-dev-123"; 

  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [kycStatus, setKycStatus] = useState<'idle' | 'checking' | 'verified' | 'failed'>('idle');

  // STATE
  const [basics, setBasics] = useState({ companyName: '', legalForm: '', taxId: '', street: '', city: '', zip: '', country: '', description: '', website: '' });
  const [socials, setSocials] = useState<{ platform: string; url: string }[]>([]);
  const [activeSocialEdit, setActiveSocialEdit] = useState<string | null>(null);
  const [tempSocialUrl, setTempSocialUrl] = useState('');
  
  // Media State
  const [mediaItems, setMediaItems] = useState<MediaItem[]>([]);
  const [tempYoutube, setTempYoutube] = useState('');
  
  // NEW: Dedicated Logo State
  const [logo, setLogo] = useState<{ file: File; url: string } | null>(null);

  // LOGIC
  const isStepValid = () => step === 1 ? (basics.companyName && basics.legalForm && basics.street && basics.city && basics.zip && basics.country && kycStatus === 'verified') : true;
  const handleBasicChange = (e: any) => setBasics({ ...basics, [e.target.name]: e.target.value });
  const handleVerifyKYC = () => { if (!basics.taxId) return; setKycStatus('checking'); setTimeout(() => { const cleanId = basics.taxId.trim().toUpperCase(); if(/^(DE|AT|CH)[0-9A-Z]{8,}$/.test(cleanId)) setKycStatus('verified'); else setKycStatus('failed'); }, 1000); };
  
  const startEditingSocial = (platformId: string) => { const existing = socials.find(s => s.platform === platformId); setTempSocialUrl(existing ? existing.url : ''); setActiveSocialEdit(platformId); };
  const saveSocial = () => { if (!activeSocialEdit) return; if (tempSocialUrl.trim() === '') setSocials(socials.filter(s => s.platform !== activeSocialEdit)); else { const others = socials.filter(s => s.platform !== activeSocialEdit); setSocials([...others, { platform: activeSocialEdit, url: tempSocialUrl }]); } setActiveSocialEdit(null); setTempSocialUrl(''); };
  const isSocialActive = (platformId: string) => socials.some(s => s.platform === platformId);

  // NEW: Logo Upload Handler
  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
      if (e.target.files && e.target.files[0]) {
          const file = e.target.files[0];
          // In real implementation: Check size/type
          setLogo({ file, url: URL.createObjectURL(file) });
      }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => { 
      if (e.target.files && e.target.files.length > 0) { 
          const files = Array.from(e.target.files); 
          const newItems: MediaItem[] = files.map((file, index) => ({ 
              id: Math.random().toString(36).substr(2, 9), 
              type: file.type.startsWith('video') ? 'video' : 'image', 
              url: URL.createObjectURL(file), 
              file: file, 
              isMain: mediaItems.length === 0 && index === 0
          })); 
          setMediaItems([...mediaItems, ...newItems]); 
      } 
  };
  
  const addYoutubeLink = () => { if (!tempYoutube) return; setMediaItems([...mediaItems, { id: Math.random().toString(36).substr(2, 9), type: 'youtube', url: tempYoutube, isMain: mediaItems.length === 0 }]); setTempYoutube(''); };
  const removeMedia = (id: string) => setMediaItems(mediaItems.filter(m => m.id !== id));
  const setMainMedia = (id: string) => setMediaItems(mediaItems.map(m => ({ ...m, isMain: m.id === id })));

  const handleSubmit = async () => { 
      setLoading(true); 
      const linkedIn = socials.find(s => s.platform === 'linkedin')?.url || ''; 
      const instagram = socials.find(s => s.platform === 'instagram')?.url || ''; 
      
      try { 
          const payload = { 
              keycloakId: mockKeycloakId, 
              email: "demo@natureport.eu", 
              firstName: username || "User", 
              ...basics, 
              linkedin: linkedIn, 
              instagram: instagram, 
              // Sending logo URL (mock) and media list
              logoUrl: logo ? logo.url : '',
              mediaItems: mediaItems.map(m => ({ type: m.type, url: m.url, isMain: m.isMain })) 
          }; 
          
          const res = await fetch('/api/onboarding', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) }); 
          if (res.ok) setStep(5); else alert('Error submitting profile'); 
      } catch (e) { console.error(e); } finally { setLoading(false); } 
  };

  // --- RENDERS ---

  const renderStep1 = () => (
    <div className="space-y-6 max-w-2xl animate-in fade-in slide-in-from-right-4">
        <div className="grid grid-cols-2 gap-4">
            <InputField label={dict.labels.company_name} name="companyName" value={basics.companyName} onChange={handleBasicChange} required />
            <InputField label={dict.labels.legal_form} name="legalForm" value={basics.legalForm} onChange={handleBasicChange} required placeholder="GmbH, AG, Ltd..." />
        </div>
        <div className={`p-4 rounded-xl border border-white/10 bg-white/5 space-y-3 ${kycStatus === 'failed' ? 'border-red-500/50 bg-red-500/10' : ''}`}>
            <div className="flex justify-between items-center">
                <label className="text-[10px] uppercase font-bold text-[#59FF85] tracking-wider flex items-center gap-2">
                    {dict.labels.tax_id} * {kycStatus === 'verified' && '✓'}
                </label>
            </div>
            <div className="flex gap-3">
                <input type="text" placeholder="DE123456789" name="taxId" value={basics.taxId} onChange={handleBasicChange}
                    className="flex-1 h-10 bg-black/40 border border-white/10 rounded-lg px-3 text-sm text-white focus:border-[#59FF85] focus:outline-none" />
                <button onClick={handleVerifyKYC} disabled={kycStatus === 'verified'}
                    className="px-4 h-10 bg-white/10 border border-white/10 hover:bg-white/20 rounded-lg text-xs font-bold transition text-white">
                    {kycStatus === 'verified' ? 'Verified' : 'Check'}
                </button>
            </div>
        </div>
        <InputField label={dict.labels.street} name="street" value={basics.street} onChange={handleBasicChange} required />
        <div className="grid grid-cols-3 gap-4">
            <InputField label={dict.labels.zip} name="zip" value={basics.zip} onChange={handleBasicChange} required />
            <InputField label={dict.labels.city} name="city" value={basics.city} onChange={handleBasicChange} required />
            <InputField label={dict.labels.country} name="country" value={basics.country} onChange={handleBasicChange} required />
        </div>
    </div>
  );

  const renderStep2 = () => (
    <div className="space-y-8 max-w-2xl animate-in fade-in slide-in-from-right-4">
        <InputField label={dict.labels.website} name="website" value={basics.website} onChange={handleBasicChange} placeholder="https://" />
        <div className="p-6 bg-white/5 border border-white/10 rounded-2xl">
            <label className="text-[10px] uppercase font-bold text-gray-500 tracking-wider mb-4 block">Active Channels</label>
            <div className="flex flex-wrap gap-3 mb-4">
                {SOCIAL_PLATFORMS.map(p => {
                    const active = isSocialActive(p.id);
                    const editing = activeSocialEdit === p.id;
                    return (
                        <button key={p.id} onClick={() => startEditingSocial(p.id)}
                            className={`flex items-center gap-2 px-3 py-1.5 rounded-full border transition-all duration-200 text-xs font-bold
                                ${active ? 'bg-[#59FF85]/20 border-[#59FF85] text-[#59FF85]' : 'bg-white/5 border-white/10 text-gray-400 hover:text-white'}
                                ${editing ? 'ring-1 ring-white' : ''}`}>
                            {p.icon} <span>{p.label}</span> {active && '✓'}
                        </button>
                    );
                })}
            </div>
            {activeSocialEdit && (
                <div className="flex items-center gap-3 bg-black/40 p-3 rounded-xl border border-white/10 animate-in fade-in">
                    <span className="text-white pl-1">{SOCIAL_PLATFORMS.find(p => p.id === activeSocialEdit)?.icon}</span>
                    <input autoFocus type="text" value={tempSocialUrl} onChange={(e) => setTempSocialUrl(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && saveSocial()}
                        placeholder="Link..." className="flex-1 bg-transparent border-none text-white text-sm focus:outline-none" />
                    <button onClick={saveSocial} className="text-xs bg-[#59FF85] text-black px-3 py-1 rounded font-bold">OK</button>
                </div>
            )}
        </div>
        <div className="space-y-2">
            <label className="text-[10px] uppercase font-bold text-gray-500 tracking-wider">{dict.labels.description}</label>
            <textarea name="description" rows={4} value={basics.description} onChange={handleBasicChange}
                className="w-full p-4 bg-white/5 border border-white/10 rounded-xl text-white text-sm focus:border-[#59FF85] focus:outline-none resize-none" placeholder="Description..."></textarea>
        </div>
    </div>
  );

  const renderStep3 = () => (
    <div className="space-y-6 max-w-3xl animate-in fade-in slide-in-from-right-4">
        
        {/* TOP: LOGO UPLOAD */}
        <div className="flex items-center gap-6 p-4 bg-white/5 border border-white/10 rounded-2xl">
            <div className="relative group cursor-pointer size-20 shrink-0">
                <input type="file" accept="image/*" onChange={handleLogoUpload} className="absolute inset-0 opacity-0 cursor-pointer z-10" />
                <div className="size-full rounded-full bg-black border border-white/10 overflow-hidden flex items-center justify-center">
                    {logo ? <img src={logo.url} className="size-full object-cover" /> : <span className="text-2xl">🏢</span>}
                </div>
                <div className="absolute inset-0 bg-black/50 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition">
                    <span className="text-[9px] text-white font-bold">CHANGE</span>
                </div>
            </div>
            <div>
                <h4 className="text-sm font-bold text-white">Company Logo</h4>
                <p className="text-xs text-gray-500">Square JPG or PNG, max 2MB.</p>
            </div>
        </div>

        {/* BOTTOM: MEDIA GALLERY */}
        <div className="space-y-4">
            <div className="flex gap-4">
                <div className="flex-1 h-24 border-2 border-dashed border-white/10 hover:border-[#59FF85]/50 bg-white/5 hover:bg-white/10 rounded-xl flex flex-col items-center justify-center transition cursor-pointer group relative">
                    <input type="file" multiple accept="image/*,video/*" onChange={handleFileUpload} className="absolute inset-0 opacity-0 cursor-pointer" />
                    <div className="text-xl mb-1 group-hover:scale-110 transition">☁️</div>
                    <p className="text-xs font-bold text-white">Upload Gallery Media</p>
                </div>
                <div className="flex-1 border border-white/10 rounded-xl p-3 bg-white/5 flex flex-col justify-center gap-2">
                    <input type="text" value={tempYoutube} onChange={(e) => setTempYoutube(e.target.value)} placeholder="YouTube Link..."
                        className="w-full h-8 px-3 rounded-lg bg-black/40 border border-white/10 text-white text-xs focus:border-[#59FF85] focus:outline-none" />
                    <button onClick={addYoutubeLink} className="w-full h-7 rounded-lg bg-white/10 border border-white/10 hover:bg-white/20 text-white font-bold text-xs">Add Video</button>
                </div>
            </div>

            {mediaItems.length > 0 && <p className="text-[10px] text-gray-500 text-right">Click to set Cover</p>}
            
            <div className="grid grid-cols-4 gap-3 max-h-[220px] overflow-y-auto custom-scrollbar pr-2">
                {mediaItems.map((item) => (
                    <div key={item.id} onClick={() => setMainMedia(item.id)}
                        className={`aspect-square bg-gray-800 rounded-xl overflow-hidden relative group cursor-pointer border-2 transition-colors ${item.isMain ? 'border-[#59FF85]' : 'border-transparent hover:border-white/20'}`}>
                        {item.type === 'image' && <img src={item.url} className="w-full h-full object-cover" />}
                        {item.type === 'video' && <video src={item.url} className="w-full h-full object-cover" />}
                        {item.type === 'youtube' && <div className="w-full h-full flex items-center justify-center text-red-500">▶️</div>}
                        {item.isMain && <div className="absolute top-2 right-2 bg-[#59FF85] text-black text-[8px] font-bold px-1.5 py-0.5 rounded shadow">COVER</div>}
                        <button onClick={(e) => { e.stopPropagation(); removeMedia(item.id); }} className="absolute bottom-2 right-2 bg-black/60 text-white p-1 rounded hover:bg-red-500 transition opacity-0 group-hover:opacity-100 text-[10px]">✕</button>
                    </div>
                ))}
            </div>
        </div>
    </div>
  );

  const renderStep4 = () => {
    const mainMedia = mediaItems.find(m => m.isMain) || mediaItems[0];
    return (
    <div className="w-full h-full bg-black rounded-2xl overflow-hidden border border-white/10 flex flex-col animate-in fade-in zoom-in-95">
        <div className="h-48 bg-gray-800 relative w-full overflow-hidden shrink-0 group">
             {mainMedia ? (mainMedia.type === 'image' ? <img src={mainMedia.url} className="w-full h-full object-cover opacity-60" /> : <video src={mainMedia.url} className="w-full h-full object-cover opacity-60" />) : <div className="w-full h-full bg-gray-800" />}
             <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent"></div>
             <button onClick={() => setStep(3)} className="absolute top-4 right-4 px-3 py-1 bg-black/50 backdrop-blur rounded-lg border border-white/10 text-[10px] text-white hover:bg-[#59FF85] hover:text-black opacity-0 group-hover:opacity-100 transition">Edit Cover</button>
        </div>
        <div className="p-8 relative -top-10 flex-1 flex flex-col">
             <div className="flex gap-5 items-end mb-6">
                <div className="size-20 rounded-2xl bg-gray-900 border-2 border-black flex items-center justify-center text-3xl shadow-xl overflow-hidden">
                    {/* LOGO DISPLAY */}
                    {logo ? <img src={logo.url} className="size-full object-cover"/> : "🏢"}
                </div>
                <div className="mb-1">
                    <h1 className="text-2xl font-bold text-white">{basics.companyName || 'Company'}</h1>
                    <p className="text-xs text-gray-400">{basics.city}, {basics.country} • {basics.legalForm}</p>
                </div>
                <button onClick={() => setStep(1)} className="ml-auto text-[10px] text-gray-500 hover:text-[#59FF85]">Edit Details</button>
             </div>
             <div className="grid grid-cols-3 gap-8 flex-1 min-h-0">
                 <div className="col-span-2 overflow-y-auto custom-scrollbar pr-2 relative group">
                     <button onClick={() => setStep(2)} className="absolute top-0 right-0 text-[10px] text-gray-500 hover:text-[#59FF85] opacity-0 group-hover:opacity-100 transition">Edit</button>
                     <h3 className="text-xs font-bold text-white mb-2 uppercase tracking-wide">About</h3>
                     <p className="text-sm text-gray-400 leading-relaxed whitespace-pre-wrap break-words">{basics.description || 'No description.'}</p>
                     <div className="mt-6 grid grid-cols-3 gap-3 opacity-60">
                         {mediaItems.slice(0,3).map(m => <div key={m.id} className="aspect-video bg-gray-800 rounded border border-white/10 overflow-hidden">{m.type === 'image' && <img src={m.url} className="w-full h-full object-cover"/>}</div>)}
                     </div>
                 </div>
                 <div className="col-span-1">
                     <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                         <p className="text-[10px] text-gray-500 uppercase font-bold mb-3">Status</p>
                         <div className="flex justify-between items-center text-xs mb-3">
                             <span className="text-gray-300">KYC</span>
                             <span className={kycStatus === 'verified' ? "text-[#59FF85] font-bold" : "text-yellow-500"}>{kycStatus === 'verified' ? 'Verified' : 'Pending'}</span>
                         </div>
                         <div className="flex flex-wrap gap-2">
                             {basics.website && <span className="px-2 py-1 bg-white/10 rounded text-[10px] text-white border border-white/5">Web</span>}
                             {socials.map(s => <span key={s.platform} className="px-2 py-1 bg-white/10 rounded text-[10px] text-gray-300 border border-white/5 capitalize">{s.platform}</span>)}
                         </div>
                     </div>
                 </div>
             </div>
        </div>
    </div>
  )};

  const renderSuccess = () => (
      <div className="flex flex-col items-center justify-center h-full text-center animate-in zoom-in-95">
          <div className="size-20 rounded-full bg-[#59FF85]/20 flex items-center justify-center mb-4 shadow-[0_0_40px_rgba(89,255,133,0.3)]">
              <svg className="size-10 text-[#59FF85]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
          </div>
          <h2 className="text-3xl font-bold text-white mb-2">You are all set!</h2>
          <p className="text-gray-400 text-sm mb-8">Your profile has been created successfully.</p>
          <button onClick={() => router.push(`/${lang}/company_dashboard`)} className="px-8 py-3 rounded-full bg-[#59FF85] text-black font-bold text-sm hover:scale-105 transition shadow-[0_0_20px_rgba(89,255,133,0.4)]">Go to Dashboard →</button>
      </div>
  );

  // --- MAIN LAYOUT ---
  return (
    <>
    <style jsx global>{`
      .custom-scrollbar::-webkit-scrollbar { width: 4px; }
      .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
      .custom-scrollbar::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.1); border-radius: 10px; }
      .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: rgba(255,255,255,0.3); }
    `}</style>

    <div className="fixed inset-0 w-screen h-screen bg-black flex items-center justify-center overflow-hidden font-sans">
        <div className="fixed top-[-20%] left-[-10%] w-[800px] h-[800px] bg-[#00CC36]/10 blur-[180px] rounded-full pointer-events-none -z-10" />
        <div className="fixed bottom-[-20%] right-[-10%] w-[600px] h-[600px] bg-blue-600/10 blur-[180px] rounded-full pointer-events-none -z-10" />

        <main className="relative w-full max-w-6xl h-[85vh] bg-[#0A0A0A]/90 backdrop-blur-2xl border border-white/10 rounded-[32px] shadow-2xl flex overflow-hidden ring-1 ring-white/5">
            
            {/* SIDEBAR: NAV ONLY (Removed Dummy Logo) */}
            <aside className="w-64 bg-black/40 border-r border-white/5 flex flex-col p-8 hidden md:flex justify-center">
                <nav className="space-y-8 relative">
                    <div className="absolute left-[11px] top-2 bottom-[calc(100%-250px)] w-[1px] bg-white/10 -z-10"></div>

                    {[1, 2, 3, 4].map((s) => (
                        <div key={s} className="flex gap-4 group cursor-pointer" onClick={() => step > s ? setStep(s) : null}>
                            <div className={`relative z-10 w-6 h-6 rounded-full border-2 flex items-center justify-center text-[10px] font-bold transition-all duration-300
                                ${step >= s ? 'border-[#59FF85] bg-[#59FF85] text-black shadow-[0_0_10px_rgba(89,255,133,0.4)]' : 'border-white/20 bg-[#050505] text-gray-500'}`}>
                                {step > s ? '✓' : s}
                            </div>
                            <div>
                                <p className={`text-sm font-bold transition-colors ${step >= s ? 'text-white' : 'text-gray-500'}`}>
                                    {s === 1 ? 'Company' : s === 2 ? 'Social' : s === 3 ? 'Media' : 'Preview'}
                                </p>
                                <p className="text-[10px] text-gray-600">
                                    {s === 1 ? 'Legal & Address' : s === 2 ? 'Connect Accounts' : s === 3 ? 'Photos & Video' : 'Review & Submit'}
                                </p>
                            </div>
                        </div>
                    ))}
                </nav>
            </aside>

            <section className="flex-1 flex flex-col relative bg-gradient-to-b from-white/[0.02] to-transparent">
                {step < 5 && (
                    <header className="h-20 shrink-0 border-b border-white/5 flex items-center justify-between px-8 md:px-12 bg-black/20">
                        <div>
                            <h2 className="text-xl font-bold text-white">
                                {step === 1 ? 'Company Details' : step === 2 ? 'Connect Socials' : step === 3 ? 'Upload Media' : 'Profile Preview'}
                            </h2>
                            <p className="text-xs text-gray-400">Step {step} of 4</p>
                        </div>
                    </header>
                )}

                <div className="flex-1 overflow-y-auto custom-scrollbar p-8 md:p-12 relative">
                    {step === 1 && renderStep1()}
                    {step === 2 && renderStep2()}
                    {step === 3 && renderStep3()}
                    {step === 4 && renderStep4()}
                    {step === 5 && renderSuccess()}
                </div>

                {step < 5 && (
                    <footer className="h-20 shrink-0 border-t border-white/5 bg-black/20 backdrop-blur-md flex items-center justify-between px-8 md:px-12">
                        <button onClick={() => setStep(step - 1)} disabled={step === 1}
                            className={`px-6 py-2.5 rounded-full border border-white/10 hover:bg-white/10 text-white text-sm font-medium transition ${step === 1 ? 'opacity-0 pointer-events-none' : ''}`}>
                            {dict.buttons.back}
                        </button>

                        {step < 4 ? (
                            <button onClick={() => setStep(step + 1)} disabled={!isStepValid()}
                                className={`px-8 py-2.5 rounded-full font-bold text-sm text-black shadow-lg shadow-[#59FF85]/20 hover:scale-105 transition transform ${isStepValid() ? 'bg-[#59FF85]' : 'bg-white/10 text-gray-500 cursor-not-allowed'}`}>
                                {dict.buttons.next}
                            </button>
                        ) : (
                            <button onClick={handleSubmit} disabled={loading}
                                className="px-8 py-2.5 rounded-full font-bold text-sm text-black bg-[#59FF85] shadow-lg shadow-[#59FF85]/20 hover:scale-105 transition transform">
                                {loading ? 'Processing...' : dict.buttons.submit}
                            </button>
                        )}
                    </footer>
                )}
            </section>
        </main>
    </div>
    </>
  );
}