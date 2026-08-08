import React, { useState } from 'react';
import { Phone, Send, MessageCircle } from 'lucide-react';

export const ContactUs: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    phoneOrEmail: '',
    venueType: 'School / Educational',
    wallDimensions: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Format message for WhatsApp
    const waText = `Hello Creative Wall Art!%0A%0A*Name:* ${encodeURIComponent(formData.name)}%0A*Contact:* ${encodeURIComponent(formData.phoneOrEmail)}%0A*Venue Type:* ${encodeURIComponent(formData.venueType)}%0A*Wall Dimensions:* ${encodeURIComponent(formData.wallDimensions || 'N/A')}%0A*Details:* ${encodeURIComponent(formData.message)}`;
    
    window.open(`https://wa.me/923113837264?text=${waText}`, '_blank');
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-20 bg-slate-50 border-t border-purple-100 relative overflow-hidden">
      {/* Background Subtle Glows */}
      <div className="absolute top-1/3 right-10 w-96 h-96 bg-purple-100/60 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-80 h-80 bg-amber-100/50 blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-100 text-[#45204c] text-xs font-black uppercase tracking-widest border border-purple-200 shadow-sm">
            <MessageCircle className="w-3.5 h-3.5 text-[#45204c]" />
            <span>Direct Consultation & Bookings</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            Contact <span className="text-[#45204c]">Our Studio</span>
          </h2>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Ready to turn your walls into extraordinary works of art? Reach out directly via WhatsApp, call us, or send us your wall details below.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start text-left">
          
          {/* Left Column - Contact Details & Direct Call Cards */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Featured Studio Mural Banner */}
            <div className="rounded-3xl overflow-hidden border-2 border-purple-200/80 shadow-md bg-white p-2">
              <div className="rounded-2xl overflow-hidden bg-purple-100 relative group">
                <img
                  src="https://lh3.googleusercontent.com/d/11SmKjkS_A7F3cs53jCczc831Oj9F-_tM"
                  alt="Creative Wall Art Studio Showcase"
                  className="w-full h-auto rounded-2xl block transform group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-80 rounded-2xl pointer-events-none" />
                <div className="absolute bottom-3 left-4 right-4 text-white pointer-events-none">
                  <p className="text-[10px] font-black uppercase text-[#f7cb1a] tracking-wider">Studio Showcase</p>
                  <p className="text-xs font-extrabold drop-shadow">Transforming Spaces Into Works of Art</p>
                </div>
              </div>
            </div>

          </div>

          {/* Right Column - Inquiry Form */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-8 border border-purple-100 shadow-lg space-y-6">
            <div className="border-b border-purple-100 pb-4">
              <h3 className="text-xl font-black text-slate-900">Send an Online Inquiry</h3>
              <p className="text-slate-600 text-xs">Fill out your wall project details and we will reply promptly.</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700">Your Name *</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Sarah Khan"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-[#45204c] focus:outline-none bg-slate-50/50"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700">Phone / WhatsApp *</label>
                  <input
                    type="text"
                    required
                    value={formData.phoneOrEmail}
                    onChange={(e) => setFormData({ ...formData, phoneOrEmail: e.target.value })}
                    placeholder="e.g. +92 300 1234567"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-[#45204c] focus:outline-none bg-slate-50/50"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700">Venue / Space Type</label>
                  <select
                    value={formData.venueType}
                    onChange={(e) => setFormData({ ...formData, venueType: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-[#45204c] focus:outline-none bg-slate-50/50"
                  >
                    <option value="School / Educational">School / Educational</option>
                    <option value="Daycare / Preschool">Daycare / Preschool</option>
                    <option value="Gymnasium / Sports Center">Gymnasium / Sports Center</option>
                    <option value="Commercial Youth Space">Commercial Youth Space</option>
                    <option value="Private Residence / Children Room">Private Residence / Children Room</option>
                    <option value="Other Commercial Facility">Other Commercial Facility</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700">Wall Dimensions (Optional)</label>
                  <input
                    type="text"
                    value={formData.wallDimensions}
                    onChange={(e) => setFormData({ ...formData, wallDimensions: e.target.value })}
                    placeholder="e.g. 20ft x 10ft"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-[#45204c] focus:outline-none bg-slate-50/50"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700">Mural Design Vision / Details *</label>
                <textarea
                  rows={4}
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Describe your theme, desired colors, mascot, or ideas..."
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-[#45204c] focus:outline-none bg-slate-50/50"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-[#f7cb1a] hover:bg-[#ca6ddd] text-[#010101] font-black text-sm py-4 rounded-2xl shadow-md flex items-center justify-center gap-2 active:scale-98 transition-all"
              >
                <Send className="w-4 h-4 text-[#010101]" />
                <span>Submit Inquiry via WhatsApp</span>
              </button>

              {submitted && (
                <div className="p-3 bg-emerald-50 text-emerald-800 rounded-xl border border-emerald-200 text-xs font-bold text-center">
                  Thank you! Opening WhatsApp to send your inquiry directly...
                </div>
              )}
            </form>
          </div>

        </div>

      </div>
    </section>
  );
};
