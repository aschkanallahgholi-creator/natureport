import React from 'react';

export function Globe({ className }: { className?: string }) {
  return (
    <div className={`relative w-[576px] h-[576px] shrink-0 ${className}`}>
      
      {/* --- 1. Background Gradients (Aus deinem CSS übernommen) --- */}
      
      {/* Background Ellipse 1 - Großer weißer Schein */}
      <div 
        className="absolute inset-[-5.9%] rounded-full opacity-20 pointer-events-none"
        style={{
            background: 'radial-gradient(128.57% 128.57% at 50% 50%, #F8F8F8 0%, rgba(248, 248, 248, 0) 36.21%)'
        }}
      ></div>

      {/* Background Ellipse 2 - Innerer Schein */}
      <div 
        className="absolute inset-0 rounded-full opacity-40 pointer-events-none"
        style={{
            background: 'radial-gradient(148.45% 148.45% at 50% 53.57%, rgba(248, 248, 248, 0.14) 0%, rgba(248, 248, 248, 0) 100%)'
        }}
      ></div>

      {/* --- 2. Das SVG (Die eigentlichen Punkte) --- */}
      {/* Wir nutzen das SVG file, da 1000 einzelne Divs die Performance killen würden */}
      <img 
        src="/images/globe-dots.svg" 
        alt="World Globe" 
        className="absolute inset-0 w-full h-full object-contain opacity-60 mix-blend-screen"
      />

      {/* --- 3. Interactive Highlights (Simulierte "aktive" Dots aus dem CSS) --- */}
      {/* Ich habe ein paar Schlüssel-Dots aus deinem CSS Code positioniert */}
      
      {/* Dot 1 (Leuchtend) */}
      <div className="absolute top-[18%] left-[60%] w-1.5 h-1.5 rounded-full bg-white shadow-[0_0_10px_rgba(255,255,255,0.8)] animate-pulse"></div>
      
      {/* Dot 2 (Grün leuchtend - angepasst an Brand) */}
      <div className="absolute top-[45%] left-[55%] w-2 h-2 rounded-full bg-[#59FF85] shadow-[0_0_15px_#59FF85] animate-ping"></div>
      <div className="absolute top-[45%] left-[55%] w-2 h-2 rounded-full bg-[#59FF85]"></div>

      {/* Dot 3 */}
      <div className="absolute top-[52%] left-[30%] w-1 h-1 rounded-full bg-white/50"></div>
      
      {/* Dot 4 (Unten rechts) */}
      <div className="absolute top-[60%] left-[70%] w-1.5 h-1.5 rounded-full bg-white/40"></div>

      {/* --- 4. Rotation Animation Container (Optional für Bewegung) --- */}
      <div className="absolute inset-0 animate-[spin_60s_linear_infinite] pointer-events-none opacity-30">
          {/* Hier könnten weitere subtile SVG Layer rotieren */}
      </div>

    </div>
  );
}