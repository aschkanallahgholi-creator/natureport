'use client';

import { TopBar } from '../../../../components/PE_dashboard/TopBar';
import { Save, User, Building, Mail, Globe } from 'lucide-react';

export default function SettingsPage() {
  return (
    <div className="min-h-screen bg-[#0A0A0A] pb-20">
      <TopBar title="Settings" />

      <div className="p-8 max-w-[800px] mx-auto space-y-8">
        
        {/* Profile Card */}
        <div className="bg-[#111] border border-white/10 rounded-[20px] p-8">
          <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
            <Building className="w-5 h-5 text-[#59FF85]" /> Organization Profile
          </h2>
          
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs font-bold text-white/40 uppercase mb-2">Organization Name</label>
                <div className="relative">
                  <Building className="absolute left-4 top-3.5 w-4 h-4 text-white/40" />
                  <input type="text" defaultValue="GreenEarth Developers GmbH" className="w-full bg-black border border-white/10 rounded-xl py-3 pl-10 pr-4 text-white focus:border-[#59FF85] outline-none" />
                </div>
              </div>
              <div>
                 <label className="block text-xs font-bold text-white/40 uppercase mb-2">Website</label>
                 <div className="relative">
                  <Globe className="absolute left-4 top-3.5 w-4 h-4 text-white/40" />
                  <input type="text" defaultValue="https://greenearth.io" className="w-full bg-black border border-white/10 rounded-xl py-3 pl-10 pr-4 text-white focus:border-[#59FF85] outline-none" />
                </div>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-white/40 uppercase mb-2">Public Description</label>
              <textarea defaultValue="We focus on reforestation in Bavaria..." className="w-full bg-black border border-white/10 rounded-xl p-4 text-white focus:border-[#59FF85] outline-none h-32 resize-none" />
            </div>
          </div>
        </div>

        {/* Contact Info */}
        <div className="bg-[#111] border border-white/10 rounded-[20px] p-8">
          <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
            <User className="w-5 h-5 text-[#59FF85]" /> Primary Contact
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
             <div>
                <label className="block text-xs font-bold text-white/40 uppercase mb-2">Contact Name</label>
                <input type="text" defaultValue="Max Mustermann" className="w-full bg-black border border-white/10 rounded-xl py-3 px-4 text-white focus:border-[#59FF85] outline-none" />
              </div>
              <div>
                 <label className="block text-xs font-bold text-white/40 uppercase mb-2">Email Address</label>
                 <div className="relative">
                  <Mail className="absolute left-4 top-3.5 w-4 h-4 text-white/40" />
                  <input type="email" defaultValue="max@greenearth.io" className="w-full bg-black border border-white/10 rounded-xl py-3 pl-10 pr-4 text-white focus:border-[#59FF85] outline-none" />
                </div>
              </div>
          </div>
        </div>

        {/* Save Button */}
        <div className="flex justify-end">
          <button className="bg-[#59FF85] hover:bg-[#46db70] text-black font-bold py-3 px-8 rounded-full flex items-center gap-2 transition-transform hover:scale-105">
            <Save className="w-4 h-4" /> Save Changes
          </button>
        </div>

      </div>
    </div>
  );
}