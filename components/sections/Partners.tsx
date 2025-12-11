"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Icons } from '../ui/Icons';

export function Partners({ dict }: { dict: any }) {

  const partners = [
    // 1. Dein neues Bild (IFP Logo)
    { 
      name: "IFP Innovations Starter", 
      img: "/images/ifb_logo.png" // Pfad zu deinem Bild
    },
    // 2. Platzhalter (kannst du später durch weitere Bilder ersetzen)
     { 
      name: "Remote Sensing Solutions", 
      img: "/images/rss_logo.png" // Pfad zu deinem Bild
    },
    { name: "Satellite Earth", icon: Icons.Satellite },
    { name: "Carbon Trust", icon: Icons.Verified },
    { name: "Climate Partners", icon: Icons.Globe },
    { name: "Earth Monitor", icon: Icons.Monitoring },
    { name: "Eco Verify", icon: Icons.Leaf },
    { name: "Green Finance", icon: Icons.Money },
  ];

  // Liste verdoppeln für den Endlos-Loop
  const duplicatedPartners = [...partners, ...partners];

  return (
    <section className="relative w-full bg-black py-20 overflow-hidden">
      
      {/* Header Text */}
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12 mb-12 text-center">
        <motion.h2 
          className="text-3xl md:text-5xl font-bold text-[#59FF85] mb-6"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {dict?.title}
        </motion.h2>
        
        <motion.p 
          className="text-gray-400 text-lg max-w-3xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {dict?.desc}
        </motion.p>
      </div>

      {/* --- MARQUEE SLIDER --- */}
      <div className="relative w-full">
        
        {/* Vignette (Fade links/rechts) */}
        <div className="absolute top-0 left-0 h-full w-24 md:w-48 bg-gradient-to-r from-black via-black/90 to-transparent z-10 pointer-events-none"></div>
        <div className="absolute top-0 right-0 h-full w-24 md:w-48 bg-gradient-to-l from-black via-black/90 to-transparent z-10 pointer-events-none"></div>

        {/* Track */}
        <div className="flex overflow-hidden">
          <motion.div
            className="flex gap-16 md:gap-24 items-center pr-16 md:pr-24"
            animate={{ x: ["0%", "-50%"] }}
            transition={{
              x: {
                repeat: Infinity,
                repeatType: "loop",
                duration: 30,
                ease: "linear",
              },
            }}
          >
            {duplicatedPartners.map((partner, index) => (
              <div key={index} className="flex flex-col items-center gap-4 group shrink-0">
                
                {/* LOGO CONTAINER */}
                <div className="w-48 h-48 md:w-34 md:h-34 rounded-full bg-white/5 border border-white/10 flex items-center justify-center overflow-hidden transition-all duration-300 group-hover:border-[#59FF85]/50 group-hover:bg-white/10 group-hover:shadow-[0_0_15px_rgba(89,255,133,0.1)]">
                  
                  {/* FALLUNTERSCHEIDUNG: BILD ODER ICON */}
                  {partner.img ? (
                    // WENN BILD VORHANDEN IST:
                    <img 
                      src={partner.img} 
                      alt={partner.name}
                      // Klasse für Grayscale-Effekt (Schwarz-Weiß -> Farbe bei Hover)
                      className="w-full h-full object-contain p-1 opacity-70 group-hover:opacity-100 grayscale group-hover:grayscale-0 transition-all duration-300"
                    />
                  ) : (
                    // WENN KEIN BILD, DANN ICON (FALLBACK):
                    partner.icon && (
                      <partner.icon className="w-8 h-8 md:w-10 md:h-10 text-gray-500 group-hover:text-[#59FF85] transition-colors duration-300" />
                    )
                  )}

                </div>
                
                {/* Name */}
                <span className="text-sm font-medium text-gray-600 group-hover:text-gray-300 transition-colors uppercase tracking-wider">
                  {partner.name}
                </span>

              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}