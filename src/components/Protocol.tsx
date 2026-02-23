import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { cn } from '../utils/cn';

const Anim1 = () => (
  <svg viewBox="0 0 100 100" className="w-full h-full opacity-20 animate-[spin_20s_linear_infinite]">
    <circle cx="50" cy="50" r="40" fill="none" stroke="var(--color-accent)" strokeWidth="1" strokeDasharray="4 8" />
    <circle cx="50" cy="50" r="25" fill="none" stroke="var(--color-text)" strokeWidth="1" strokeDasharray="10 5" className="animate-[spin_15s_linear_infinite_reverse]" style={{ transformOrigin: 'center' }} />
    <polygon points="50,15 80,80 20,80" fill="none" stroke="var(--color-primary)" strokeWidth="1" className="animate-[spin_25s_linear_infinite]" style={{ transformOrigin: 'center' }} />
  </svg>
);

const Anim2 = () => (
  <div className="relative w-full h-full opacity-20 overflow-hidden bg-[linear-gradient(90deg,var(--color-text)_1px,transparent_1px),linear-gradient(0deg,var(--color-text)_1px,transparent_1px)] bg-[length:20px_20px] opacity-10">
    <div className="absolute top-0 left-0 w-full h-[2px] bg-accent shadow-[0_0_15px_var(--color-accent)] animate-[scan_3s_ease-in-out_infinite_alternate]" />
  </div>
);

const Anim3 = () => (
  <svg viewBox="0 0 100 100" className="w-full h-full opacity-30">
    <path 
      d="M0,50 L20,50 L30,20 L40,80 L50,50 L100,50" 
      fill="none" 
      stroke="var(--color-accent)" 
      strokeWidth="2" 
      className="animate-[pulseWave_2s_linear_infinite]"
      style={{ strokeDasharray: 200, strokeDashoffset: 0 }}
    />
  </svg>
);

export function Protocol() {
  const container = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const cards = gsap.utils.toArray<HTMLElement>('.protocol-card');
    
    // We pin the container and animate cards sequentially based on scroll position
    gsap.to(cards, {
      yPercent: -100,
      ease: "none",
      stagger: 0.5,
      scrollTrigger: {
        trigger: container.current,
        start: "top top",
        end: `+=${cards.length * 100}%`,
        pin: true,
        scrub: true,
      }
    });

    // Animate the cards underneath scaling down and blurring
    cards.forEach((card, i) => {
      if (i === cards.length - 1) return;
      
      gsap.to(card, {
        scale: 0.9,
        opacity: 0.5,
        filter: 'blur(20px)',
        scrollTrigger: {
          trigger: container.current,
          start: `top -${i * 100}%`,
          end: `top -${(i + 1) * 100}%`,
          scrub: true,
        }
      });
    });
  }, { scope: container });

  const steps = [
    { num: "01", title: "Select Engine", desc: "Choose your foundational AI model architecture seamlessly without leaving the canvas.", Anim: Anim1 },
    { num: "02", title: "Parametric Control", desc: "Dial in exact seed values, guidance scales, and negative prompts with pixel-perfect precision.", Anim: Anim2 },
    { num: "03", title: "Infinite Iteration", desc: "Generate, branch, and evolve variations instantly using our high-throughput backend.", Anim: Anim3 },
  ];

  return (
    <div id="protocol" ref={container} className="relative w-full h-screen bg-bg overflow-hidden flex items-center justify-center">
      {steps.map((step, i) => (
        <div 
          key={i} 
          className={cn(
            "protocol-card absolute top-0 left-0 w-full h-full p-6 md:p-12 flex items-center justify-center will-change-transform",
            i > 0 && "translate-y-full"
          )}
          style={{ zIndex: i }}
        >
          <div className="relative w-full max-w-5xl h-[80vh] bg-bg border border-text/10 rounded-[3rem] shadow-2xl overflow-hidden flex flex-col md:flex-row shadow-[0_20px_60px_-15px_rgba(0,0,0,0.1)]">
            <div className="absolute inset-0 z-0 flex items-center justify-center pointer-events-none p-12 mix-blend-luminosity">
              <step.Anim />
            </div>
            
            <div className="relative z-10 w-full h-full flex flex-col justify-end p-12 md:p-24 bg-gradient-to-t from-bg via-bg/80 to-transparent">
              <div className="font-data text-accent text-xl mb-6">{step.num} //</div>
              <h2 className="font-heading font-bold text-4xl md:text-6xl text-text mb-6">{step.title}</h2>
              <p className="font-heading text-text/70 text-xl max-w-lg leading-relaxed">{step.desc}</p>
            </div>
          </div>
        </div>
      ))}
      
      <style>{`
        @keyframes scan {
          0% { transform: translateY(0); }
          100% { transform: translateY(80vh); }
        }
        @keyframes pulseWave {
          0% { stroke-dashoffset: 200; }
          100% { stroke-dashoffset: 0; }
        }
      `}</style>
    </div>
  );
}
