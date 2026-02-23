import { useLayoutEffect } from 'react';
import { presets, type Preset } from '../presets';

export const applyPresetThemes = (presetId: string, element?: HTMLElement) => {
  const preset = presets[presetId as keyof typeof presets] || presets['A'];
  const target = element || document.documentElement;
  
  target.style.setProperty('--color-primary', preset.palette.primary);
  target.style.setProperty('--color-accent', preset.palette.accent);
  target.style.setProperty('--color-bg', preset.palette.bg);
  target.style.setProperty('--color-text', preset.palette.text);
  
  target.style.setProperty('--font-heading', preset.typography.heading);
  target.style.setProperty('--font-heading-hero', preset.typography.headingHero);
  target.style.setProperty('--font-drama', preset.typography.drama);
  target.style.setProperty('--font-data', preset.typography.data);
};

// Font loader logic
export const usePresetFonts = (preset: Preset) => {
  useLayoutEffect(() => {
    const fonts = [
      preset.typography.heading,
      preset.typography.headingHero,
      preset.typography.drama,
      preset.typography.data
    ].map(f => f.replace(/['"]/g, ''));

    const link = document.createElement('link');
    link.rel = 'stylesheet';
    const uniqueFonts = Array.from(new Set(fonts)).map(f => f.replace(/ /g, '+'));
    link.href = `https://fonts.googleapis.com/css2?family=${uniqueFonts.map(f => `${f}:ital,wght@0,300..800;1,300..800`).join('&family=')}&display=swap`;
    
    document.head.appendChild(link);
    return () => {
      document.head.removeChild(link);
    };
  }, [preset]);
};
