import React from 'react';
import { ShieldCheck, Award, Heart, Sparkles, CheckCircle2 } from 'lucide-react';

export const SafetyGuarantee: React.FC = () => {
  const guarantees = [
    {
      title: '100% Zero-VOC Child-Safe Paint',
      desc: 'Certified odorless, hypoallergenic interior wall paints meeting strict LEED and GREENGUARD Gold child indoor air standards.',
      icon: Heart,
      badge: 'Zero Chemicals',
      gradient: 'from-[#45204c] via-[#592663] to-[#8c3fa1]'
    },
    {
      title: '10-Year Anti-Fade & Weather Seal',
      desc: 'Our commercial UV-protective clear topcoat resists scuffs, fingerprints, washing detergents, and sunlight fading for over a decade.',
      icon: Award,
      badge: '10-Year Warranty',
      gradient: 'from-[#501c59] via-[#752a83] to-[#ca6ddd]'
    },
    {
      title: 'Vandals-Resistant & Easy Clean',
      desc: 'Accidental marker, crayon, or playground dirt wipes away effortlessly with warm soapy water without damaging the artwork.',
      icon: ShieldCheck,
      badge: 'Wipe Clean',
      gradient: 'from-[#45204c] via-[#63296e] to-[#9947ae]'
    },
    {
      title: 'Fully Insured & Background Checked',
      desc: 'Every member of our painting crew undergoes full background checks, fingerprinting, and carries $2M commercial liability insurance.',
      icon: Sparkles,
      badge: 'School Verified',
      gradient: 'from-[#3a1841] via-[#5c2468] to-[#b353d2]'
    }
  ];

  return (
    <section id="safety" className="py-20 bg-white border-t border-purple-100 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-100 text-[#45204c] text-xs font-black uppercase tracking-widest border border-purple-200 shadow-sm">
            <ShieldCheck className="w-3.5 h-3.5 text-[#45204c]" />
            <span>Uncompromising Quality Standards</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            Safety, Quality & <span className="text-[#45204c]">Durability Guarantees</span>
          </h2>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            We prioritize health, safety, and longevity above all else. Here is why clients trust Creative Wall Art.
          </p>
        </div>

        {/* Guarantees Grid with Yellow Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 text-left">
          {guarantees.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="bg-[#f7cb1a] rounded-3xl p-6 text-[#010101] space-y-4 shadow-lg border-2 border-amber-300 hover:scale-[1.03] hover:shadow-2xl transition-all duration-300 flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="w-10 h-10 rounded-2xl bg-[#010101] flex items-center justify-center text-[#f7cb1a] shadow-md">
                      <Icon className="w-5 h-5 text-[#f7cb1a]" />
                    </div>
                    <span className="text-[10px] font-black uppercase text-white bg-[#010101] px-2.5 py-1 rounded-md shadow-sm">
                      {item.badge}
                    </span>
                  </div>

                  <h3 className="text-base font-black text-[#010101] leading-snug">
                    {item.title}
                  </h3>

                  <p className="text-slate-900 text-xs font-medium leading-relaxed">
                    {item.desc}
                  </p>
                </div>

                <div className="pt-3 border-t border-amber-400/80 flex items-center gap-1.5 text-[11px] text-[#010101] font-black">
                  <CheckCircle2 className="w-4 h-4 text-[#45204c]" />
                  <span>Guaranteed Standard</span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
