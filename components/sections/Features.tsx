"use client";

import React from 'react';
// 1. "Variants" Typ importieren
import { motion, type Variants } from 'framer-motion';
import { Icons } from '../ui/Icons';
import { Globe } from '../ui/Globe'; 

// --- ANIMATION CONFIGURATION ---

// 2. Den Objekten explizit den Typ "Variants" geben
const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { duration: 0.5, ease: "easeOut" } 
  }
};

const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1
    }
  }
};

const fadeInSlow: Variants = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: { 
    opacity: 1, 
    scale: 1,
    transition: { duration: 1.5, ease: "easeOut" } 
  }
};

export function Features({ dict }: { dict: any }) {
  
  const features = [
    { id: 'marketplace', icon: Icons.Globe, title: dict?.cards?.marketplace?.title || "Global Marketplace", desc: dict?.cards?.marketplace?.desc || "Access a worldwide marketplace of verified CO2 certificates." },
    { id: 'satellite', icon: Icons.Satellite, title: dict?.cards?.satellite?.title || "Satellite Monitoring", desc: dict?.cards?.satellite?.desc || "Real-time satellite verification ensures authenticity." },
    { id: 'compensation', icon: Icons.Verified, title: dict?.cards?.compensation?.title || "Verified Compensation", desc: dict?.cards?.compensation?.desc || "Generate internationally recognized compensation certificates." },
    { id: 'registration', icon: Icons.Leaf, title: dict?.cards?.registration?.title || "Project Registration", desc: dict?.cards?.registration?.desc || "Register your environmental projects with ease." },
    { id: 'income', icon: Icons.Money, title: dict?.cards?.income?.title || "Income Tracking", desc: dict?.cards?.income?.desc || "Monitor your revenue streams in real-time." },
    { id: 'monitoring', icon: Icons.Monitoring, title: dict?.cards?.monitoring?.title || "Project Monitoring", desc: dict?.cards?.monitoring?.desc || "Keep track of your projects with approved monitoring." },
  ];

  return (
    <section className="relative w-full bg-black py-24 px-6 lg:px-12 overflow-hidden">
      
      {/* --- BACKGROUND LAYER --- */}
      <div className="absolute top-[-200px] left-[-200px] w-[800px] h-[800px] bg-[#00CC36] opacity-10 blur-[150px] rounded-full pointer-events-none z-0"></div>

      {/* GLOBUS */}
      <motion.div 
        className="hidden lg:block absolute top-[-10px] right-[50px] xl:right-[-50px] z-0 pointer-events-none opacity-80"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }} 
        variants={fadeInSlow}
      >
         <Globe className="" />
      </motion.div>
      
      {/* Mobile Globe Fallback */}
      <div className="lg:hidden absolute top-0 right-[-50%] opacity-20 z-0 pointer-events-none transform scale-75">
         <Globe />
      </div>

      {/* --- FOREGROUND CONTENT LAYER --- */}
      <div className="relative z-10 max-w-[1440px] mx-auto pt-10">
        
        {/* Header Text */}
        <motion.div 
          className="mb-20 max-w-2xl"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
        >
            <div className="inline-flex items-center gap-4 mb-8 pl-1 pr-6 py-1 rounded-full border border-white/10 bg-white/5 backdrop-blur-md">
                <span className="px-3 py-1 bg-white/10 rounded-full text-xs text-white/70 font-medium">
                   {dict?.pill_badge || "Why Choose NaturePort?"}
                </span>
                <span className="h-px w-8 bg-white/20"></span>
            </div>
            
            <h2 className="text-4xl md:text-6xl font-bold text-white mb-6 tracking-tight">
                <span className="text-[#59FF85]">Powered by</span> Innovation
            </h2>
            
            <p className="text-gray-400 text-lg leading-relaxed max-w-lg">
                {dict?.description || "Our platform combines cutting-edge blockchain technology with satellite monitoring to create the most trustworthy ecosystem services marketplace in the world."}
            </p>
        </motion.div>

        {/* Features Grid */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
        >
            {features.map((feature) => (
                <motion.div 
                    key={feature.id}
                    variants={fadeInUp}
                    whileHover={{ y: -5, transition: { duration: 0.2 } }}
                    className="group p-8 rounded-[24px] bg-black border border-white/10 hover:border-[#59FF85]/50 transition-colors duration-300 hover:shadow-[0_0_30px_rgba(89,255,133,0.05)] z-20"
                >
                    <div className="mb-6 inline-flex p-0 text-white group-hover:text-[#59FF85] transition-colors duration-300">
                        {feature.icon && <feature.icon className="w-8 h-8" />}
                    </div>
                    
                    <h3 className="text-xl font-bold text-[#59FF85] mb-4 group-hover:text-white transition-colors">
                        {feature.title}
                    </h3>
                    
                    <p className="text-sm text-gray-400 leading-relaxed border-t border-white/5 pt-4">
                        {feature.desc}
                    </p>
                </motion.div>
            ))}
        </motion.div>

      </div>
    </section>
  );
}