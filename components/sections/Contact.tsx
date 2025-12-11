"use client";

import React from 'react';
import { motion, type Variants } from 'framer-motion';

// --- ANIMATION CONFIG ---
const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { duration: 0.6, ease: "easeOut" } 
  }
};

const fadeInSlow: Variants = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: { 
    opacity: 1, 
    scale: 1, 
    transition: { duration: 1.2, ease: "easeOut" } 
  }
};

export function Contact({ dict }: { dict: any }) {
  return (
    <section className="relative w-full bg-black py-24 px-6 lg:px-12 overflow-hidden flex flex-col items-center">
      
      {/* Container */}
      <div className="relative z-10 max-w-[1440px] w-full mx-auto flex flex-col items-center text-center">
        
        {/* 1. TEXT SECTION */}
        <motion.div 
            className="max-w-2xl mb-12"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
        >
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 tracking-tight">
                <span className="text-[#59FF85]">{dict?.title_highlight}</span> {dict?.title_rest}
            </h2>
            <p className="text-gray-400 text-lg leading-relaxed">
                {dict?.desc}
            </p>
        </motion.div>

        {/* 2. IMAGE SECTION */}
        <motion.div 
            className="relative w-full max-w-4xl -my-10 z-0"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInSlow}
        >
            {/* Das Bild */}
            <img 
                src="/images/hand_tree.png" 
                alt="Growth and Progress" 
                className="w-full h-auto object-contain pointer-events-none"
            />
            
            {/* Gradient Overlay (Fade to Black at bottom) */}
            {/* Das sorgt dafür, dass der Arm weich in den Hintergrund übergeht */}
            <div className="absolute bottom-0 left-0 w-full h-1/3 bg-gradient-to-t from-black via-black/80 to-transparent"></div>
        </motion.div>

        {/* 3. BUTTONS SECTION */}
        <motion.div 
            className="relative z-10 flex flex-col sm:flex-row items-center gap-4 mt-8"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
        >
            {/* Primary Button */}
            <button className="h-[48px] px-8 rounded-full bg-[#00CC36] text-black font-bold text-base hover:bg-[#59FF85] hover:scale-105 transition-all duration-300 shadow-[0_0_20px_rgba(0,204,54,0.3)]">
                {dict?.btn_contact}
            </button>

            {/* Secondary Button (Outline) */}
            <button className="group h-[48px] px-8 rounded-full border border-white/20 text-white font-medium text-base hover:bg-white/10 hover:border-white/40 transition-all duration-300 flex items-center gap-2">
                {dict?.btn_subscribe}
                <svg 
                    width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
                    className="group-hover:translate-x-1 transition-transform"
                >
                    <path d="M5 12h14" />
                    <path d="m12 5 7 7-7 7" />
                </svg>
            </button>
        </motion.div>

      </div>
    </section>
  );
}