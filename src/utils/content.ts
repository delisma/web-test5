import type { Preset } from '../presets';

export const getHeroCopy = (preset: Preset) => {
  const words = preset.heroPattern;
  const brand = "T4 Canvas";
  
  if (words[0] === "" && words[1] === "") {
    return {
      top: brand,
      bottom: "The Image Generator."
    };
  }
  
  return {
    top: `${brand} ${words[0]}`,
    bottom: words[1] ? words[1] : "Power UI."
  };
};

export const getUnsplashImage = (presetId: string) => {
  const map: Record<string, string> = {
    A: "1542273917363-3b1817f69a2d", // dark forest / nature
    B: "1600607686527-6fb886090705", // marble / luxury
    C: "1518005020951-eccb12d50ce4", // concrete brutalist
    D: "1557672172-298e090bd0f1", // neon biotech
    E: "1618005182384-a83a8bd57fbe", // hero-centric studio
    F: "1522071820081-009f0129c71c", // conversion / forward team
    G: "1550751827-4bd374c3f58b", // isometric / code / tech
    H: "1449247666642-264389f8d5b2", // minimal / negative space
    I: "1523240237481-b0a2be81b4b1", // social / community
    J: "1550751827-4bd374c3f58b", // interactive / dark screens
    K: "1486406146926-c627a92ad1ab", // trust / architecture / corporate
    L: "1472214103451-9374bd1c798e", // storytelling landscape
  };
  return `https://images.unsplash.com/photo-${map[presetId] || map['A']}?auto=format&fit=crop&w=2000&q=80`;
};
