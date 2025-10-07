import { useState, useEffect } from 'react';

export function IntroAnimation({ onComplete }: { onComplete: () => void }) {
  const [phase, setPhase] = useState<'logo' | 'ring' | 'transition' | 'complete'>('logo');

  useEffect(() => {
    const timers = [
      setTimeout(() => setPhase('ring'), 500),
      setTimeout(() => setPhase('transition'), 1500),
      setTimeout(() => {
        setPhase('complete');
        onComplete();
      }, 2500)
    ];

    return () => timers.forEach(clearTimeout);
  }, [onComplete]);

  if (phase === 'complete') return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black">
      {/* StatusForge Logo */}
      <div className={`relative transition-all duration-500 ${
        phase === 'transition' ? 'opacity-0 scale-90' : 'opacity-100 scale-100'
      }`}>
        <img 
          src="https://res.cloudinary.com/dsalwmbub/image/upload/v1759311109/Chic_Logo_for_SF_lgblnb.png"
          alt="StatusForge"
          className={`w-32 h-32 object-contain transition-all duration-1000 ${
            phase === 'logo' ? 'drop-shadow-[0_0_20px_rgba(212,175,55,0.5)]' : ''
          } ${
            phase === 'logo' ? 'animate-pulse' : ''
          }`}
        />

        {/* Gold Ring Animation */}
        {phase !== 'logo' && (
          <div className="absolute inset-0 flex items-center justify-center">
            <svg 
              className="w-40 h-40" 
              viewBox="0 0 160 160"
            >
              <circle
                cx="80"
                cy="80"
                r="70"
                fill="none"
                stroke="url(#goldGradient)"
                strokeWidth="2"
                className={`transition-all duration-1000 ${
                  phase === 'ring' || phase === 'transition' 
                    ? '[animation:drawCircle_1s_ease-in-out_forwards]' 
                    : ''
                }`}
                style={{
                  strokeDasharray: '440',
                  strokeDashoffset: phase === 'ring' || phase === 'transition' ? '0' : '440'
                }}
              />
              <defs>
                <linearGradient id="goldGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#d4af37" />
                  <stop offset="50%" stopColor="#f7e98e" />
                  <stop offset="100%" stopColor="#d4af37" />
                </linearGradient>
              </defs>
            </svg>
          </div>
        )}
      </div>

      {/* Background Transition */}
      <div className={`absolute inset-0 bg-gradient-to-br from-[#0a0a0a] via-[#151515] to-[#1a1a1a] transition-opacity duration-500 ${
        phase === 'transition' ? 'opacity-100' : 'opacity-0'
      }`} />

      {/* Gold Shimmer Effect */}
      {phase === 'transition' && (
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#d4af37]/20 to-transparent [animation:shimmer_0.8s_ease-in-out] transform skew-x-12" />
      )}

      {/* Custom Keyframes - Added to globals.css */}
    </div>
  );
}