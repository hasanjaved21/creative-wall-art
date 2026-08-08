import React, { useState } from 'react';
import { Paintbrush } from 'lucide-react';

interface InteractivePainterProps {
  onSelectDesignForQuote: (designSummary: string) => void;
}

export const InteractivePainter: React.FC<InteractivePainterProps> = ({ onSelectDesignForQuote }) => {
  // Surface type
  const [surface, setSurface] = useState<'drywall' | 'brick' | 'concrete' | 'wood'>('drywall');
  
  // Template preset
  const [template, setTemplate] = useState<'school-hallway' | 'stem-galaxy' | 'playground-sports' | 'storybook-nook'>('school-hallway');

  // Palette theme choice
  const [activePalette, setActivePalette] = useState<'signature' | 'sunburst' | 'violet' | 'playful'>('signature');

  // Before / After Slider Position (0 to 100%)
  const [sliderPos, setSliderPos] = useState<number>(65);

  // Active Features
  const [features, setFeatures] = useState({
    growthTree: true,
    hopscotch: true,
    glowStars: false,
    mascotQuote: true,
  });

  // Color Theme definitions
  const palettes = {
    signature: {
      name: 'Brand Signature Palette',
      primary: '#f7cb1a',
      accent: '#ca6ddd',
      secondary: '#45204c',
      bg: '#010101',
      description: 'Our iconic high-energy contrast mix: Sunburst Yellow, Electric Lilac, Deep Plum & Midnight.'
    },
    sunburst: {
      name: 'Solar Sunburst',
      primary: '#f7cb1a',
      accent: '#f39c12',
      secondary: '#d35400',
      bg: '#010101',
      description: 'Warm gold and orange hues radiating optimism for outdoor play spaces.'
    },
    violet: {
      name: 'Electric Lilac & Galactic Plum',
      primary: '#ca6ddd',
      accent: '#9b59b6',
      secondary: '#45204c',
      bg: '#010101',
      description: 'Soothing cosmic purples and lilacs ideal for STEM labs & reading nooks.'
    },
    playful: {
      name: 'Primary Wonder',
      primary: '#f7cb1a',
      accent: '#ca6ddd',
      secondary: '#2ecc71',
      bg: '#010101',
      description: 'Multi-colored storybook theme bursting with imagination.'
    }
  };

  const currPalette = palettes[activePalette];

  const handleFeatureToggle = (key: keyof typeof features) => {
    setFeatures(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const handleApplyToQuote = () => {
    const summary = `${template.toUpperCase()} mural on ${surface} using ${currPalette.name} (#f7cb1a / #ca6ddd / #45204c) with interactive features (${Object.entries(features).filter(([_, v]) => v).map(([k]) => k).join(', ')})`;
    onSelectDesignForQuote(summary);
  };

  return (
    <section id="painter" className="py-20 bg-slate-50 border-t border-purple-100 relative overflow-hidden">
      {/* Background Subtle Glow */}
      <div className="absolute top-1/2 -left-20 w-96 h-96 bg-purple-100/50 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-100 text-[#45204c] text-xs font-black uppercase tracking-widest border border-purple-200 shadow-sm">
            <Paintbrush className="w-3.5 h-3.5 text-[#45204c]" />
            <span>Interactive Wall Art Simulator</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            Preview How Wall Art Transforms <span className="text-[#45204c]">Your Space</span>
          </h2>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Drag the slider to compare a blank grey wall against a fully painted, vibrant wall mural using our signature brand color palette.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          
          {/* Main Visualizer Area (Before & After Interactive Canvas) */}
          <div className="bg-white rounded-3xl p-4 sm:p-6 border border-purple-100 shadow-md space-y-6">
            
            {/* Interactive Before/After Canvas Container */}
            <div id="interactive-canvas-container" className="relative w-full aspect-[16/9] rounded-2xl overflow-hidden border-2 border-purple-200 shadow-inner select-none group">
              
              {/* AFTER IMAGE (Transformed Vibrant Mural) */}
              <div className="absolute inset-0 w-full h-full">
                <img
                  src="https://lh3.googleusercontent.com/d/1B6wzpVARlL5HrmzVnbSu3avX-CwZi0g2"
                  alt="Transformed Wall Art Mural"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />

                {/* Live Color Theme Overlay Tint */}
                <div
                  className="absolute inset-0 mix-blend-color opacity-20 pointer-events-none bg-[#f7cb1a]"
                />

                {/* Interactive Simulated Wall Features Overlay */}
                <div className="absolute inset-0 p-3 sm:p-6 flex flex-col justify-between pointer-events-none">
                  {/* Top Banner Tag */}
                  <div className="flex justify-between items-start">
                    <div className="bg-white/95 backdrop-blur-md px-2.5 py-1 sm:px-3.5 sm:py-1.5 rounded-lg border border-purple-200 text-[10px] sm:text-xs font-bold text-[#45204c] shadow-sm">
                      Mural View
                    </div>
                  </div>
                </div>
              </div>

              {/* BEFORE IMAGE (Blank Wall Clip Path) */}
              <div
                className="absolute inset-0 w-full h-full overflow-hidden transition-all duration-75"
                style={{ clipPath: `polygon(0 0, ${sliderPos}% 0, ${sliderPos}% 100%, 0 100%)` }}
              >
                <img
                  src="https://lh3.googleusercontent.com/d/18dP0HEW8R0ZO9BtwGjMMrHksyy-8GkXq"
                  alt="Original Blank Wall"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 left-4 bg-black/70 backdrop-blur-md px-3 py-1 rounded-md text-[11px] font-bold text-white pointer-events-none border border-white/20">
                  Original Wall
                </div>
              </div>

              {/* SLIDER HANDLE BAR */}
              <div
                id="painter-slider-handle"
                className="absolute top-0 bottom-0 w-1 bg-[#f7cb1a] shadow-lg cursor-ew-resize flex items-center justify-center"
                style={{ left: `${sliderPos}%` }}
              >
                <div className="w-9 h-9 rounded-full bg-[#f7cb1a] text-[#010101] border-2 border-white shadow-xl flex items-center justify-center font-black text-xs">
                  ↔
                </div>
              </div>

              {/* Range Input overlay for smooth dragging */}
              <input
                type="range"
                min="0"
                max="100"
                value={sliderPos}
                onChange={(e) => setSliderPos(Number(e.target.value))}
                className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-30"
                aria-label="Before and After Wall Art Slider"
              />
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
