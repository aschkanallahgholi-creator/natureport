import React from 'react';

export function Hero({ dict }: { dict: any }) {
  return (
    <section className="relative h-screen w-full flex flex-col justify-center overflow-hidden">
      
      {/* 1. VIDEO BACKGROUND (Einstellungen aus deinem alten Code) */}
      <div className="absolute inset-0 -z-10 bg-black">
        {/* Opacity wieder auf 60% (heller) */}
        <video autoPlay muted loop playsInline className="min-w-full min-h-full object-cover opacity-60">
           <source src="/videos/forestwalk.mp4" type="video/mp4" />
        </video>
        
        {/* Das alte, hellere Gradient-Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/90"></div>
      </div>

      {/* CONTENT CONTAINER */}
      <div className="container mx-auto px-6 lg:px-12 h-full flex flex-col pt-24"> 
        
        <div className="flex-1 flex flex-col lg:flex-row items-center justify-between">
            {/* Left: Text */}
            <div className="lg:w-1/2 space-y-8 z-10">
                <div className="inline-flex p-1 rounded-full border border-white/20 bg-black/40 backdrop-blur-md">
                    <span className="px-6 py-2 rounded-full text-white/90 font-medium text-sm">{dict.dev}</span>
                    <span className="px-6 py-2 rounded-full bg-white/10 border border-white/10 font-semibold text-sm text-white">{dict.company}</span>
                </div>

                {/* TITEL: Beide Zeilen jetzt 100% Weiß (text-white) */}
                <h1 className="text-5xl lg:text-7xl font-bold leading-[1.1] text-white text-glow">
                    {dict.title_main} <br />
                    <span className="text-white">
                      {dict.title_sub}
                    </span>
                </h1>
                
                <p className="text-gray-300 max-w-lg text-lg leading-relaxed font-light">
                   {dict.desc}
                </p>

                <div className="flex items-center gap-4 pt-4">
                    <button className="h-[56px] px-8 rounded-full bg-[linear-gradient(101.44deg,#00CC36_0.93%,#59FF85_99.17%)] text-[#00330E] font-bold text-lg hover:shadow-[0_0_30px_rgba(0,204,54,0.4)] transition-shadow">
                       {dict.btn_req}
                    </button>
                    <button className="h-[56px] px-8 rounded-full border border-white/30 text-white hover:bg-white/10 transition font-medium">
                       {dict.btn_demo}
                    </button>
                </div>
            </div>

            {/* Right: Floating Visuals */}
            <div className="lg:w-1/2 relative h-[400px] w-full flex justify-center lg:justify-end items-center">
                 {/* Floating User Pill */}
                 <div className="absolute top-0 right-10 lg:right-0 glass-panel p-3 rounded-full flex items-center gap-4 animate-float">
                    <div className="flex -space-x-3">
                        <div className="size-10 rounded-full border-2 border-black bg-gray-500 overflow-hidden"><img src="https://i.pravatar.cc/100?img=33" alt=""/></div>
                        <div className="size-10 rounded-full border-2 border-black bg-gray-500 overflow-hidden"><img src="https://i.pravatar.cc/100?img=47" alt=""/></div>
                        <div className="size-10 rounded-full border-2 border-black bg-gray-500 overflow-hidden"><img src="https://i.pravatar.cc/100?img=12" alt=""/></div>
                    </div>
                    <div className="pr-4">
                        <p className="font-bold text-lg leading-none text-white">578M +</p>
                        <p className="text-[10px] text-gray-300 uppercase tracking-wide">{dict.stats.trans_val}</p>
                    </div>
                </div>

                {/* Stats Card */}
                <div className="absolute bottom-10 right-4 lg:right-10 glass-panel p-8 rounded-[32px] w-[340px] shadow-2xl backdrop-blur-xl animate-float [animation-delay:1s]">
                    <div className="flex justify-between items-end mb-6">
                        <div>
                            <p className="text-sm text-gray-300 font-light">{dict.stats.cov_label}</p>
                            <p className="text-xs text-gray-500 mt-2">{dict.stats.vol}</p>
                            <p className="text-5xl font-bold text-[#59FF85] mt-1">89%</p>
                        </div>
                        <div className="flex items-end gap-3 h-20 pb-1">
                            <div className="w-6 bg-white rounded-t-sm h-[60%] opacity-80"></div>
                            <div className="w-6 bg-white rounded-t-sm h-[40%] opacity-50"></div>
                            <div className="w-10 bg-[#59FF85] rounded-t-md h-full shadow-[0_0_15px_#59FF85]"></div>
                        </div>
                    </div>
                    <p className="text-xs text-gray-400 border-t border-white/10 pt-4">
                       {dict.stats.delivery}
                    </p>
                </div>
            </div>
        </div>

        {/* --- STATS BAR (Unten) --- */}
        <div className="mt-auto grid grid-cols-2 lg:grid-cols-4 gap-8 py-8 border-t border-white/10 bg-black/20 backdrop-blur-sm rounded-t-2xl px-6">
            <div>
                <div className="text-[#59FF85] text-3xl font-bold flex items-center gap-2">
                    <span>👤</span> 98%
                </div>
                <p className="text-xs text-gray-400 mt-1 max-w-[150px]">{dict.stats.cov_proj}</p>
            </div>
            <div>
                <div className="text-[#59FF85] text-3xl font-bold flex items-center gap-2">
                    <span>⭐</span> 4/5
                </div>
                <p className="text-xs text-gray-400 mt-1 max-w-[150px]">{dict.stats.valid_time}</p>
            </div>
            <div>
                <div className="text-[#59FF85] text-3xl font-bold flex items-center gap-2">
                    <span>📊</span> 300+
                </div>
                <p className="text-xs text-gray-400 mt-1 max-w-[150px]">{dict.stats.partners}</p>
            </div>
            <div className="hidden lg:block relative pl-8 border-l border-white/20">
                <div className="absolute top-1/2 -left-[5px] size-2 bg-white rounded-full shadow-[0_0_10px_white]"></div>
                <h4 className="font-bold text-white">{dict.stats.impact_title}</h4>
                <p className="text-xs text-gray-400 mt-1">{dict.stats.impact_desc}</p>
            </div>
        </div>

      </div>
    </section>
  );
}