export type Preset = {
  id: string;
  name: string;
  identity: string;
  palette: { primary: string; accent: string; bg: string; text: string };
  typography: { heading: string; headingHero: string; drama: string; data: string };
  imageMood: string;
  heroPattern: [string, string];
};

export const presets: Record<string, Preset> = {
  A: {
    id: "A", name: "Organic Tech",
    identity: "A bridge between a biological research lab and an avant-garde luxury magazine.",
    palette: { primary: "#2E4036", accent: "#CC5833", bg: "#F2F0E9", text: "#1A1A1A" },
    typography: { heading: "'Plus Jakarta Sans'", headingHero: "'Outfit'", drama: "'Cormorant Garamond'", data: "'IBM Plex Mono'" },
    imageMood: "dark forest, organic textures, moss, ferns, laboratory glassware",
    heroPattern: ["is the", ""]
  },
  B: {
    id: "B", name: "Midnight Luxe",
    identity: "A private members' club meets a high-end watchmaker's atelier.",
    palette: { primary: "#0D0D12", accent: "#C9A84C", bg: "#FAF8F5", text: "#2A2A35" },
    typography: { heading: "'Inter'", headingHero: "'Inter'", drama: "'Playfair Display'", data: "'JetBrains Mono'" },
    imageMood: "dark marble, gold accents, architectural shadows, luxury interiors",
    heroPattern: ["meets", ""]
  },
  C: {
    id: "C", name: "Brutalist Signal",
    identity: "A control room for the future — no decoration, pure information density.",
    palette: { primary: "#E8E4DD", accent: "#E63B2E", bg: "#F5F3EE", text: "#111111" },
    typography: { heading: "'Space Grotesk'", headingHero: "'Space Grotesk'", drama: "'DM Serif Display'", data: "'Space Mono'" },
    imageMood: "concrete, brutalist architecture, raw materials, industrial",
    heroPattern: ["the", ""]
  },
  D: {
    id: "D", name: "Vapor Clinic",
    identity: "A genome sequencing lab inside a Tokyo nightclub.",
    palette: { primary: "#0A0A14", accent: "#7B61FF", bg: "#F0EFF4", text: "#18181B" },
    typography: { heading: "'Sora'", headingHero: "'Sora'", drama: "'Instrument Serif'", data: "'Fira Code'" },
    imageMood: "bioluminescence, dark water, neon reflections, microscopy",
    heroPattern: ["beyond", ""]
  },
  E: {
    id: "E", name: "Hero-Centric",
    identity: "A gallery experience built for products with a strong visual identity.",
    palette: { primary: "#FFFFFF", accent: "#4F46E5", bg: "#F8FAFC", text: "#0F172A" },
    typography: { heading: "'Outfit'", headingHero: "'Outfit'", drama: "'Oswald'", data: "'Space Mono'" },
    imageMood: "vibrant product photography, editorial fashion, high contrast, clean studio lighting",
    heroPattern: ["", ""]
  },
  F: {
    id: "F", name: "Conversion-Optimized",
    identity: "A high-velocity funnel built for action. Urgent, clear, and perfectly engineered for lead generation.",
    palette: { primary: "#2563EB", accent: "#EA580C", bg: "#FAFAFA", text: "#1E293B" },
    typography: { heading: "'Inter'", headingHero: "'Inter'", drama: "'Merriweather'", data: "'Roboto Mono'" },
    imageMood: "dynamic teamwork, forward momentum, abstract growth charts, kinetic energy",
    heroPattern: ["your", ""]
  },
  G: {
    id: "G", name: "Feature-Rich Showcase",
    identity: "An interactive schematic for SaaS and complex products.",
    palette: { primary: "#334155", accent: "#0D9488", bg: "#F1F5F9", text: "#020617" },
    typography: { heading: "'Inter'", headingHero: "'Inter'", drama: "'Noto Serif'", data: "'Fira Code'" }, // Fallback from Geist/Fragment
    imageMood: "UI glassmorphism, isometric data grids, server racks, abstract code matrices",
    heroPattern: ["The ultimate platform for", ""]
  },
  H: {
    id: "H", name: "Minimal & Direct",
    identity: "Zen-like clarity tailored for simple apps and tools. Every element must justify its existence.",
    palette: { primary: "#E2E8F0", accent: "#F43F5E", bg: "#FFFFFF", text: "#18181B" },
    typography: { heading: "'Work Sans'", headingHero: "'Work Sans'", drama: "'Lora'", data: "'IBM Plex Mono'" },
    imageMood: "negative space, single object focus, soft shadows, clear skies, minimalism",
    heroPattern: ["Simply better", ""]
  },
  I: {
    id: "I", name: "Social Proof-Focused",
    identity: "The community amphitheater. Trust is built through human faces.",
    palette: { primary: "#D6D3D1", accent: "#10B981", bg: "#FAF9F6", text: "#292524" },
    typography: { heading: "'Syne'", headingHero: "'Syne'", drama: "'Newsreader'", data: "'Courier Prime'" }, // Fallback Syne
    imageMood: "diverse portraits, candid moments, community gatherings, warm sunlight",
    heroPattern: ["Join the movement of", ""]
  },
  J: {
    id: "J", name: "Interactive Demo",
    identity: "The workbench. Highly tactile, constantly moving, instantly reactive.",
    palette: { primary: "#171717", accent: "#EAB308", bg: "#0A0A0A", text: "#A3A3A3" },
    typography: { heading: "'Manrope'", headingHero: "'Manrope'", drama: "'Bodoni Moda'", data: "'JetBrains Mono'" },
    imageMood: "glowing screens, digital interfaces, dark mode UI, procedural generation",
    heroPattern: ["Experience the", ""]
  },
  K: {
    id: "K", name: "Trust & Authority",
    identity: "The corner office for B2B and enterprise. Unshakable reliability.",
    palette: { primary: "#1E3A8A", accent: "#D4AF37", bg: "#F3F4F6", text: "#111827" },
    typography: { heading: "'Rethink Sans'", headingHero: "'Rethink Sans'", drama: "'Lora'", data: "'Space Mono'" }, // Fallback Tiempos
    imageMood: "architectural glass facades, firm handshakes, global maps, structural steel",
    heroPattern: ["The definitive standard in", ""]
  },
  L: {
    id: "L", name: "Storytelling-Driven",
    identity: "The art gallery. Designed for emotional resonance and narrative flow.",
    palette: { primary: "#993322", accent: "#F59E0B", bg: "#FFF9F0", text: "#431407" },
    typography: { heading: "'Playfair Display'", headingHero: "'Playfair Display'", drama: "'Playfair Display'", data: "'Courier Prime'" }, // Fallback PP Editorial
    imageMood: "cinematic wide shots, emotional expressions, natural landscapes, golden hour",
    heroPattern: ["A story about", ""]
  },
};
