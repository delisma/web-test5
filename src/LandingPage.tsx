import { useParams, Navigate } from 'react-router-dom';
import { presets } from './presets';
import { applyPresetThemes, usePresetFonts } from './utils/theme';
import { useEffect } from 'react';

import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Features } from './components/Features';
import { Philosophy } from './components/Philosophy';
import { Protocol } from './components/Protocol';
import { Pricing } from './components/Pricing';
import { Pagination } from './components/Pagination';
import { Footer } from './components/Footer';

export default function LandingPage() {
  const { id } = useParams();
  
  // Map /1-/12 to A-L
  const presetKeys = Object.keys(presets);
  const index = parseInt(id || '1', 10) - 1;
  const presetKey = presetKeys[index];
  
  useEffect(() => {
    if (presetKey) {
      applyPresetThemes(presetKey);
    }
  }, [presetKey]);

  if (isNaN(index) || index < 0 || index >= presetKeys.length) {
    return <Navigate to="/1" replace />;
  }
  
  const preset = presets[presetKey];
  usePresetFonts(preset);

  return (
    <div className="min-h-screen font-heading bg-bg text-text transition-colors duration-1000 ease-in-out relative flex flex-col antialiased">
      <div className="noise-overlay" />
      <Navbar />
      <main className="flex-1 w-full flex flex-col">
        <Hero preset={preset} presetId={presetKey} />
        <Features />
        <Philosophy />
        <Protocol />
        <Pricing />
        <Pagination currentIndex={index} />
      </main>
      <div className="w-full bg-[#050505] overflow-visible">
        <Footer />
      </div>
    </div>
  );
}

