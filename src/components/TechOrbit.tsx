import React from 'react';

interface TechOrbitProps {
  children: React.ReactNode;
}

export const TechOrbit: React.FC<TechOrbitProps> = ({ children }) => {
  return (
    <div className="relative flex items-center justify-center w-full h-full">
      {/* Outer subtle glow */}
      <div className="absolute inset-0 rounded-3xl bg-gradient-to-tr from-white/[0.04] to-transparent blur-xl transform scale-105" />
      
      {/* Outer framing card with inner bevel highlight */}
      <div className="relative z-10 w-full h-full rounded-3xl p-2.5 bg-zinc-900/60 border border-white/10 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.08)] backdrop-blur-md">
        {children}
      </div>
    </div>
  );
};

export default TechOrbit;
