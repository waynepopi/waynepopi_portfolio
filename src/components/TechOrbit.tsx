import React from 'react';

interface TechOrbitProps {
  children: React.ReactNode;
}

export const TechOrbit: React.FC<TechOrbitProps> = ({ children }) => {
  return (
    <div className="relative flex items-center justify-center w-full h-full">
      {/* Outer subtle glow - warm cream with terracotta tint */}
      <div className="absolute inset-0 rounded-3xl bg-gradient-to-tr from-[#f8f5f0]/60 to-terracotta/10 blur-xl transform scale-105" />

      {/* Outer framing card with warm cream background and terracotta border */}
      <div className="relative z-10 w-full h-full rounded-full p-2.5 bg-[#f8f5f0]/90 border border-terracotta/30 shadow-[inset_0_1px_0_0_rgba(194,94,78,0.08)] backdrop-blur-md">
        {children}
      </div>
    </div>
  );
};

export default TechOrbit;