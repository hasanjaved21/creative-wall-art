import React from 'react';
import { Ruler, Palette, Sparkles, ShieldCheck, HeartHandshake } from 'lucide-react';

export const Process: React.FC = () => {
  const steps = [
    {
      num: '01',
      title: 'Site Visit & 3D Measure',
      desc: 'Our master muralist inspects your wall, measures exact square footage, tests wall surface texture, and discusses your artistic goals.',
      icon: Ruler
    },
    {
      num: '02',
      title: 'Digital Concept & AI Mockup',
      desc: 'We generate high-resolution digital mockups overlaying the proposed mural artwork onto actual photos of your hallway, courtyard, or venue.',
      icon: Palette
    },
    {
      num: '03',
      title: 'Low-Noise Eco Painting',
      desc: 'Painted using 100% Zero-VOC non-toxic acrylics during off-peak hours with zero disruption to your daily operations.',
      icon: Sparkles
    },
    {
      num: '04',
      title: 'Anti-Graffiti Seal & Grand Opening',
      desc: 'We seal the mural with a 10-year UV-proof anti-wear clear coat and deliver a magnificent finished masterpiece for your space!',
      icon: ShieldCheck
    }
  ];

  return (
    <section id="process" className="py-20 bg-white border-t border-purple-100 relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-10 right-10 w-96 h-96 bg-purple-100/50 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-100 text-[#45204c] text-xs font-black uppercase tracking-widest border border-purple-200 shadow-sm">
            <HeartHandshake className="w-3.5 h-3.5 text-[#45204c]" />
            <span>Seamless 4-Step Process</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            How We Bring <span className="text-[#45204c]">Your Walls</span> to Life
          </h2>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            From initial measure to final clear coat seal and grand unveil, we handle every detail with maximum care, zero noise disruption, and premium standards.
          </p>
        </div>

        {/* 4 Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 text-left">
          {steps.map((s, idx) => {
            const Icon = s.icon;
            return (
              <div
                key={idx}
                className="bg-white rounded-3xl p-6 border border-purple-100 hover:border-purple-300 space-y-4 shadow-sm hover:shadow-xl relative transition-all duration-300 group"
              >
                <div className="flex items-center justify-between">
                  <span className="text-3xl font-black text-purple-200 group-hover:text-[#45204c] transition-colors">
                    {s.num}
                  </span>
                  <div className="w-10 h-10 rounded-2xl flex items-center justify-center shadow-sm bg-purple-100">
                    <Icon className="w-5 h-5 text-[#45204c]" />
                  </div>
                </div>

                <h3 className="text-lg font-black text-slate-900 group-hover:text-[#45204c] transition-colors">
                  {s.title}
                </h3>

                <p className="text-slate-600 text-xs leading-relaxed">
                  {s.desc}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
