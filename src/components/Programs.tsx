import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { BookOpen, Droplet, Heart, ShieldAlert, Sparkles, Filter, X, CornerRightDown } from "lucide-react";
import { useApp } from "../context/AppContext";
import { PROGRAMS, DICTIONARY } from "../data";
import { Program } from "../types";

export const Programs: React.FC = () => {
  const { language, openDonationModal } = useApp();
  const dict = DICTIONARY[language];

  const [activeCategory, setActiveCategory] = useState<"all" | "water" | "education" | "food" | "general">("all");
  const [selectedProgram, setSelectedProgram] = useState<Program | null>(null);

  // Filter cards
  const filteredPrograms = PROGRAMS.filter(p => activeCategory === "all" || p.category === activeCategory);

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "water":
        return <Droplet className="w-5 h-5 text-[#0A4D92]" />;
      case "education":
        return <BookOpen className="w-5 h-5 text-[#2E7D32]" />;
      case "food":
        return <Heart className="w-5 h-5 text-[#C5A028]" />;
      default:
        return <Sparkles className="w-5 h-5 text-[#C5A028]" />;
    }
  };

  const categories = [
    { key: "all", labelEn: "All Focus Areas", labelSw: "Shughuli Zote" },
    { key: "water", labelEn: "Water Safety", labelSw: "Maji Safi" },
    { key: "education", labelEn: "Education support", labelSw: "Elimu & Shule" },
    { key: "food", labelEn: "Food Logistics", labelSw: "Chakula na Lishe" },
    { key: "general", labelEn: "Crisis Relief", labelSw: "Misaada ya Dharura" },
  ];

  return (
    <section className="py-24 bg-gradient-to-b from-slate-50 via-white to-slate-50 dark:from-slate-900 dark:via-slate-950 dark:to-slate-900 transition-colors duration-300 scroll-mt-20" id="programs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 dark:bg-emerald-900/30 text-emerald-800 dark:text-emerald-300 font-sans text-[10px] font-black uppercase tracking-wider mb-3"
          >
            <Filter className="w-4 h-4" />
            <span>{language === "en" ? "Interactive Focus Portal" : "Tovuti ya Programu Zetu"}</span>
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-h2 text-3xl sm:text-4xl text-slate-900 dark:text-white uppercase font-black"
          >
            {dict.programsTitle}
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="font-sans text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-3 font-semibold"
          >
            {dict.programsSubtitle}
          </motion.p>
        </div>

        {/* Filter categories buttons */}
        <div className="flex flex-wrap justify-center gap-2 mb-10 select-none">
          {categories.map((cat) => (
            <button
              key={cat.key}
              onClick={() => setActiveCategory(cat.key as any)}
              className={`px-4 py-2 rounded-xl text-xs font-sans font-black uppercase tracking-wider transition-all duration-200 cursor-pointer focus:outline-none ${
                activeCategory === cat.key
                  ? "bg-[#2E7D32] text-white shadow-md scale-103"
                  : "bg-white/70 dark:bg-slate-800 border border-slate-100 dark:border-slate-850 text-slate-600 dark:text-slate-355 hover:bg-slate-100 dark:hover:bg-slate-750"
              }`}
            >
              {language === "en" ? cat.labelEn : cat.labelSw}
            </button>
          ))}
        </div>

        {/* Programs Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          id="programs-grid"
        >
          <AnimatePresence mode="popLayout">
            {filteredPrograms.map((prog) => {
              const title = language === "en" ? prog.titleEn : prog.titleSw;
              const desc = language === "en" ? prog.descEn : prog.descSw;
              const link = language === "en" ? prog.linkTextEn : prog.linkTextSw;

              return (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  key={prog.id}
                  whileHover={{ y: -8 }}
                  className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 shadow-lg overflow-hidden flex flex-col hover:shadow-2xl transition-all duration-300"
                  id={`program-card-${prog.id}`}
                >
                  {/* Photo area */}
                  <div className="relative h-56 sm:h-60 overflow-hidden bg-slate-300">
                    <img
                      src={prog.image}
                      alt={title}
                      className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                      referrerPolicy="no-referrer"
                    />
                    
                    {/* Dark gradient blur inside thumbnail */}
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent opacity-60" />

                    {/* Tag badge with appropriate icon */}
                    <div className="absolute bottom-4 left-4 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md px-3 py-1.5 rounded-xl flex items-center gap-1.5 shadow-md">
                      {getCategoryIcon(prog.category)}
                      <span className="font-sans text-[10px] font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                        {prog.category}
                      </span>
                    </div>
                  </div>

                  {/* Body Content */}
                  <div className="p-6 md:p-8 flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-2">
                      <h3 className="font-h2 text-lg sm:text-xl font-bold text-slate-900 dark:text-white uppercase leading-tight">
                        {title}
                      </h3>
                      <p className="font-sans text-xs text-slate-550 dark:text-slate-350 line-clamp-4 leading-relaxed font-semibold">
                        {desc}
                      </p>
                    </div>

                    {/* Secondary detailed click button */}
                    <button
                      onClick={() => setSelectedProgram(prog)}
                      className="inline-flex items-center gap-1.5 text-[#0A4D92] dark:text-[#C5A028] font-sans text-xs font-black uppercase tracking-wider hover:underline group cursor-pointer text-left focus:outline-none"
                    >
                      {link}
                      <span className="transform group-hover:translate-x-1 transition-transform">
                        &rarr;
                      </span>
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Program details modal popover */}
      <AnimatePresence>
        {selectedProgram && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProgram(null)}
              className="absolute inset-0 bg-black/80 backdrop-blur-md"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative w-full max-w-2xl bg-white dark:bg-slate-900 rounded-3xl overflow-hidden shadow-2xl z-10 border border-slate-100 dark:border-slate-800"
              id="program-details-modal"
            >
              <button
                onClick={() => setSelectedProgram(null)}
                className="absolute top-4 right-4 bg-black/50 hover:bg-black/80 text-white p-2 rounded-full transition-colors z-20 focus:outline-none"
                aria-label="Close details"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="h-64 sm:h-72 bg-slate-300 relative">
                <img
                  src={selectedProgram.image}
                  alt={language === "en" ? selectedProgram.titleEn : selectedProgram.titleSw}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent opacity-80" />
                <div className="absolute bottom-6 left-6 text-white pr-10">
                  <span className="inline-block px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider bg-[#2E7D32] rounded-lg mb-2 shadow-sm">
                    {selectedProgram.category}
                  </span>
                  <h4 className="font-h1 text-xl sm:text-2xl uppercase tracking-wider">
                    {language === "en" ? selectedProgram.titleEn : selectedProgram.titleSw}
                  </h4>
                </div>
              </div>

              <div className="p-6 sm:p-8 space-y-6">
                <p className="font-sans text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed font-semibold">
                  {language === "en" ? selectedProgram.descEn : selectedProgram.descSw}
                </p>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-800">
                  <div>
                    <span className="font-sans text-[10px] uppercase tracking-wider text-slate-400 dark:text-slate-500 font-bold block">
                      {language === "en" ? "Immediate Funding Goal" : "Lengo la Haraka la Bajeti"}
                    </span>
                    <span className="font-sans text-xs text-[#2E7D32] font-black uppercase mt-1 block">
                      {language === "en" ? "Direct ground commitment" : "Msaada wa moja kwa moja"}
                    </span>
                  </div>

                  <button
                    onClick={() => {
                      setSelectedProgram(null);
                      openDonationModal();
                    }}
                    className="px-5 py-3 bg-[#C5A028] text-white font-sans text-xs font-black uppercase tracking-wider rounded-xl hover:shadow-lg active:scale-95 transition cursor-pointer btn-pulse"
                  >
                    {dict.donateNow}
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
