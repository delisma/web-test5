import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger);

function DiagnosticShuffler() {
  const [cards, setCards] = useState([
    { id: 1, title: 'Nano Banana Pro', desc: 'Default aesthetic base' },
    { id: 2, title: 'Flux 2', desc: 'High-fidelity realism' },
    { id: 3, title: 'Seedream', desc: 'Abstract concept exploration' }
  ]);
  
  useEffect(() => {
    const interval = setInterval(() => {
      setCards(prev => {
        const next = [...prev];
        const last = next.pop()!;
        next.unshift(last);
        return next;
      });
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative h-64 w-full flex items-center justify-center perspective-[1000px]">
      {cards.map((card, i) => (
        <div 
          key={card.id}
          className="absolute w-full max-w-[280px] p-6 rounded-3xl bg-bg border border-text/10 shadow-lg text-text transition-all duration-700 ease-[cubic-bezier(0.34,1.56,0.64,1)]"
          style={{
            transform: `translateY(${i * 20}px) scale(${1 - i * 0.05})`,
            zIndex: cards.length - i,
            opacity: 1 - i * 0.2
          }}
        >
          <div className="flex justify-between items-start mb-4">
            <div className="w-8 h-8 rounded-full bg-accent text-bg flex items-center justify-center font-data text-xs">{card.id}</div>
          </div>
          <h3 className="font-heading font-bold text-lg">{card.title}</h3>
          <p className="font-heading text-sm opacity-70 mt-2">{card.desc}</p>
        </div>
      ))}
    </div>
  );
}

function TelemetryTypewriter() {
  const text = "> Access cutting-edge models for a single flat fee. Generate, iterate, and refine with absolute precision.";
  const [displayed, setDisplayed] = useState("");
  
  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      setDisplayed(text.substring(0, i));
      i++;
      if (i > text.length + 20) i = 0; // reset with a delay at the end
    }, 50);
    return () => clearInterval(interval);
  }, [text]);

  return (
    <div className="h-64 flex flex-col p-6 bg-[#09090b] rounded-3xl border border-white/10 text-emerald-400 font-data text-sm">
      <div className="flex items-center gap-2 mb-6 shrink-0">
        <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
        <span className="text-xs uppercase tracking-wider text-emerald-500/70">Live Feed</span>
      </div>
      <div className="flex-1 break-words overflow-hidden text-sm leading-relaxed">
        {displayed}
        <span className="inline-block w-2 h-4 bg-emerald-400 ml-1 animate-pulse align-middle" />
      </div>
    </div>
  );
}

function SchedulerGrid() {
  const containerRef = useRef<HTMLDivElement>(null);
  const cursorRef = useRef<HTMLDivElement>(null);
  
  useGSAP(() => {
    const tl = gsap.timeline({ repeat: -1, repeatDelay: 1 });
    tl.to(cursorRef.current, { x: 140, y: 50, duration: 1, ease: "power2.inOut" })
      .to(cursorRef.current, { scale: 0.8, duration: 0.1, yoyo: true, repeat: 1 })
      .to('.day-cell-3', { backgroundColor: 'var(--color-accent)', color: 'var(--color-bg)', duration: 0.2 }, "-=0.1")
      .to(cursorRef.current, { x: 220, y: 180, duration: 1, ease: "power2.inOut", delay: 0.5 })
      .to(cursorRef.current, { scale: 0.8, duration: 0.1, yoyo: true, repeat: 1 })
      .to('.save-btn', { scale: 0.95, duration: 0.1, yoyo: true, repeat: 1 }, "-=0.1")
      .to(cursorRef.current, { opacity: 0, duration: 0.3, delay: 0.5 })
      .set('.day-cell-3', { backgroundColor: 'transparent', color: 'inherit' })
      .set(cursorRef.current, { x: -20, y: -20, opacity: 1 });
  }, { scope: containerRef });

  const days = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];

  return (
    <div ref={containerRef} className="relative h-64 p-6 bg-bg rounded-3xl border border-text/10 flex flex-col justify-between shadow-lg overflow-hidden text-text">
      <div>
        <h3 className="font-heading font-bold mb-4">Generation Schedule</h3>
        <div className="grid grid-cols-7 gap-2">
          {days.map((d, i) => (
            <div key={i} className={`day-cell-${i} flex items-center justify-center aspect-square rounded-lg border border-text/10 font-data text-xs`}>
              {d}
            </div>
          ))}
        </div>
      </div>
      <div className="flex justify-end">
        <button className="save-btn px-4 py-2 bg-text text-bg rounded-full font-heading text-xs font-medium">Save Plan</button>
      </div>
      
      <div ref={cursorRef} className="absolute top-0 left-0 w-6 h-6 z-50 pointer-events-none drop-shadow-md" style={{ transform: 'translate(-20px, -20px)' }}>
        <svg viewBox="0 0 24 24" fill="var(--color-text)" stroke="var(--color-bg)" strokeWidth="1.5" className="w-full h-full">
          <path d="M4 4l16 6-7 2-2 7z" />
        </svg>
      </div>
    </div>
  );
}

export function Features() {
  const container = useRef(null);
  
  useGSAP(() => {
    gsap.from('.feature-card', {
      scrollTrigger: {
        trigger: container.current,
        start: 'top 75%',
      },
      y: 60,
      opacity: 0,
      duration: 0.8,
      stagger: 0.15,
      ease: 'power3.out'
    });
  }, { scope: container });

  return (
    <section id="features" ref={container} className="py-32 px-6 md:px-16 bg-bg text-text">
      <div className="max-w-7xl mx-auto">
        <div className="mb-20 max-w-2xl mx-auto md:mx-0">
          <h2 className="font-heading font-bold text-4xl md:text-5xl mb-6 tracking-tight">Interactive Functional Artifacts</h2>
          <p className="font-heading opacity-70 text-lg">Four industry-leading image generation engines embedded into a single, intuitive workspace tailored for power users.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="feature-card flex flex-col gap-6">
            <DiagnosticShuffler />
            <div className="px-2">
              <h3 className="font-heading font-bold text-xl mb-2">Model Ecosystem</h3>
              <p className="font-heading text-sm opacity-70">Seamlessly switch between Nano Banana Pro, Flux 2, gpt-image-1.5, and Seedream instantly without losing context.</p>
            </div>
          </div>
          
          <div className="feature-card flex flex-col gap-6">
            <TelemetryTypewriter />
            <div className="px-2">
              <h3 className="font-heading font-bold text-xl mb-2">Real-time Telemetry</h3>
              <p className="font-heading text-sm opacity-70">Monitor generation progress, token usage, and system status via our low-latency data streams.</p>
            </div>
          </div>
          
          <div className="feature-card flex flex-col gap-6">
            <SchedulerGrid />
            <div className="px-2">
              <h3 className="font-heading font-bold text-xl mb-2">Batch Scheduling</h3>
              <p className="font-heading text-sm opacity-70">Orchestrate complex image generation pipelines and set them to execute asynchronously at specific times.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
