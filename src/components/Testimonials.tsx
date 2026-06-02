import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { MessageSquareQuote, ArrowLeft, ArrowRight, Star } from "lucide-react";
import { useApp } from "../context/AppContext";
import { TESTIMONIALS, DICTIONARY } from "../data";

export const Testimonials: React.FC = () => {
  const { language } = useApp();
  const dict = DICTIONARY[language];

  const [currentIndex, setCurrentIndex] = useState(0);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const length = TESTIMONIALS.length;

  const resetTimer = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
    }
    timerRef.current = setInterval(() => {
      handleNext();
    }, 7000); // 7-second slide rotation
  };

  useEffect(() => {
    resetTimer();
    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, [currentIndex]);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === length - 1 ? 0 : prev + 1));
  };

  const current = TESTIMONIALS[currentIndex];

  return (
    <section className="py-24 bg-white dark:bg-slate-950 transition-colors duration-300 relative overflow-hidden" id="testimonials">
      {/* Absolute decorative gradient highlights */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-48 h-48 bg-gradient-to-r from-emerald-500/5 to-white/0 dark:from-emerald-950/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-48 h-48 bg-gradient-to-l from-blue-500/5 to-white/0 dark:from-blue-950/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10 text-center">
        
        {/* Quote Icon decorative */}
        <div className="mx-auto w-16 h-16 bg-gradient-to-t from-emerald-100 to-emerald-50 dark:from-emerald-950 dark:to-slate-900 text-[#2E7D32] rounded-full flex items-center justify-center shadow-md mb-8">
          <MessageSquareQuote className="w-8 h-8" />
        </div>

        <h2 className="font-h2 text-3xl sm:text-4xl text-slate-900 dark:text-white uppercase font-black tracking-wide">
          {dict.testimonialsTitle}
        </h2>
        <p className="font-sans text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-2 font-semibold">
          {dict.testimonialsSubtitle}
        </p>

        {/* Carousel Area */}
        <div className="relative mt-12 min-h-[14rem] sm:min-h-[11rem] flex items-center justify-center px-4">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 25 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -25 }}
              transition={{ duration: 0.4 }}
              className="space-y-6"
              id={`testimonial-slide-${currentIndex}`}
            >
              {/* Stars indicator representing trust and pristine rating */}
              <div className="flex justify-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                ))}
              </div>

              {/* Dynamic Quote Text */}
              <p className="font-sans text-sm sm:text-base md:text-lg text-slate-700 dark:text-slate-300 italic leading-relaxed font-semibold max-w-2xl mx-auto">
                &ldquo;{language === "en" ? current.textEn : current.textSw}&rdquo;
              </p>

              {/* Author & Location */}
              <div className="space-y-0.5 select-text">
                <span className="block font-h2 text-xs sm:text-sm font-black uppercase text-slate-900 dark:text-white">
                  {language === "en" ? current.authorEn : current.authorSw}
                </span>
                <span className="block font-sans text-[10px] sm:text-xs text-slate-400 dark:text-slate-500 font-extrabold uppercase tracking-wide">
                  {language === "en" ? current.locationEn : current.locationSw}
                </span>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Carousel Buttons */}
        <div className="flex justify-center items-center gap-4 mt-8 select-none">
          <button
            onClick={handlePrev}
            className="p-3 bg-slate-50 dark:bg-slate-900 hover:bg-[#0A4D92] hover:text-white rounded-full text-slate-600 dark:text-slate-400 border border-slate-100 dark:border-slate-800 transition shadow-inner focus:outline-none"
            aria-label="Previous Testimonial"
          >
            <ArrowLeft className="w-4.5 h-4.5" />
          </button>

          {/* Dash dots */}
          <div className="flex gap-1.5">
            {TESTIMONIALS.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentIndex(i)}
                className={`h-2 rounded-full transition-all focus:outline-none ${
                  currentIndex === i ? "w-6 bg-[#2E7D32]" : "w-2 bg-slate-200 dark:bg-slate-800"
                }`}
                aria-label={`Go to slide ${i+1}`}
              />
            ))}
          </div>

          <button
            onClick={handleNext}
            className="p-3 bg-slate-50 dark:bg-slate-900 hover:bg-[#2E7D32] hover:text-white rounded-full text-slate-600 dark:text-slate-400 border border-slate-100 dark:border-slate-800 transition shadow-inner focus:outline-none"
            aria-label="Next Testimonial"
          >
            <ArrowRight className="w-4.5 h-4.5" />
          </button>
        </div>
      </div>
    </section>
  );
};
