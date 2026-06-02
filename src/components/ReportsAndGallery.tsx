import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Image, FileText, Download, Eye, ExternalLink, X, ArrowLeft, ArrowRight, CornerRightDown } from "lucide-react";
import { useApp } from "../context/AppContext";
import { GALLERY, ANNUAL_REPORTS, DICTIONARY } from "../data";

export const ReportsAndGallery: React.FC = () => {
  const { language, triggerToast } = useApp();
  const dict = DICTIONARY[language];

  // Gallery slider / Lightbox state
  const [selectedImageIdx, setSelectedImageIdx] = useState<number | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>("all");

  // Filtering images
  const filteredGallery = GALLERY.filter(
    (item) => activeCategory === "all" || item.category === activeCategory
  );

  const categories = [
    { key: "all", labelEn: "All Highlights", labelSw: "Zote" },
    { key: "water", labelEn: "Water Projects", labelSw: "Visima" },
    { key: "food", labelEn: "Food Distribution", labelSw: "Chakula" },
    { key: "education", labelEn: "STEM Education", labelSw: "Elimu" },
    { key: "emergency", labelEn: "Crisis Relief", labelSw: "Dharura" },
  ];

  const handlePrevImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedImageIdx === null) return;
    const prevIdx = selectedImageIdx === 0 ? filteredGallery.length - 1 : selectedImageIdx - 1;
    setSelectedImageIdx(prevIdx);
  };

  const handleNextImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedImageIdx === null) return;
    const nextIdx = selectedImageIdx === filteredGallery.length - 1 ? 0 : selectedImageIdx + 1;
    setSelectedImageIdx(nextIdx);
  };

  const handleDownload = (reportTitle: string) => {
    // Generate mock trigger download successfully
    triggerToast(language === "en" ? `Downloading indeed: ${reportTitle}` : `Kupakua kwa kweli: ${reportTitle}`);
  };

  return (
    <section className="py-24 bg-white dark:bg-slate-950 transition-colors duration-300 scroll-mt-20" id="gallery">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24">
        
        {/* Gallery Panel */}
        <div className="space-y-12">
          
          {/* Gallery Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#2E7D32]/10 dark:bg-[#2E7D32]/20 text-[#2E7D32] font-sans text-[10px] font-black uppercase tracking-wider mb-2">
                <Image className="w-3.5 h-3.5" />
                <span>{language === "en" ? "Interactive Photo Grid" : "Ushahidi wa Picha"}</span>
              </span>
              <h2 className="font-h2 text-3xl sm:text-4xl text-slate-900 dark:text-white uppercase font-black tracking-wide leading-none">
                {dict.galleryTitle}
              </h2>
              <p className="font-sans text-xs sm:text-sm text-slate-550 dark:text-slate-400 mt-2 font-semibold">
                {dict.gallerySubtitle}
              </p>
            </div>

            {/* Filter buttons */}
            <div className="flex flex-wrap gap-1.5 select-none shrink-0" id="gallery-categories-container">
              {categories.map((cat) => (
                <button
                  key={cat.key}
                  onClick={() => setActiveCategory(cat.key)}
                  className={`px-3 py-1.5 rounded-lg text-[10px] font-sans font-black uppercase tracking-wider transition cursor-pointer focus:outline-none ${
                    activeCategory === cat.key
                      ? "bg-gradient-to-r from-[#0A4D92] to-[#2E7D32] text-white shadow-sm"
                      : "bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-100"
                  }`}
                >
                  {language === "en" ? cat.labelEn : cat.labelSw}
                </button>
              ))}
            </div>
          </div>

          {/* Masonry-like Photo Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6" id="gallery-grid">
            <AnimatePresence mode="popLayout">
              {filteredGallery.map((item, index) => {
                const caption = language === "en" ? item.captionEn : item.captionSw;

                return (
                  <motion.div
                    key={item.id}
                    layout
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.3 }}
                    whileHover={{ scale: 1.02 }}
                    onClick={() => setSelectedImageIdx(index)}
                    className="relative rounded-2xl overflow-hidden aspect-[4/3] cursor-pointer shadow-md group border border-slate-100 dark:border-slate-850"
                  >
                    <img
                      src={item.image}
                      alt={caption}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      referrerPolicy="no-referrer"
                    />

                    {/* Overlay description layer on hover */}
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-5 select-none" id={`gallery-item-${item.id}`}>
                      <span className="text-[10px] uppercase font-bold text-yellow-300 tracking-widest block mb-1">
                        {item.category}
                      </span>
                      <p className="text-white font-sans text-xs leading-relaxed font-bold">
                        {caption}
                      </p>
                      
                      {/* Interactive Zoom eye icon */}
                      <div className="absolute top-4 right-4 bg-white/20 p-2 rounded-full backdrop-blur-md">
                        <Eye className="w-4 h-4 text-white" />
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        </div>

        {/* Annual Reports Segment */}
        <div className="p-8 sm:p-12 rounded-3xl bg-slate-50 dark:bg-slate-900/60 border border-slate-100 dark:border-slate-800 flex flex-col lg:flex-row items-center justify-between gap-12" id="reports-downloads-panel">
          
          {/* Information Details */}
          <div className="space-y-4 max-w-xl">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#C5A028]/10 dark:bg-[#C5A028]/25 text-[#C5A028] dark:text-[#C5A028] font-sans text-[10px] font-black uppercase tracking-wider mb-1">
              <FileText className="w-3.5 h-3.5 animate-pulse" />
              <span>{language === "en" ? "Transparency & Stewardship" : "Uwazi na Uaminifu"}</span>
            </span>
            <h3 className="font-h2 text-2xl uppercase font-black text-slate-900 dark:text-white tracking-wide">
              {dict.annualReports}
            </h3>
            <p className="font-sans text-xs text-slate-550 dark:text-slate-400 leading-relaxed font-semibold">
              {language === "en" ? (
                "At Zaimo Foundation, we value every donation with strict fiduciary standards. Double-audited results, operational logs, and field breakdowns are filed transparently for public inspection."
              ) : (
                "Katika Taasisi ya Zaimo, tunathamini kila mchango kwa viwango vikali vya uwajibikaji. Ripoti zote za kifedha, ukaguzi wa mara mbili, na rasilimali zimewekwa wazi."
              )}
            </p>
          </div>

          {/* Download cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full lg:max-w-2xl">
            {ANNUAL_REPORTS.map((rep) => (
             <div
                key={rep.year}
                onClick={() => handleDownload(rep.titleEn)}
                className="group cursor-pointer p-5 rounded-2xl bg-white dark:bg-slate-950 border border-slate-150 dark:border-slate-800 shadow-sm hover:shadow-md hover:border-[#0A4D92]/30 transition flex flex-col justify-between space-y-4"
                id={`report-download-${rep.year}`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-h1 text-xl font-black text-[#0A4D92] dark:text-blue-400">
                      {rep.year}
                    </span>
                    <span className="font-sans text-[9px] font-bold bg-slate-100 dark:bg-slate-850 px-2 py-0.5 rounded text-slate-500 dark:text-slate-400">
                      {rep.size}
                    </span>
                  </div>
                  <h4 className="font-sans font-extrabold text-xs text-slate-850 dark:text-slate-205 mt-2 line-clamp-2 leading-tight uppercase group-hover:text-[#0A4D92] transition-colors">
                    {language === "en" ? rep.titleEn : rep.titleSw}
                  </h4>
                  <p className="font-sans text-[10px] text-slate-400 dark:text-slate-500 leading-relaxed mt-2.5 font-semibold">
                    {language === "en" ? rep.highlightsEn : rep.highlightsSw}
                  </p>
                </div>

                <button className="w-full py-2 bg-slate-50 dark:bg-slate-900 group-hover:bg-[#2E7D32] group-hover:text-white dark:group-hover:bg-[#2E7D32] font-sans text-[10px] font-black uppercase text-slate-700 dark:text-slate-300 tracking-wider rounded-xl transition flex items-center justify-center gap-1.5 focus:outline-none">
                  <Download className="w-3.5 h-3.5 animate-bounce" />
                  {dict.downloadPDF}
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Lightbox full-screen modal */}
      <AnimatePresence>
        {selectedImageIdx !== null && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4" id="gallery-lightbox">
            {/* Backdrop layer */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedImageIdx(null)}
              className="absolute inset-0 bg-black/95 backdrop-blur-md"
            />

            {/* Slider frame */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative w-full max-w-4xl z-10 space-y-4 text-center select-none"
            >
              {/* Close icon overlay */}
              <button
                onClick={() => setSelectedImageIdx(null)}
                className="absolute top-4 right-4 bg-black/50 hover:bg-black/90 text-white p-2.5 rounded-full z-20 focus:outline-none focus:ring-1 focus:ring-white/55"
                title="Close"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Navigation Left */}
              <button
                onClick={handlePrevImage}
                className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/90 text-white p-3 rounded-full z-20 focus:outline-none"
                title="Previous highlighted"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>

              {/* Navigation Right */}
              <button
                onClick={handleNextImage}
                className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/90 text-white p-3 rounded-full z-20 focus:outline-none"
                title="Next highlighted"
              >
                <ArrowRight className="w-5 h-5" />
              </button>

              <div className="aspect-[4/3] w-full max-h-[75vh] rounded-2xl overflow-hidden bg-slate-900 relative border border-white/5">
                <img
                  src={filteredGallery[selectedImageIdx].image}
                  alt={language === "en" ? filteredGallery[selectedImageIdx].captionEn : filteredGallery[selectedImageIdx].captionSw}
                  className="w-full h-full object-contain pointer-events-none"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Caption Overlay */}
              <div className="bg-slate-900/80 backdrop-blur-md p-4 rounded-xl border border-white/5 inline-block max-w-2xl shadow-xl select-text">
                <span className="block text-[10px] uppercase font-bold text-yellow-350 tracking-wider mb-1">
                  {language === "en" ? "Tanzania Operations Gallery" : "Hifadhi ya Kazi Tanzania"}
                </span>
                <p className="font-sans text-xs text-white uppercase font-bold tracking-wide">
                  {language === "en" ? filteredGallery[selectedImageIdx].captionEn : filteredGallery[selectedImageIdx].captionSw}
                </p>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
