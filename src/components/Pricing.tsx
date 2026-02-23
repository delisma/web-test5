import { MagneticButton } from './MagneticButton';


export function Pricing() {
  return (
    <section id="pricing" className="py-32 px-6 md:px-16 bg-bg text-text">
      <div className="max-w-7xl mx-auto">
        <div className="mb-20 text-center max-w-2xl mx-auto">
          <h2 className="font-heading font-bold text-4xl md:text-5xl mb-6 tracking-tight">One flat fee. Infinite generation.</h2>
          <p className="font-heading opacity-70 text-lg">We eliminated credits so you can focus on building your aesthetic.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center max-w-5xl mx-auto">
          {/* Basic */}
          <div className="p-8 rounded-[2rem] border border-text/10 bg-bg">
            <h3 className="font-heading font-bold text-2xl mb-2">Essential</h3>
            <div className="font-drama italic text-4xl mb-6">Free</div>
            <p className="font-heading text-sm opacity-70 mb-8 border-b border-text/10 pb-8">For casual explorers testing concepts.</p>
            <ul className="space-y-4 font-heading text-sm font-medium mb-12">
              <li className="flex items-center gap-3"><div className="w-1.5 h-1.5 rounded-full bg-text/30"/>Standard queue priority</li>
              <li className="flex items-center gap-3"><div className="w-1.5 h-1.5 rounded-full bg-text/30"/>Basic models only</li>
              <li className="flex items-center gap-3"><div className="w-1.5 h-1.5 rounded-full bg-text/30"/>Watermarked outputs</li>
            </ul>
            <MagneticButton className="w-full bg-transparent border border-text text-text hover:bg-text hover:text-bg">
              Start Free
            </MagneticButton>
          </div>
          
          {/* Pro */}
          <div className="p-10 rounded-[2.5rem] bg-primary text-bg shadow-2xl scale-100 md:scale-105 relative z-10 border border-transparent">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 translate-y-[-50%] bg-accent text-white px-4 py-1 rounded-full text-xs font-bold font-data uppercase tracking-wider">Most Popular</div>
            <h3 className="font-heading font-bold text-2xl mb-2">Performance</h3>
            <div className="font-drama italic text-5xl mb-1 text-accent">$49<span className="text-xl text-bg/60 font-heading not-italic">/mo</span></div>
            <p className="font-heading text-sm opacity-90 mb-8 border-b border-bg/10 pb-8">Single flat fee. All elite models.</p>
            <ul className="space-y-4 font-heading text-sm font-medium mb-12">
              <li className="flex items-center gap-3"><div className="w-2 h-2 rounded-full bg-accent"/>Nano Banana Pro & Flux 2</li>
              <li className="flex items-center gap-3"><div className="w-2 h-2 rounded-full bg-accent"/>gpt-image-1.5 & Seedream</li>
              <li className="flex items-center gap-3"><div className="w-2 h-2 rounded-full bg-accent"/>Unlimited generations</li>
              <li className="flex items-center gap-3"><div className="w-2 h-2 rounded-full bg-accent"/>Commercial license</li>
            </ul>
            <MagneticButton className="w-full bg-accent text-white border-none py-4">
              Subscribe Now
            </MagneticButton>
          </div>
          
          {/* Enterprise */}
          <div className="p-8 rounded-[2rem] border border-text/10 bg-bg">
            <h3 className="font-heading font-bold text-2xl mb-2">Enterprise</h3>
            <div className="font-drama italic text-4xl mb-6">Custom</div>
            <p className="font-heading text-sm opacity-70 mb-8 border-b border-text/10 pb-8">Dedicated infrastructure & API.</p>
            <ul className="space-y-4 font-heading text-sm font-medium mb-12">
              <li className="flex items-center gap-3"><div className="w-1.5 h-1.5 rounded-full bg-text/30"/>Private clusters</li>
              <li className="flex items-center gap-3"><div className="w-1.5 h-1.5 rounded-full bg-text/30"/>Custom LoRA training</li>
              <li className="flex items-center gap-3"><div className="w-1.5 h-1.5 rounded-full bg-text/30"/>SLA & Priority Support</li>
            </ul>
            <MagneticButton className="w-full bg-transparent border border-text text-text hover:bg-text hover:text-bg">
              Contact Sales
            </MagneticButton>
          </div>
        </div>
      </div>
    </section>
  );
}
