'use client';

import { TopBar } from '../../../../components/dashboard/TopBar';
import { Info, ArrowUpRight, Clock, CheckCircle2 } from 'lucide-react';

export default function PayoutsPage() {
  return (
    <div className="min-h-screen bg-[#0A0A0A] pb-20">
      <TopBar title="Payouts & Finance" />

      <div className="p-8 max-w-[1200px] mx-auto space-y-8">
        
        {/* Info Banner (4 Week Hold) */}
        <div className="bg-blue-500/10 border border-blue-500/20 rounded-xl p-6 flex gap-4 items-start">
          <Info className="w-6 h-6 text-blue-400 shrink-0 mt-1" />
          <div>
            <h3 className="text-blue-400 font-bold mb-1">Payout Schedule (Rolling 28-Day Window)</h3>
            <p className="text-blue-200/60 text-sm leading-relaxed">
              To ensure compliance and security, funds generated from token sales are held for a verification period of 4 weeks (28 days) before becoming available for withdrawal. This is a standard procedure similar to Stripe or other payment processors.
            </p>
          </div>
        </div>

        {/* Balance Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          {/* Available */}
          <div className="bg-[#111] border border-white/5 rounded-[20px] p-8 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-8 opacity-5">
              <CheckCircle2 className="w-32 h-32 text-white" />
            </div>
            <div className="text-sm text-white/40 font-bold uppercase tracking-wider mb-2">Available for Payout</div>
            <div className="text-4xl font-bold text-white mb-6">$12,450.00</div>
            <button className="bg-white text-black font-bold py-3 px-6 rounded-full hover:bg-white/90 transition-colors flex items-center gap-2">
              Request Payout <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>

          {/* Pending */}
          <div className="bg-[#111] border border-white/5 rounded-[20px] p-8 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-8 opacity-5">
              <Clock className="w-32 h-32 text-white" />
            </div>
            <div className="text-sm text-white/40 font-bold uppercase tracking-wider mb-2">Pending (On Hold)</div>
            <div className="text-4xl font-bold text-white/60 mb-2">$4,200.00</div>
            <div className="text-sm text-[#59FF85] flex items-center gap-2">
              <Clock className="w-4 h-4" /> 
              <span>$1,200 clearing in next 7 days</span>
            </div>
          </div>
        </div>

        {/* Transaction History */}
        <div>
          <h3 className="text-lg font-bold text-white mb-4">Transaction History</h3>
          <div className="bg-[#111] border border-white/5 rounded-xl overflow-hidden">
            <table className="w-full text-left text-sm">
              <thead className="bg-white/5 text-white/40 uppercase font-bold text-xs">
                <tr>
                  <th className="px-6 py-4">Date</th>
                  <th className="px-6 py-4">Description</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4 text-right">Amount</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {[
                  { date: 'Oct 24, 2024', desc: 'Bank Transfer to ****4421', status: 'PAID', amount: '-$8,500.00', color: 'text-white' },
                  { date: 'Oct 01, 2024', desc: 'Token Sale Bundle #9921', status: 'PENDING', amount: '+$2,100.00', color: 'text-[#59FF85]' },
                  { date: 'Sep 28, 2024', desc: 'Token Sale Bundle #9920', status: 'CLEARED', amount: '+$500.00', color: 'text-[#59FF85]' },
                ].map((t, i) => (
                  <tr key={i} className="hover:bg-white/5 transition-colors">
                    <td className="px-6 py-4 text-white/60">{t.date}</td>
                    <td className="px-6 py-4 font-bold text-white">{t.desc}</td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-1 rounded text-[10px] font-bold border ${
                        t.status === 'PAID' ? 'bg-white/10 text-white border-white/20' :
                        t.status === 'PENDING' ? 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20' :
                        'bg-green-500/10 text-green-400 border-green-500/20'
                      }`}>
                        {t.status}
                      </span>
                    </td>
                    <td className={`px-6 py-4 text-right font-bold ${t.color}`}>{t.amount}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </div>
  );
}