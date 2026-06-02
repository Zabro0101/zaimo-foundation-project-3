import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Map, MapPin, Landmark, ExternalLink, ShieldCheck } from "lucide-react";
import { useApp } from "../context/AppContext";
import { MAP_LOCATIONS, DICTIONARY } from "../data";
import { MapLocation } from "../types";

export const TanzaniaMap: React.FC = () => {
  const { language } = useApp();
  const dict = DICTIONARY[language];

  // Currently highlighted map target
  const [selectedLoc, setSelectedLoc] = useState<MapLocation>(MAP_LOCATIONS[0]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return {
          bg: "bg-[#2E7D32]",
          ring: "ring-emerald-400",
          text: "text-[#2E7D32] dark:text-[#2E7D32]",
        };
      case "active":
        return {
          bg: "bg-[#0A4D92]",
          ring: "ring-blue-400",
          text: "text-[#0A4D92] dark:text-sky-400",
        };
      default:
        return {
          bg: "bg-[#C5A028]",
          ring: "ring-amber-400",
          text: "text-[#C5A028] dark:text-[#C5A028]",
        };
    }
  };

  return (
    <section className="py-24 bg-slate-50 dark:bg-slate-900 transition-colors duration-300 scroll-mt-20" id="map">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0A4D92]/10 dark:bg-[#0A4D92]/25 text-[#0A4D92] dark:text-[#C5A028] font-sans text-[10px] font-black uppercase tracking-wider mb-2"
          >
            <Map className="w-3.5 h-3.5" />
            <span>{language === "en" ? "Interactive GIS Insights" : "Ramani wezeshi ya Miradi"}</span>
          </motion.div>
          <h2 className="font-h2 text-3xl sm:text-4xl text-slate-900 dark:text-white uppercase font-black">
            {dict.interactiveMap}
          </h2>
          <p className="font-sans text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-2 font-semibold">
            {dict.mapSubtitle}
          </p>
        </div>

        {/* Double Column Map Framework */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Column 1: Custom Stylized Tanzania Map SVG (7 Columns) */}
          <div className="lg:col-span-7 bg-white dark:bg-slate-950 rounded-3xl p-6 sm:p-10 border border-slate-100 dark:border-slate-800 shadow-xl relative min-h-[400px]">
            <div className="absolute top-4 left-4 bg-slate-50 dark:bg-slate-900 p-3 rounded-2xl border border-slate-100 dark:border-slate-800 pointer-events-none z-10 hidden sm:block">
              <span className="font-sans text-[10px] uppercase font-bold text-slate-405 block">
                {language === "en" ? "Map Legend:" : "Kielelezo na Alama:"}
              </span>
              <div className="space-y-1 mt-1.5 flex flex-col">
                <span className="font-sans text-[9px] text-slate-600 dark:text-slate-300 flex items-center gap-1.5 font-bold">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#2E7D32] block" />
                  {language === "en" ? "Completed Wells & Relief" : "Vilivyokamilika & Misaada"}
                </span>
                <span className="font-sans text-[9px] text-slate-600 dark:text-slate-300 flex items-center gap-1.5 font-bold">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#0A4D92] block" />
                  {language === "en" ? "Active Program/STEM" : "Miradi Endelevu / STEM"}
                </span>
                <span className="font-sans text-[9px] text-slate-600 dark:text-slate-300 flex items-center gap-1.5 font-bold">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#C5A028] block" />
                  {language === "en" ? "Planned for 2025" : "Mipango ya Mwaka 2025"}
                </span>
              </div>
            </div>

            {/* Stylized Tanzania SVG Map */}
            <div className="relative w-full max-w-lg mx-auto aspect-[1.1/1]" id="tanzania-svg-wrapper">
              <svg
                viewBox="0 0 500 450"
                className="w-full h-full text-slate-200 dark:text-slate-800 fill-current opacity-85 transition-colors"
                aria-label="Stylized Tanzania Map Silhouette"
              >
                {/* Simplified border outline paths representing United Republic of Tanzania */}
                <path
                  d="M140,50 L195,35 L280,10 L345,15 L360,50 L420,80 L445,110 L440,150 L455,180 L445,220 L440,260 L450,290 L435,320 L420,380 L395,430 L350,420 L270,390 L210,360 L180,310 L150,300 L115,310 L60,300 L50,260 L40,210 L30,160 L50,130 L70,120 L95,75 Z"
                  className="fill-slate-100 dark:fill-slate-900 stroke-slate-200 dark:stroke-slate-800"
                  strokeWidth="3.5"
                />
                
                {/* Visualizing Lake Malawi / Lake Victoria borders in simple cyan outlines */}
                <path
                  d="M190,10 C140,-5 80,30 110,65 Z"
                  className="fill-blue-50/40 dark:fill-sky-950/20 stroke-blue-100 dark:stroke-sky-900/40"
                  strokeWidth="2"
                />
                <path
                  d="M40,170 C20,200 15,250 45,280 C60,250 60,190 40,170 Z"
                  className="fill-blue-50/40 dark:fill-sky-950/20 stroke-blue-105 dark:stroke-sky-900/40"
                  strokeWidth="2"
                />
              </svg>

              {/* Glowing interactable location nodes layered on absolute points */}
              {MAP_LOCATIONS.map((loc) => {
                const colors = getStatusColor(loc.status);
                const isSelected = selectedLoc.id === loc.id;

                return (
                  <button
                    key={loc.id}
                    onClick={() => setSelectedLoc(loc)}
                    className="absolute -translate-x-1/2 -translate-y-1/2 group focus:outline-none"
                    style={{ left: `${loc.x}%`, top: `${loc.y}%` }}
                    id={`map-pin-${loc.id}`}
                  >
                    <span className="relative flex h-5 w-5 items-center justify-center">
                      <span className={`animate-ping absolute inline-flex h-full w-full rounded-full ${colors.bg} opacity-75`} />
                      <span className={`relative inline-flex rounded-full h-3.5 w-3.5 ${colors.bg} ring-2 ring-white shadow-md transition-transform duration-305 ${isSelected ? "scale-140" : "group-hover:scale-120"}`} />
                    </span>
                    
                    {/* Tiny inline tag label */}
                    <span className={`absolute top-6 left-1/2 -translate-x-1/2 font-sans text-[10px] font-black uppercase tracking-wider backdrop-blur-md px-2 py-0.5 rounded-lg border shadow-sm transition-colors ${
                      isSelected
                        ? "bg-[#0A4D92] text-white border-blue-400"
                        : "bg-white/80 dark:bg-slate-900/80 text-slate-800 dark:text-slate-300 border-slate-100 dark:border-slate-800 group-hover:bg-slate-100"
                    }`}>
                      {loc.name}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Column 2: Dashboard/Project details for selected region (5 Columns) */}
          <div className="lg:col-span-5 flex flex-col justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedLoc.id}
                initial={{ opacity: 0, x: 25 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -25 }}
                transition={{ duration: 0.3 }}
                className="bg-white dark:bg-slate-950 p-6 sm:p-8 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-xl space-y-6 flex flex-col justify-between"
                id="map-details-card"
              >
                <div className="space-y-4">
                  
                  {/* Status Indicator Bar */}
                  <div className="flex items-center justify-between">
                    <span className="font-sans text-[10px] uppercase font-bold text-slate-400 tracking-wider flex items-center gap-1">
                      <MapPin className="w-4 h-4 text-[#2E7D32]" />
                      {language === "en" ? "Selected Territory" : "Mkoa Uliochaguliwa"}
                    </span>
                    
                    <span className={`p-1 px-3 text-[9px] font-black uppercase tracking-wider rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-105 dark:border-slate-800 ${getStatusColor(selectedLoc.status).text}`}>
                      {selectedLoc.status}
                    </span>
                  </div>

                  {/* Territory Title */}
                  <h3 className="font-h2 text-2xl uppercase font-black text-slate-900 dark:text-white tracking-wide flex items-center gap-2">
                    <Landmark className="w-6 h-6 text-[#0A4D92]" />
                    {selectedLoc.name}
                  </h3>

                  <hr className="border-slate-100 dark:border-slate-800" />

                  {/* Active Projects Bullets */}
                  <div>
                    <h4 className="font-sans font-bold text-slate-950 dark:text-slate-205 text-xs uppercase tracking-widest mb-3">
                      {language === "en" ? "Action Achievements:" : "Miradi yetu mkoani hapa:"}
                    </h4>
                    <ul className="space-y-2.5">
                      {(language === "en" ? selectedLoc.projectsEn : selectedLoc.projectsSw).map((project, idx) => (
                        <li key={idx} className="flex items-start gap-2.5 font-sans text-xs text-slate-700 dark:text-slate-300 font-semibold leading-relaxed">
                          <span className="p-1 rounded-md bg-[#eef8fe] dark:bg-[#112d4d] text-[#0A4D92] shrink-0 select-none">
                            <ShieldCheck className="w-3.5 h-3.5" />
                          </span>
                          <span>{project}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Bottom decorative call to action */}
                <div className="p-4 bg-emerald-50/40 dark:bg-emerald-950/10 border border-emerald-100 dark:border-emerald-900/30 rounded-2xl flex items-center justify-between gap-3 pt-3 mt-4">
                  <span className="font-sans text-[10px] text-slate-500 dark:text-slate-400 font-medium">
                    {language === "en" ? "Want to expand projects here?" : "Je, ungependa kupanua miradi hapa?"}
                  </span>
                  <a
                    href="#volunteer-section"
                    className="flex items-center gap-1 font-sans text-[10px] font-black uppercase tracking-wider text-[#2E7D32] hover:underline"
                  >
                    <span>{language === "en" ? "Apply" : "Omba"}</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};
