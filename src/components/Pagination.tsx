import { Link } from 'react-router-dom';
import { presets } from '../presets';
import { ArrowLeft, ArrowRight, Grid } from 'lucide-react';

export function Pagination({ currentIndex }: { currentIndex: number }) {
  const presetKeys = Object.keys(presets);
  
  const prevIndex = currentIndex > 0 ? currentIndex - 1 : presetKeys.length - 1;
  const nextIndex = currentIndex < presetKeys.length - 1 ? currentIndex + 1 : 0;
  
  const prevPreset = presets[presetKeys[prevIndex]];
  const nextPreset = presets[presetKeys[nextIndex]];
  
  return (
    <div className="w-full bg-bg border-t border-text/10 py-8 px-6 md:px-16 mt-auto">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        
        {/* Previous */}
        <Link 
          to={`/${prevIndex + 1}`}
          className="group flex flex-col items-center md:items-start text-text/60 hover:text-text transition-colors w-full md:w-1/3"
        >
          <div className="flex items-center gap-2 mb-2 font-data text-xs uppercase tracking-widest text-current">
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            Previous Design
          </div>
          <div className="font-heading font-bold text-lg text-current">{prevPreset.name}</div>
        </Link>
        
        {/* Index */}
        <Link 
          to="/"
          className="flex flex-col items-center justify-center p-4 rounded-full border border-text/10 hover:border-text/30 hover:bg-text/5 text-text transition-all w-16 h-16 shrink-0"
          title="Back to Directory"
        >
          <Grid className="w-5 h-5" />
        </Link>

        {/* Next */}
        <Link 
          to={`/${nextIndex + 1}`}
          className="group flex flex-col items-center md:items-end text-text/60 hover:text-text transition-colors w-full md:w-1/3"
        >
          <div className="flex items-center gap-2 mb-2 font-data text-xs uppercase tracking-widest text-current">
            Next Design
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </div>
          <div className="font-heading font-bold text-lg text-current">{nextPreset.name}</div>
        </Link>

      </div>
    </div>
  );
}
