import React, { useState, useEffect, useRef } from 'react';
import { Star, Quote, Heart } from 'lucide-react';

export const Testimonials: React.FC = () => {
  const reviews = [
    {
      quote: "The hallway used to be dull grey concrete. Now children run to school every morning excited to measure themselves against the giant giraffe mural! The artwork quality is exceptional.",
      author: "Tariq Al-Mansoor",
      role: "School Principal",
      org: "Oakridge Primary School",
      stars: 5,
      muralType: "540 sq ft Hallway & Growth Tree"
    },
    {
      quote: "Creative Wall Art transformed our bleak courtyard into a vibrant hub of creativity. The team finished ahead of schedule, used zero-VOC paint, and left the space spotless!",
      author: "Fatima Zahra",
      role: "Facility & Operations Director",
      org: "Crescent Learning Center",
      stars: 5,
      muralType: "840 sq ft Courtyard Mural"
    },
    {
      quote: "Our robotics and science students take all their team photos in front of this STEM mural. It creates an atmosphere of innovation the moment you step into the science wing.",
      author: "Dr. Omar Farooq",
      role: "Head of Science & Technology",
      org: "Ibn Sina STEM Academy",
      stars: 5,
      muralType: "300 sq ft STEM Robotics Wing"
    },
    {
      quote: "Parents were amazed at our open house! The wall artwork brought our daycare playrooms to life with safe, non-toxic, odorless paint perfect for toddlers.",
      author: "Aisha Siddiqui",
      role: "Daycare Director",
      org: "Little Explorers Preschool",
      stars: 5,
      muralType: "420 sq ft Daycare Playroom"
    },
    {
      quote: "The gymnasium wall mural gave our youth sports center an incredible professional energy. The anti-fade seal has kept it looking brand new despite daily use.",
      author: "Muhammad Ibrahim",
      role: "Youth Athletics Coordinator",
      org: "Al-Noor Sports Complex",
      stars: 5,
      muralType: "750 sq ft Gymnasium Wall"
    }
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);

  // Auto-swipe timer
  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % reviews.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [isPaused, reviews.length]);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? reviews.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % reviews.length);
  };

  // Swipe gesture support
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const touchEndX = e.changedTouches[0].clientX;
    const diff = touchStartX.current - touchEndX;
    if (diff > 50) {
      handleNext();
    } else if (diff < -50) {
      handlePrev();
    }
    touchStartX.current = null;
  };

  return (
    <section id="testimonials" className="py-20 bg-[#45204c] border-t border-[#ca6ddd]/40 relative overflow-hidden text-white">
      {/* Background Ambient Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-[#ca6ddd]/20 blur-[130px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#010101]/40 text-[#f7cb1a] text-xs font-black uppercase tracking-widest border border-[#f7cb1a]/40 shadow-md">
            <Heart className="w-3.5 h-3.5 text-[#f7cb1a]" />
            <span>Trusted By Educators & Business Owners</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
            What Leaders <span className="text-[#f7cb1a]">Say About Our Work</span>
          </h2>
          <p className="text-purple-100 text-sm sm:text-base leading-relaxed">
            Read real feedback from educators, principals, and facility owners who brought their walls to life with Creative Wall Art.
          </p>
        </div>

        {/* Carousel Container */}
        <div 
          className="relative max-w-3xl mx-auto"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          {/* Main Card Display */}
          <div className="overflow-hidden p-2">
            <div 
              className="flex transition-transform duration-500 ease-out"
              style={{ transform: `translateX(-${currentIndex * 100}%)` }}
            >
              {reviews.map((rev, idx) => (
                <div
                  key={idx}
                  className="w-full shrink-0 px-2"
                >
                  <div className="bg-[#2c1331] rounded-3xl p-8 sm:p-10 border border-[#ca6ddd]/40 space-y-6 shadow-2xl relative text-left">
                    {/* Stars & Badge */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1">
                        {[...Array(rev.stars)].map((_, i) => (
                          <Star key={i} className="w-4 h-4 fill-[#f7cb1a] text-[#f7cb1a]" />
                        ))}
                      </div>
                      <span className="text-[10px] font-black uppercase text-[#f7cb1a] bg-[#010101]/60 px-3 py-1 rounded-full border border-[#f7cb1a]/30">
                        {rev.muralType}
                      </span>
                    </div>

                    <Quote className="w-10 h-10 text-[#ca6ddd]/60" />

                    <p className="text-purple-50 text-base sm:text-lg italic leading-relaxed font-serif">
                      "{rev.quote}"
                    </p>

                    <div className="pt-6 border-t border-[#ca6ddd]/30 flex items-center justify-between">
                      <div>
                        <h4 className="text-base font-black text-white">{rev.author}</h4>
                        <p className="text-xs text-[#f7cb1a] font-bold">{rev.role}</p>
                        <p className="text-[11px] text-purple-200">{rev.org}</p>
                      </div>
                      <span className="text-[10px] text-purple-300 bg-[#45204c] px-2.5 py-1 rounded-md border border-[#ca6ddd]/30">
                        Verified Client
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Dots Indicator */}
          <div className="flex items-center justify-center gap-2 pt-6">
            {reviews.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentIndex(idx)}
                className={`h-2.5 rounded-full transition-all duration-300 ${
                  currentIndex === idx
                    ? 'w-8 bg-[#f7cb1a]'
                    : 'w-2.5 bg-purple-900 hover:bg-purple-700'
                }`}
                aria-label={`Go to review ${idx + 1}`}
              />
            ))}
          </div>

        </div>

      </div>
    </section>
  );
};
