import React, { useState } from 'react';
import { PORTFOLIO_PROJECTS } from '../data/mockData';
import { Images, Search } from 'lucide-react';

interface GalleryProps {
  onSelectProjectForQuote?: (projectName: string) => void;
}

export const Gallery: React.FC<GalleryProps> = () => {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProjects = PORTFOLIO_PROJECTS.filter((proj) => {
    const matchesSearch =
      proj.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      proj.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
      proj.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesSearch;
  });

  return (
    <section id="gallery" className="py-20 bg-white border-t border-purple-100 relative overflow-hidden">
      {/* Background Ambient Glow */}
      <div className="absolute top-1/4 left-10 w-96 h-96 bg-amber-100/40 blur-[130px] rounded-full pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-purple-100/50 blur-[130px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-100 text-[#45204c] text-xs font-black uppercase tracking-widest border border-purple-200 shadow-sm">
            <Images className="w-3.5 h-3.5 text-[#45204c]" />
            <span>Completed Murals</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            Our Portfolio of <span className="text-[#45204c]">Hand-Painted</span> Wall Art
          </h2>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Explore 500+ school walls, playgrounds, science wings, and libraries painted with our non-toxic acrylics and signature color theme.
          </p>

          {/* Search Input */}
          <div className="relative w-full sm:w-80 mx-auto pt-2">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 mt-1" />
            <input
              type="text"
              placeholder="Search schools or themes..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 focus:border-[#45204c] rounded-full pl-10 pr-4 py-2.5 text-xs text-slate-800 outline-none shadow-sm"
            />
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 text-left">
          {filteredProjects.map((proj) => (
            <div
              key={proj.id}
              id={`project-card-${proj.id}`}
              className="group bg-white rounded-3xl border border-purple-100 hover:border-purple-300 overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                {/* Image & Overlay */}
                <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
                  <img
                    src={proj.imageUrl}
                    alt={proj.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-slate-900/10 pointer-events-none" />
                  
                  {/* Category Tag */}
                  <span className="absolute top-3 left-3 bg-white/95 backdrop-blur-md px-3 py-1 rounded-full border border-purple-200 text-[10px] font-black text-[#45204c] shadow-sm">
                    {proj.categoryLabel}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
