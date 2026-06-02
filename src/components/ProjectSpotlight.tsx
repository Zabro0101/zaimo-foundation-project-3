import React, { useState } from "react";
import { motion } from "motion/react";
import { CheckCircle2, Droplet, ArrowRight, Activity, GraduationCap, Coins, Users, LifeBuoy, HeartPulse } from "lucide-react";
import { useApp } from "../context/AppContext";
import { SPOTLIGHT, DICTIONARY } from "../data";

export const ProjectSpotlight: React.FC = () => {
  const { language, openDonationModal } = useApp();
  const dict = DICTIONARY[language];

  // Map of 6 Impact labels with customized Lucide icons for maximum craft
  const impactIcons = [
    <HeartPulse className="w-5 h-5 text-[#C5A028] shrink-0" />,
    <GraduationCap className="w-5 h-5 text-[#0A4D92] shrink-0" />,
    <Activity className="w-5 h-5 text-[#2E7D32] shrink-0" />,
    <Coins className="w-5 h-5 text-[#2E7D32] shrink-0" />,
    <Users className="w-5 h-5 text-[#0A4D92] shrink-0" />,
    <LifeBuoy className="w-5 h-5 text-[#C5A028] shrink-0" />
  ];

  const impacts = language === "en" ? SPOTLIGHT.impactsEn : SPOTLIGHT.impactsSw;
  const headline = language === "en" ? SPOTLIGHT.titleEn : SPOTLIGHT.titleSw;
  const subtitle = language === "en" ? SPOTLIGHT.subtitleEn : SPOTLIGHT.subtitleSw;
  const story1 = language === "en" ? SPOTLIGHT.storyEn1 : SPOTLIGHT.storySw1;
  const story2 = language === "en" ? SPOTLIGHT.storyEn2 : SPOTLIGHT.storySw2;

  // Before vs After Image Slide Slider state (percentage x)
  const [sliderPosition, setSliderPosition] = useState(50);

  const handleSliderMove = (e: React.MouseEvent<HTMLDivElement> | React.TouchEvent<HTMLDivElement>) => {
    const container = e.currentTarget.getBoundingClientRect();
    let clientX = 0;
    if ("touches" in e) {
      clientX = e.touches[0].clientX;
    } else {
      clientX = e.clientX;
    }
    const relativeX = clientX - container.left;
    const percentage = Math.max(0, Math.min(100, (relativeX / container.width) * 100));
    setSliderPosition(percentage);
  };

  return (
    <section className="py-24 bg-white dark:bg-slate-950 transition-colors duration-300 scroll-mt-20" id="spotlight">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#C5A028]/10 dark:bg-[#C5A028]/25 text-[#C5A028] dark:text-[#C5A028] font-sans text-[10px] font-black uppercase tracking-wider mb-3"
          >
            <Droplet className="w-3.5 h-3.5 fill-[#0A4D92] stroke-[#0A4D92]" />
            <span>{dict.spotlightTitle}</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-h2 text-3xl sm:text-4xl text-slate-900 dark:text-white uppercase font-black"
          >
            {headline}
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="font-sans text-xs sm:text-sm text-[#2E7D32] dark:text-[#2E7D32] font-black uppercase tracking-wider mt-2"
          >
            {subtitle}
          </motion.p>
        </div>

        {/* Two-Column Spotlight Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Column 1: Stories & Impact Metrics (7 Columns) */}
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-4">
              <p className="font-sans text-xs sm:text-sm text-slate-700 dark:text-slate-350 leading-relaxed font-semibold">
                {story1}
              </p>
              <p className="font-sans text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                {story2}
              </p>
            </div>

            {/* Direct Project impact grid */}
            <div>
              <h4 className="font-sans font-bold text-slate-900 dark:text-white text-xs uppercase tracking-widest mb-4">
                {dict.impactTitle}
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {impacts.map((imp, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: idx * 0.1 }}
                    className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800 flex items-start gap-3 shadow-inner hover:bg-emerald-50/20 dark:hover:bg-[#1a3a5c]/25 transition"
                    id={`impact-card-${idx}`}
                  >
                    <div className="p-2 bg-white dark:bg-slate-800 rounded-xl shadow-sm shrink-0">
                      {impactIcons[idx] || <CheckCircle2 className="w-5 h-5 text-[#2E7D32]" />}
                    </div>
                    <span className="font-sans text-xs text-slate-800 dark:text-slate-200 font-bold leading-snug">
                      {imp}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Action Support Button */}
            <div className="pt-2">
              <button
                onClick={openDonationModal}
                className="inline-flex items-center gap-2 px-6 py-3 font-sans font-black text-xs text-white uppercase tracking-wider rounded-xl bg-gradient-to-r from-[#0A4D92] to-[#2E7D32] hover:opacity-90 transition active:scale-95 shadow-md cursor-pointer"
              >
                <span>{language === "en" ? "Support Similar Clean Water Projects" : "Changia Kampeni ya Kisima cha Maji"}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Column 2: Interactive Before vs After slider container (5 Columns) */}
          <div className="lg:col-span-5 flex flex-col justify-center">
            <h4 className="font-sans font-bold text-slate-950 dark:text-slate-200 text-xs uppercase tracking-widest mb-3 pl-1 text-center lg:text-left">
              {language === "en" ? "Interactive Field Proof" : "Ushahidi wa Kijijini"}
            </h4>

            {/* Slidable container */}
            <div
              onMouseMove={handleSliderMove}
              onTouchMove={handleSliderMove}
              className="relative aspect-square w-full max-w-md mx-auto rounded-3xl overflow-hidden shadow-2xl border-4 border-white dark:border-slate-850 select-none cursor-ew-resize bg-slate-100"
              id="before-after-slider"
            >
              {/* After image - Background layout */}
              <img
                src={SPOTLIGHT.images.after}
                alt="After water well constructed"
                className="absolute inset-0 w-full h-full object-cover pointer-events-none"
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-4 right-4 z-10 bg-[#2E7D32] text-white px-3 py-1 rounded-lg text-[10px] font-black uppercase shadow-md tracking-wider">
                {dict.afterText}
              </div>

              {/* Before image - Slidable layer */}
              <div
                className="absolute inset-y-0 left-0 overflow-hidden pointer-events-none border-r border-white/50"
                style={{ width: `${sliderPosition}%` }}
              >
                <img
                  src={SPOTLIGHT.images.before}
                  alt="Before mud collection"
                  className="absolute inset-0 h-full object-cover pointer-events-none max-w-none"
                  style={{ width: "350px", height: "100%", maxWidth: "100%" }}
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 left-4 z-10 bg-red-600 text-white px-3 py-1 rounded-lg text-[10px] font-black uppercase shadow-md tracking-wider">
                  {dict.beforeText}
                </div>
              </div>

              {/* Handler line */}
              <div
                className="absolute inset-y-0 z-20 pointer-events-none flex flex-col items-center justify-center"
                style={{ left: `${sliderPosition}%` }}
              >
                <div className="w-1 h-full bg-[#C5A028]" />
                <div className="absolute w-8 h-8 rounded-full bg-[#C5A028] border-2 border-white shadow-xl flex items-center justify-center text-slate-900 font-extrabold text-xs">
                  &harr;
                </div>
              </div>
            </div>

            <p className="font-sans text-[10px] text-slate-400 text-center mt-3 leading-snug">
              {language === "en" ? (
                "Drag your mouse or tap/swipe the card to compare the village source before and after the Mkinga Well completion."
              ) : (
                "Buruza na kidole chako au panya yako kwenye picha kulinganisha chanzo cha maji cha zamani na kile kipya."
              )}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
