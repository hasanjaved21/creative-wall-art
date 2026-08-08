import React, { useState, useEffect } from 'react';
import { Palette, Paintbrush, Images, PhoneCall, Menu, X, ShieldCheck } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';

interface NavbarProps {
  onNavigate: (sectionId: string) => void;
  activeSection: string;
}

export const Navbar: React.FC<NavbarProps> = ({ onNavigate, activeSection }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'gallery', label: 'Gallery', icon: Images },
    { id: 'painter', label: 'Wall Simulator', icon: Paintbrush },
    { id: 'process', label: 'Our Process', icon: ShieldCheck },
    { id: 'contact', label: 'Contact Us', icon: PhoneCall },
  ];

  const handleNavClick = (id: string) => {
    onNavigate(id);
    setMobileMenuOpen(false);
  };

  return (
    <header
      id="main-navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md border-b border-purple-100 py-3 shadow-md'
          : 'bg-white/90 py-4 border-b border-purple-100/60'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo & Brand */}
          <div
            id="brand-logo"
            onClick={() => handleNavClick('hero')}
            className="flex items-center gap-3 cursor-pointer group"
          >
            <img
              src="https://lh3.googleusercontent.com/d/1Pw5STKaOykfrJtFqZ4sJzx2U4ov3_sW5"
              alt="Creative Wall Art Logo"
              className="aspect-[4/3] h-10 sm:h-12 w-auto object-contain group-hover:scale-105 transition-transform duration-300 drop-shadow-sm"
              referrerPolicy="no-referrer"
            />
            <div>
              <span className="text-xl font-extrabold tracking-tight text-[#45204c] flex items-center gap-1.5">
                CREATIVE <span className="text-[#ca6ddd] font-black">WALL ART</span>
              </span>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav id="desktop-nav" className="hidden md:flex items-center gap-1 bg-purple-50/80 p-1.5 rounded-full border border-purple-200/80 backdrop-blur-sm">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  id={`nav-item-${item.id}`}
                  onClick={() => handleNavClick(item.id)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold transition-all duration-200 ${
                    isActive
                      ? 'bg-[#f7cb1a] text-[#010101] shadow-sm font-extrabold'
                      : 'text-slate-700 hover:text-[#45204c] hover:bg-purple-100/80'
                  }`}
                >
                  <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-[#010101]' : 'text-[#45204c]'}`} />
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* CTA & Phone Button */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href="https://wa.me/923113837264"
              target="_blank"
              rel="noopener noreferrer"
              id="nav-phone-link"
              className="flex items-center gap-2 text-xs font-bold text-slate-800 hover:text-[#45204c] transition-colors px-3 py-2"
            >
              <PhoneCall className="w-3.5 h-3.5 text-[#45204c]" />
              <span>+92 311 3837264</span>
            </a>
            <a
              href="https://wa.me/923113837264"
              target="_blank"
              rel="noopener noreferrer"
              id="nav-cta-contact"
              className="flex items-center gap-2 bg-[#f7cb1a] hover:bg-[#ca6ddd] text-[#010101] font-extrabold text-xs px-5 py-2.5 rounded-full shadow-md active:scale-95 transition-all"
            >
              Contact Studio
            </a>
          </div>

          {/* Mobile Menu Toggle Button */}
          <div className="md:hidden flex items-center gap-2">
            <button
              id="mobile-menu-button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2.5 rounded-xl bg-purple-50 text-[#45204c] border border-purple-200"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6 text-[#45204c]" /> : <Menu className="w-6 h-6 text-[#45204c]" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-nav-drawer"
            initial={{ opacity: 0, height: 0, y: -10 }}
            animate={{ opacity: 1, height: 'auto', y: 0 }}
            exit={{ opacity: 0, height: 0, y: -10 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="md:hidden bg-white border-b border-purple-100 px-6 py-6 space-y-3 mt-2 shadow-xl overflow-hidden"
          >
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  id={`mobile-nav-item-${item.id}`}
                  onClick={() => handleNavClick(item.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all ${
                    isActive
                      ? 'bg-[#f7cb1a] text-[#010101] font-bold'
                      : 'text-slate-700 bg-purple-50/60 hover:bg-purple-100'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? 'text-[#010101]' : 'text-[#45204c]'}`} />
                  {item.label}
                </button>
              );
            })}
            <div className="pt-4 border-t border-purple-100 flex flex-col gap-2">
              <a
                href="https://wa.me/923113837264"
                target="_blank"
                rel="noopener noreferrer"
                id="mobile-cta-contact"
                className="w-full flex items-center justify-center gap-2 bg-[#f7cb1a] hover:bg-[#ca6ddd] text-[#010101] font-bold text-sm py-3 rounded-xl shadow-md transition-all"
              >
                Contact Studio (+92 311 3837264)
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
