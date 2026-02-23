import { useEffect, useState } from 'react';
import { cn } from '../utils/cn';
import { MagneticButton } from './MagneticButton';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-50 flex justify-center w-full px-4 md:w-auto pointer-events-none">
      <div className={cn(
        "pointer-events-auto flex items-center justify-between gap-12 px-6 py-3 rounded-[3rem] transition-all duration-500",
        scrolled 
          ? "bg-bg/60 backdrop-blur-xl border border-text/10 text-primary shadow-lg" 
          : "bg-transparent text-white border border-transparent"
      )}>
        <div className="font-heading font-bold text-xl tracking-tight">T4 Canvas</div>
        <div className="hidden md:flex items-center gap-8 font-heading text-sm font-medium">
          <a href="#features" className="hover:-translate-y-[1px] transition-transform">Features</a>
          <a href="#philosophy" className="hover:-translate-y-[1px] transition-transform">Philosophy</a>
          <a href="#protocol" className="hover:-translate-y-[1px] transition-transform">Protocol</a>
          <a href="#pricing" className="hover:-translate-y-[1px] transition-transform">Pricing</a>
        </div>
        <MagneticButton className={cn(
          "px-5 py-2 text-sm !border-none",
          scrolled ? "bg-text text-bg" : "bg-white text-black"
        )}>
          Start Generating
        </MagneticButton>
      </div>
    </nav>
  );
}
