import { Link } from 'react-router-dom';
import { presets } from '../presets';

export function Navigation() {
  const presetEntries = Object.entries(presets);
  
  return (
    <div className="min-h-screen bg-[#050505] text-white font-heading px-6 py-24 flex flex-col items-center">
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1620121692029-d088224ddc74?auto=format&fit=crop&w=2000&q=80')] bg-cover bg-center opacity-10 mix-blend-overlay pointer-events-none" />
      
      <div className="relative z-10 w-full max-w-6xl">
        <div className="text-center mb-24">
          <div className="inline-flex items-center gap-3 bg-white/5 px-4 py-2 rounded-full border border-white/10 mb-8">
            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="font-data text-xs text-emerald-400 tracking-wider">SYSTEM OPERATIONAL</span>
          </div>
          <h1 className="font-drama italic text-5xl md:text-7xl mb-6 tracking-tight">T4 Canvas Director</h1>
          <p className="text-white/60 max-w-2xl mx-auto text-lg leading-relaxed">
            Select an aesthetic archetype below. All 12 cinematic permutations are fully implemented and connected.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {presetEntries.map(([key, preset], index) => {
            const num = index + 1;
            return (
              <Link 
                key={key} 
                to={`/${num}`}
                className="group relative h-48 rounded-[2rem] overflow-hidden border border-white/10 hover:border-white/30 transition-all duration-500"
              >
                {/* Background Color & Hover Tint */}
                <div 
                  className="absolute inset-0 transition-opacity duration-500 opacity-60 group-hover:opacity-100" 
                  style={{ backgroundColor: preset.palette.bg }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                
                {/* Content */}
                <div className="relative z-10 h-full p-8 flex flex-col justify-end">
                  <div className="font-data text-xs text-white/50 mb-3 tracking-widest uppercase">
                    Config_{num < 10 ? `0${num}` : num} // {key}
                  </div>
                  <h2 className="font-heading font-bold text-2xl text-white mb-1 group-hover:translate-x-2 transition-transform duration-500">
                    {preset.name}
                  </h2>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
