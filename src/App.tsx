import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { InteractivePainter } from './components/InteractivePainter';
import { Gallery } from './components/Gallery';
import { Process } from './components/Process';
import { SafetyGuarantee } from './components/SafetyGuarantee';
import { Testimonials } from './components/Testimonials';
import { ContactUs } from './components/ContactUs';
import { Footer } from './components/Footer';

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('hero');

  const handleNavigate = (sectionId: string) => {
    setActiveSection(sectionId);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans selection:bg-[#f7cb1a] selection:text-[#010101] relative">
      {/* Sticky Header Navigation */}
      <Navbar onNavigate={handleNavigate} activeSection={activeSection} />

      {/* Main Content Sections */}
      <main>
        {/* Hero Banner */}
        <Hero onNavigate={handleNavigate} />

        {/* Interactive Wall Painter Simulator */}
        <InteractivePainter onSelectDesignForQuote={() => {}} />

        {/* Portfolio Gallery */}
        <Gallery onSelectProjectForQuote={() => {}} />

        {/* Process & Workflow */}
        <Process />

        {/* Safety & Non-Toxic Paint Guarantees */}
        <SafetyGuarantee />

        {/* Testimonials */}
        <Testimonials />

        {/* Contact Us Section */}
        <ContactUs />
      </main>

      {/* Floating Image Icon Button linked to WhatsApp +92 311 3837264 */}
      <a
        href="https://wa.me/923113837264"
        target="_blank"
        rel="noopener noreferrer"
        id="floating-phone-button"
        className="fixed bottom-6 right-6 z-50 w-16 h-16 sm:w-18 sm:h-18 rounded-full bg-white p-1 flex items-center justify-center hover:scale-110 active:scale-95 transition-all duration-300 group overflow-hidden shadow-[0_0_25px_rgba(34,197,94,0.6)] hover:shadow-[0_0_35px_rgba(34,197,94,0.9)]"
        title="Contact us on WhatsApp: +92 311 3837264"
      >
        <img
          src="https://lh3.googleusercontent.com/d/1mR8IOm4m_faHcD_c00OUcg-ddmxCWL1Q"
          alt="Contact Floating Icon"
          className="w-full h-full object-cover rounded-full group-hover:rotate-6 transition-transform"
          referrerPolicy="no-referrer"
        />
      </a>

      {/* Footer */}
      <Footer onNavigate={handleNavigate} />
    </div>
  );
}
