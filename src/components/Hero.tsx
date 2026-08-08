import React from 'react';
import { Sparkles, Paintbrush, ShieldCheck, Award, Heart, ArrowRight, Star } from 'lucide-react';

interface HeroProps {
  onNavigate: (sectionId: string) => void;
}

export const Hero: React.FC<HeroProps> = ({ onNavigate }) => {
  return (
    <section id="hero-section" className="relative pt-28 pb-20 md:pt-36 md:pb-28 overflow-hidden bg-slate-950 text-white">
      {/* Background Image with dark overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://lh3.googleusercontent.com/d/1xZfthHD_eC9VSoPNbWxdqgsyNdL6U9dv"
          alt="Hero Background Wall Art"
          className="w-full h-full object-cover opacity-65"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/70 via-slate-950/50 to-slate-950/90" />
      </div>

      {/* Background Subtle Pastel Glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[350px] bg-purple-900/20 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute top-20 right-10 w-96 h-96 bg-amber-500/10 blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column - Hero Content */}
          <div className="lg:col-span-7 space-y-8 text-left">
            {/* Tagline Badge */}
            <div id="hero-badge" className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#45204c]/90 border border-[#ca6ddd]/50 text-[#f7cb1a] text-xs font-black uppercase tracking-wider shadow-md backdrop-blur-md">
              <Sparkles className="w-4 h-4 text-[#f7cb1a] animate-pulse" />
              <span>#1 Custom Wall Art Studio for Kids & Commercial Spaces</span>
            </div>

            {/* Main Headline */}
            <h1 id="hero-title" className="text-4xl sm:text-5xl lg:text-6xl font-black text-white leading-[1.1] tracking-tight drop-shadow-md">
              We Paint <span className="text-[#f7cb1a] inline-block hover:scale-105 transition-transform">Inspiration</span> on Every <span className="underline decoration-[#ca6ddd] decoration-wavy decoration-4">Wall</span>.
            </h1>

            {/* Paragraph Description */}
            <p id="hero-description" className="text-slate-200 text-base sm:text-lg max-w-2xl leading-relaxed drop-shadow-sm font-medium">
              Transforming hallways, libraries, playgrounds, and youth centers into vibrant educational wonderlands. We use <span className="text-[#f7cb1a] font-bold">100% Non-Toxic Zero-VOC paints</span>, offer interactive student paint workshops, and bring wall art to life.
            </p>

            {/* CTA Action Buttons */}
            <div id="hero-cta-group" className="flex flex-wrap items-center gap-4 pt-2">
              <button
                id="hero-btn-contact"
                onClick={() => onNavigate('contact')}
                className="flex items-center gap-2.5 bg-[#f7cb1a] hover:bg-[#ca6ddd] text-[#010101] font-black text-sm px-7 py-4 rounded-2xl shadow-md hover:shadow-lg active:scale-95 transition-all group"
              >
                <span>Get Free Consultation</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                id="hero-btn-painter"
                onClick={() => onNavigate('painter')}
                className="flex items-center gap-2.5 bg-[#45204c]/90 backdrop-blur-md text-white hover:bg-[#45204c] border border-[#ca6ddd]/50 font-extrabold text-sm px-6 py-4 rounded-2xl shadow-sm active:scale-95 transition-all"
              >
                <Paintbrush className="w-4 h-4 text-[#f7cb1a]" />
                <span>Try Wall Simulator</span>
              </button>
            </div>

            {/* Key Trust Badges */}
            <div id="hero-trust-badges" className="pt-6 border-t border-slate-800 grid grid-cols-2 sm:grid-cols-3 gap-4 text-xs font-semibold text-slate-300">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#f7cb1a]" />
                <span>100% Non-Toxic Paint</span>
              </div>
              <div className="flex items-center gap-2">
                <Award className="w-4 h-4 text-[#f7cb1a]" />
                <span>10-Year Anti-Fade Seal</span>
              </div>
              <div className="flex items-center gap-2">
                <Heart className="w-4 h-4 text-[#ca6ddd]" />
                <span>Student Paint Workshops</span>
              </div>
            </div>

          </div>

          {/* Right Column - Hero Visual Card / Showcase */}
          <div className="lg:col-span-5 relative">
            <div id="hero-image-card" className="relative rounded-3xl overflow-hidden p-2 bg-[#45204c] border-2 border-[#ca6ddd] shadow-xl">
              <div className="relative rounded-2xl overflow-hidden bg-white aspect-[4/3]">
                <img
                  src="https://lh3.googleusercontent.com/d/15mC8dKtAXTvR_vFFWiE5CvzOx6Ti_uvF"
                  alt="Elementary Hallway Wall Art Mural"
                  className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                
                {/* Image Overlay */}
                <div className="absolute inset-0 bg-slate-900/10 pointer-events-none" />

                {/* Floating Tag Overlay - Top Left */}
                <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-md px-3 py-1.5 rounded-full border border-purple-200 text-[11px] font-extrabold text-[#45204c] flex items-center gap-1.5 shadow-md">
                  <Star className="w-3.5 h-3.5 text-[#f7cb1a] fill-[#f7cb1a]" />
                  <span>Featured Project</span>
                </div>
              </div>
            </div>

            {/* Secondary Floating Stat Card */}
            <div id="hero-stat-card" className="hidden sm:flex absolute -bottom-6 -left-6 bg-white/95 backdrop-blur-md border border-purple-200 p-4 rounded-2xl shadow-xl items-center gap-4 max-w-xs">
              <div className="w-12 h-12 rounded-xl bg-[#f7cb1a] flex items-center justify-center text-[#010101] font-black text-xl shrink-0 shadow-sm">
                500+
              </div>
              <div className="text-left">
                <p className="text-xs font-black text-slate-900">Walls Transformed</p>
                <p className="text-[10px] text-slate-600">Across schools, daycares & sports centers</p>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
