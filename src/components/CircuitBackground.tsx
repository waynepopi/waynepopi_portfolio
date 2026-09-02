import React from 'react';

export const CircuitBackground: React.FC = React.memo(() => {
  return (
    <div
      className="fixed inset-0 overflow-hidden pointer-events-none z-0"
      aria-hidden="true"
    >
      {/* Top subtle radial glow */}
      <div 
        className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/3 w-[800px] h-[500px] opacity-[0.12] rounded-full blur-[140px]"
        style={{
          background: 'radial-gradient(ellipse at center, rgba(56, 189, 248, 0.4) 0%, rgba(99, 102, 241, 0.2) 50%, transparent 80%)',
        }}
      />

      {/* Bottom subtle ambient glow */}
      <div 
        className="absolute bottom-0 right-1/4 w-[600px] h-[400px] opacity-[0.06] rounded-full blur-[160px]"
        style={{
          background: 'radial-gradient(circle, rgba(148, 163, 184, 0.3) 0%, transparent 70%)',
        }}
      />
    </div>
  );
});

CircuitBackground.displayName = 'CircuitBackground';

export default CircuitBackground;
