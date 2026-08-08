import React from 'react';
import { Phone, Mail, MapPin, Heart, ShieldCheck, Facebook } from 'lucide-react';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer id="main-footer" className="bg-[#45204c] text-white border-t border-purple-900 text-left pt-16 pb-12 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-12">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 pb-12 border-b border-purple-800/60">
          
          {/* Brand Info */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <img
                src="https://lh3.googleusercontent.com/d/1Pw5STKaOykfrJtFqZ4sJzx2U4ov3_sW5"
                alt="Creative Wall Art Logo"
                className="h-10 sm:h-12 w-auto object-contain brightness-110"
                referrerPolicy="no-referrer"
              />
              <span className="text-xl font-extrabold tracking-tight text-white">
                CREATIVE <span className="text-[#ca6ddd]">WALL ART</span>
              </span>
            </div>

            <p className="text-purple-200/90 text-xs sm:text-sm leading-relaxed max-w-md">
              Specialized custom wall mural painting & artwork studio for elementary walls, daycares, libraries, playgrounds, and commercial youth spaces. Transforming bare walls into artwork masterpieces.
            </p>

            <div className="pt-1">
              <a
                href="https://www.facebook.com/Creativewallart1/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-purple-900/60 hover:bg-[#f7cb1a] hover:text-[#010101] text-purple-200 text-xs font-bold transition-all border border-purple-700/50"
              >
                <Facebook className="w-4 h-4" />
                <span>Follow on Facebook</span>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-black text-[#f7cb1a] uppercase tracking-wider">
              Studio Navigation
            </h4>
            <ul className="space-y-2 text-xs text-purple-100/80 font-medium">
              <li>
                <button onClick={() => onNavigate('gallery')} className="hover:text-[#f7cb1a] transition-colors">
                  Mural Gallery & Portfolio
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('painter')} className="hover:text-[#f7cb1a] transition-colors">
                  Interactive Wall Simulator
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('contact')} className="hover:text-[#f7cb1a] transition-colors">
                  Contact Studio
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('process')} className="hover:text-[#f7cb1a] transition-colors">
                  4-Step Process & Workflow
                </button>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="lg:col-span-4 space-y-3">
            <h4 className="text-xs font-black text-[#f7cb1a] uppercase tracking-wider">
              Consultation & Bookings
            </h4>
            <div className="space-y-2.5 text-xs text-purple-100/90">
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#f7cb1a]" />
                <a href="https://wa.me/923113837264" target="_blank" rel="noopener noreferrer" className="hover:text-[#f7cb1a] transition-colors font-bold text-white">
                  +92 311 3837264
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#f7cb1a]" />
                <span>quotes@creativewallart.com</span>
              </div>
              <div className="pt-2 flex items-center gap-2 text-[#ca6ddd] font-semibold text-[11px]">
                <ShieldCheck className="w-4 h-4 text-[#ca6ddd]" />
                <span>100% Non-Toxic Zero-VOC Certified Paints</span>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-purple-300/70">
          <p>© {new Date().getFullYear()} Creative Wall Art Studio Inc. All rights reserved.</p>
          <a
            href="https://www.facebook.com/Creativewallart1/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 hover:text-[#f7cb1a] transition-colors"
          >
            <Facebook className="w-4 h-4 text-[#f7cb1a]" />
            <span>facebook.com/Creativewallart1</span>
          </a>
        </div>

      </div>
    </footer>
  );
};
