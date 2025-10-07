import { useState, useEffect } from 'react';
import { Star, Shield } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function Hero() {
  const [showFilloutForm, setShowFilloutForm] = useState(false);
  const [scriptLoaded, setScriptLoaded] = useState(false);

  useEffect(() => {
    // Load Fillout script on component mount
    const existingScript = document.querySelector('script[src="https://server.fillout.com/embed/v1/"]');
    if (!existingScript) {
      const script = document.createElement('script');
      script.src = 'https://server.fillout.com/embed/v1/';
      script.async = true;
      script.onload = () => setScriptLoaded(true);
      document.head.appendChild(script);
    } else {
      setScriptLoaded(true);
    }
  }, []);

  const handleConnectPrivately = () => {
    setShowFilloutForm(true);
  };

  const closeFilloutForm = () => {
    setShowFilloutForm(false);
  };

  return (
    <section className="px-6 py-12 text-center relative">
      {/* Profile Photo with Gold Ring */}
      <div className="relative inline-block mb-6">
        {/* Static Gold Ring Border */}
        <div className="absolute inset-0 w-36 h-36 rounded-full bg-gradient-to-r from-[#d4af37] via-[#f7e98e] to-[#d4af37] p-[3px]">
          <div className="w-full h-full rounded-full bg-gradient-to-br from-[#0a0a0a] to-[#1a1a1a]" />
        </div>

        {/* Profile Photo */}
        <div className="relative z-10 w-32 h-32 mx-auto rounded-full overflow-hidden border-2 border-[#d4af37]/30">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1652878530627-cc6f063e3947?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjByZWFsJTIwZXN0YXRlJTIwYWdlbnQlMjBwb3J0cmFpdHxlbnwxfHx8fDE3NTk0NjcxMDR8MA&ixlib=rb-4.1.0&q=80&w=1080"
            alt="Elite Real Estate Agent"
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      {/* Agent Name */}
      <h1 className="text-4xl md:text-5xl font-semibold mb-2 bg-gradient-to-r from-[#d4af37] via-[#f7e98e] to-[#d4af37] bg-clip-text text-transparent">
        Lekan Alabi
      </h1>

      {/* Subtitle */}
      <p className="text-[#d4af37] uppercase tracking-[0.2em] mb-4 text-sm">
        Elite Property Specialist
      </p>

      {/* 5-Star Rating */}
      <div className="flex items-center justify-center gap-1 mb-6">
        <div className="flex gap-1">
          {[...Array(5)].map((_, i) => (
            <Star key={i} className="w-5 h-5 fill-[#d4af37] text-[#d4af37]" />
          ))}
        </div>
        <span className="text-white/80 ml-2 text-sm">(4.9 • 147 Reviews)</span>
      </div>

      {/* Connect Privately CTA */}
      <button 
        onClick={handleConnectPrivately}
        className="bg-gradient-to-r from-[#d4af37] to-[#f7e98e] text-black px-8 py-4 rounded-lg font-semibold mb-8 flex items-center gap-2 mx-auto shadow-2xl shadow-[#d4af37]/25 hover:shadow-[#d4af37]/40 hover:scale-105 transition-all duration-300"
      >
        <Shield className="w-5 h-5" />
        Connect Privately
      </button>

      {/* Fillout Form Modal */}
      {showFilloutForm && (
        <div 
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-0 md:p-4"
          onClick={closeFilloutForm}
        >
          {/* Mobile-first: Full screen on mobile, 95% height modal on desktop */}
          <div 
            className="relative w-full h-full md:w-[95%] md:h-[95vh] md:max-w-4xl md:rounded-2xl bg-white overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={closeFilloutForm}
              className="absolute top-4 right-4 z-30 w-12 h-12 bg-gray-100 hover:bg-gray-200 rounded-full flex items-center justify-center text-gray-600 hover:text-gray-800 transition-all duration-200 shadow-lg border border-gray-300"
            >
              <span className="text-2xl leading-none font-light">×</span>
            </button>
            
            {/* Form Loading State */}
            {!scriptLoaded && (
              <div className="absolute inset-0 flex items-center justify-center bg-white">
                <div className="text-gray-500">Loading form...</div>
              </div>
            )}
            
            {/* Fillout Form as Iframe */}
            {scriptLoaded && (
              <iframe
                src="https://forms.fillout.com/t/uPVuYAGzP7us"
                className="w-full h-full border-0"
                frameBorder="0"
                marginHeight={0}
                marginWidth={0}
                allow="camera; microphone; autoplay; encrypted-media; fullscreen"
                allowFullScreen
                style={{ 
                  width: '100%', 
                  height: '100%',
                  border: 'none',
                  overflow: 'hidden'
                }}
              />
            )}
          </div>
        </div>
      )}

      {/* Stats Grid */}
      <div className="grid grid-cols-3 gap-4 max-w-md mx-auto">
        <div className="bg-black/40 backdrop-blur-sm border border-[#d4af37]/20 rounded-lg p-4 hover:border-[#d4af37]/40 transition-all duration-300">
          <div className="text-2xl font-bold text-[#d4af37] mb-1">$127M</div>
          <div className="text-white/60 text-xs uppercase tracking-wide">Sales Volume</div>
        </div>
        <div className="bg-black/40 backdrop-blur-sm border border-[#d4af37]/20 rounded-lg p-4 hover:border-[#d4af37]/40 transition-all duration-300">
          <div className="text-2xl font-bold text-[#d4af37] mb-1">284</div>
          <div className="text-white/60 text-xs uppercase tracking-wide">Properties Sold</div>
        </div>
        <div className="bg-black/40 backdrop-blur-sm border border-[#d4af37]/20 rounded-lg p-4 hover:border-[#d4af37]/40 transition-all duration-300">
          <div className="text-2xl font-bold text-[#d4af37] mb-1">12</div>
          <div className="text-white/60 text-xs uppercase tracking-wide">Years Experience</div>
        </div>
      </div>
    </section>
  );
}