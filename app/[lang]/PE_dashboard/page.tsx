import { TopBar } from '../../../components/PE_dashboard/TopBar';
import { PlusCircle, TrendingUp, DollarSign, Layers, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default async function DashboardPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;

  // MOCK DATA (Später durch Prisma ersetzen)
  const stats = [
    { label: 'Total Revenue', value: '$124,500', trend: '+12.5%', icon: DollarSign },
    { label: 'Active Projects', value: '3', trend: '+1', icon: Layers },
    { label: 'Tokens Sold', value: '45,200', trend: '+8.4%', icon: TrendingUp },
  ];

  const projects = [
    { id: 1, title: 'Bavarian Forest Restoration', type: 'Reforestation', status: 'VERIFIED', color: '#10B981', image: null },
    { id: 2, title: 'Pacific Plastic Cleanup', type: 'Water Protection', status: 'PENDING', color: '#3B82F6', image: null },
  ];

  const sales = [
    { id: 1, project: 'Bavarian Forest', amount: 2500, date: 'Oct 24, 2024' },
    { id: 2, project: 'Pacific Plastic', amount: 500, date: 'Oct 22, 2024' },
    { id: 3, project: 'Bavarian Forest', amount: 1200, date: 'Oct 20, 2024' },
  ];

  return (
    <div className="min-h-screen pb-10">
      <TopBar title="Dashboard" />

      <div className="p-8 max-w-[1600px] mx-auto space-y-8">
        
        {/* 1. Stats Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {stats.map((stat, i) => (
            <div key={i} className="bg-[#111] border border-white/5 p-6 rounded-[20px] relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:scale-110 transition-transform duration-500">
                <stat.icon className="w-16 h-16 text-white" />
              </div>
              <div className="text-sm text-white/40 font-bold uppercase tracking-wider mb-2">{stat.label}</div>
              <div className="text-3xl font-bold text-white mb-2">{stat.value}</div>
              <div className="text-xs font-medium text-[#59FF85] flex items-center gap-1">
                <TrendingUp className="w-3 h-3" /> {stat.trend} <span className="text-white/30 ml-1">vs last month</span>
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* 2. Active Projects (2/3 Width) */}
          <div className="lg:col-span-2 space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-white">Active Projects</h2>
              <Link href={`/${lang}/PE_dashboard/create`} className="text-sm text-[#59FF85] hover:text-white transition-colors">
                + Create New
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* Create New Card */}
              <Link 
                href={`/${lang}/PE_dashboard/create`}
                className="min-h-[220px] rounded-[20px] border-2 border-dashed border-white/10 hover:border-[#59FF85] hover:bg-[#59FF85]/5 flex flex-col items-center justify-center text-white/40 hover:text-[#59FF85] transition-all cursor-pointer group"
              >
                <div className="w-12 h-12 rounded-full bg-white/5 group-hover:bg-[#59FF85]/20 flex items-center justify-center mb-4 transition-colors">
                  <PlusCircle className="w-6 h-6" />
                </div>
                <span className="font-bold text-sm">Create Project</span>
              </Link>

              {/* Existing Projects */}
              {projects.map((p) => (
                <div key={p.id} className="bg-[#111] border border-white/5 rounded-[20px] overflow-hidden hover:border-white/20 transition-all group">
                  <div className="h-32 bg-slate-800 relative flex items-center justify-center">
                    {/* Placeholder Image */}
                    <div className="text-white/10 text-4xl font-bold">IMG</div>
                    
                    {/* Badge */}
                    <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-black/50 backdrop-blur-md border border-white/10 text-[10px] font-bold text-white uppercase tracking-wider">
                      {p.type}
                    </div>
                    
                    {/* Status */}
                    <div className={`absolute top-3 right-3 px-2 py-1 rounded-[6px] text-[10px] font-bold border ${p.status === 'VERIFIED' ? 'bg-green-500/10 text-green-400 border-green-500/20' : 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20'}`}>
                      {p.status}
                    </div>
                  </div>
                  <div className="p-5">
                    <h3 className="text-white font-bold text-lg mb-1">{p.title}</h3>
                    <p className="text-white/40 text-xs mb-4">ID: #{p.id} • Global Asset</p>
                    
                    <div className="pt-4 border-t border-white/5 flex justify-between items-center">
                      <div className="text-xs text-white/60">Revenue generated</div>
                      <div className="text-sm font-bold text-white">$12,000</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 3. Sales History (1/3 Width) */}
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-white">Recent Sales</h2>
              <button className="text-white/40 hover:text-white text-xs">View All</button>
            </div>

            <div className="bg-[#111] border border-white/5 rounded-[20px] overflow-hidden">
              <div className="divide-y divide-white/5">
                {sales.map((sale) => (
                  <div key={sale.id} className="p-4 flex items-center justify-between hover:bg-white/5 transition-colors">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-green-500/10 flex items-center justify-center text-green-500">
                        <DollarSign className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-sm font-bold text-white">{sale.project}</div>
                        <div className="text-xs text-white/40">{sale.date}</div>
                      </div>
                    </div>
                    <div className="text-[#59FF85] font-bold text-sm">
                      +${sale.amount}
                    </div>
                  </div>
                ))}
              </div>
              <div className="p-3 bg-white/5 text-center">
                <button className="text-xs font-bold text-white/60 hover:text-white flex items-center justify-center gap-1 w-full">
                  Full History <ArrowRight className="w-3 h-3" />
                </button>
              </div>
            </div>

             {/* Quick Tip / Info */}
             <div className="bg-blue-500/10 border border-blue-500/20 p-5 rounded-[20px]">
                <h4 className="text-blue-400 font-bold text-sm mb-2">Did you know?</h4>
                <p className="text-blue-200/60 text-xs leading-relaxed">
                  Completing your verification documents increases project visibility by 40%.
                </p>
             </div>
          </div>

        </div>
      </div>
    </div>
  );
}