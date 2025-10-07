import { useState } from 'react';
import { IntroAnimation } from './components/IntroAnimation';
import { Hero } from './components/Hero';
import { RecentSales } from './components/RecentSales';
import { Contact } from './components/Contact';

export default function App() {
  const [showIntro, setShowIntro] = useState(true);

  const handleIntroComplete = () => {
    setShowIntro(false);
  };

  return (
    <>
      {/* Intro Animation */}
      {showIntro && <IntroAnimation onComplete={handleIntroComplete} />}
      
      {/* Main App */}
      <div className={`min-h-screen bg-gradient-to-br from-[#0a0a0a] via-[#151515] to-[#1a1a1a] text-white overflow-x-hidden transition-opacity duration-500 ${
        showIntro ? 'opacity-0' : 'opacity-100'
      }`}>
        {/* Simple Background Pattern */}
        <div className="fixed inset-0 opacity-5 pointer-events-none">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(212,175,55,0.1),transparent_50%)]" />
        </div>
        
        {/* Main Content */}
        <div className="relative z-10">
          <Hero />
          <RecentSales />
          <Contact />
        </div>
      </div>
    </>
  );
}