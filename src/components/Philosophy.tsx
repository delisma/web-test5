import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

export function Philosophy() {
  const container = useRef<HTMLElement>(null);
  
  useGSAP(() => {
    // Parallax background
    gsap.to('.phil-bg', {
      yPercent: 30,
      ease: 'none',
      scrollTrigger: {
        trigger: container.current,
        start: 'top bottom',
        end: 'bottom top',
        scrub: true
      }
    });

    // Split text reveal manually since SplitText is a premium plugin
    gsap.from('.phil-word', {
      scrollTrigger: {
        trigger: container.current,
        start: 'top 60%',
      },
      y: 50,
      opacity: 0,
      duration: 1,
      stagger: 0.05,
      ease: 'power3.out'
    });
  }, { scope: container });

  const statement1 = "Most image generation platforms focus on: arbitrary credit systems and restricted workflows.";
  const statement2 = "We focus on: limitless creation.";

  return (
    <section id="philosophy" ref={container} className="relative w-full py-48 overflow-hidden bg-[#050505] text-white">
      {/* Background Parallax Image */}
      <div 
        className="phil-bg absolute top-[-20%] left-0 w-full h-[140%] opacity-20 bg-cover bg-center mix-blend-overlay"
        style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1620121692029-d088224ddc74?auto=format&fit=crop&w=2000&q=80)' }}
      />
      <div className="absolute inset-0 bg-[#050505]/70 z-[1]" />

      <div className="relative z-10 max-w-5xl mx-auto px-6 md:px-16 flex flex-col gap-16">
        <p className="font-heading text-xl md:text-2xl text-white/50 max-w-2xl leading-relaxed flex flex-wrap gap-[0.25em]">
          {statement1.split(' ').map((word, i) => (
            <span key={i} className="phil-word inline-block">{word}</span>
          ))}
        </p>
        
        <h2 className="font-drama italic text-5xl md:text-7xl lg:text-9xl leading-[0.9] flex flex-wrap gap-[0.1em]">
          {statement2.split(' ').map((word, i) => {
            const isHighlight = word.toLowerCase().includes('limitless');
            return (
              <span 
                key={i} 
                className={`phil-word inline-block ${isHighlight ? 'text-accent drop-shadow-lg' : ''}`}
                style={{ marginRight: '0.2em' }}
              >
                {word}
              </span>
            );
          })}
        </h2>
      </div>
    </section>
  );
}
