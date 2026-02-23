import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import type { Preset } from '../presets';
import { getHeroCopy, getUnsplashImage } from '../utils/content';
import { MagneticButton } from './MagneticButton';

export function Hero({ preset, presetId }: { preset: Preset, presetId: string }) {
  const container = useRef<HTMLDivElement>(null);
  const copy = getHeroCopy(preset);
  const bgImage = getUnsplashImage(presetId);

  useGSAP(() => {
    gsap.from('.hero-anim', {
      y: 40,
      opacity: 0,
      duration: 1.2,
      stagger: 0.08,
      ease: 'power3.out',
      delay: 0.2
    });
  }, { scope: container });

  return (
    <section ref={container} className="relative w-full h-[100dvh] flex items-end pb-24 px-8 md:px-16 overflow-hidden">
      {/* Background Image with Gradient Overlay */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${bgImage})` }}
      />
      <div className="absolute inset-0 z-[1] bg-gradient-to-t from-[#050505] via-[#050505]/60 to-transparent" />
      
      {/* Content */}
      <div className="relative z-10 max-w-5xl w-full text-white">
        <h1 className="flex flex-col gap-2">
          <span className="hero-anim font-heading-hero font-bold tracking-tight text-3xl md:text-5xl lg:text-6xl text-white/90">
            {copy.top}
          </span>
          <span className="hero-anim font-drama italic text-5xl md:text-8xl lg:text-[9rem] leading-[0.9] text-primary drop-shadow-lg">
            {copy.bottom}
          </span>
        </h1>
        
        <div className="hero-anim mt-12 max-w-xl">
          <p className="font-heading text-lg md:text-xl text-white/80 opacity-90 leading-relaxed mb-8">
            Access Nano Banana Pro, Flux 2, gpt-image-1.5, and Seedream under one unified, pixel-perfect interface.
          </p>
          <MagneticButton className="bg-accent text-white px-8 py-4 text-lg font-heading font-medium">
            Join the waitlist
          </MagneticButton>
        </div>
      </div>
    </section>
  );
}
