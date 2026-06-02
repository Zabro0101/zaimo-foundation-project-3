import React from "react";
import { motion } from "motion/react";
import { Target, Eye, BookOpen, Droplet, Heart, ShieldAlert, Check } from "lucide-react";
import { useApp } from "../context/AppContext";
import { DICTIONARY } from "../data";

export const MissionVision: React.FC = () => {
  const { language } = useApp();
  const dict = DICTIONARY[language];

  // Pillar details for attractive mini-cards
  const pillars = [
    {
      icon: <Droplet className="w-5 h-5 text-sky-500" />,
      titleEn: "Clean Water Wells",
      titleSw: "Kisima cha Maji Safi",
      descEn: "Engineered deep community water wells providing safe flow.",
      descSw: "Mifumo ya kisima kirefu kutoa huduma safi na salama."
    },
    {
      icon: <BookOpen className="w-5 h-5 text-[#2E7D32]" />,
      titleEn: "Madrasa & STEM Education",
      titleSw: "Madrasa & Elimu ya STEM",
      descEn: "Renovating learning centres, sanitation upgrades, and sponsorships.",
      descSw: "Kukarabati shule na kutoa ufadhili wa masomo ya STEM."
    },
    {
      icon: <Heart className="w-5 h-5 text-[#C5A028]" />,
      titleEn: "Dignified Relief & Food",
      titleSw: "Chakula na Misaada",
      descEn: "Ramadan food campaigns and annual organic distribution.",
      descSw: "Kusambaza vikapu vya chakula wakati wa Ramadhani na Qurban."
    },
    {
      icon: <ShieldAlert className="w-5 h-5 text-red-500" />,
      titleEn: "Fast Emergency Response",
      titleSw: "Msaada wa Dharura",
      descEn: "Aiding families post cyclone, floods, and natural disasters.",
      descSw: "Kusaidia kaya baada ya majanga ya vimbunga na mafuriko."
    }
  ];

  return (
    <section className="py-24 bg-white dark:bg-slate-950 transition-colors duration-300 scroll-mt-12" id="about">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Grid: Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Mission & Vision text column - 7 Columns */}
          <div className="lg:col-span-7 space-y-10">
            
            {/* Mission Section */}
            <motion.div
              initial={{ opacity: 0, x: -35 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="space-y-4"
              id="mission-box"
            >
              <div className="flex items-center gap-3">
                <div className="p-3 bg-[#0A4D92]/10 dark:bg-[#0A4D92]/30 text-[#0A4D92] rounded-2xl shadow-inner">
                  <Target className="w-6 h-6" />
                </div>
                <h3 className="font-h2 text-2xl uppercase font-black text-slate-900 dark:text-white tracking-wide">
                  {dict.missionTitle}
                </h3>
              </div>
              <p className="font-sans text-xs sm:text-sm text-slate-700 dark:text-slate-350 leading-relaxed font-semibold pl-1">
                {language === "en" ? (
                  "Our mission is to expand access to clean and safe water, support education for youth from low-income families, improve madrasas and Islamic learning environments, provide food assistance to vulnerable households, and respond to disasters with fast and effective relief."
                ) : (
                  "Dhumuni letu ni kupanua upatikanaji wa maji safi na salama, kusaidia elimu kwa vijana kutoka familia zenye kipato cha chini, kuboresha mazingira ya shule za madrasa na elimu ya Kiislamu, kutoa msaada wa chakula kwa kaya zilizo katika mazingira magumu, na kukabiliana na majanga kwa msaada wa haraka na thabiti."
                )}
              </p>
            </motion.div>

            {/* Vision Section */}
            <motion.div
              initial={{ opacity: 0, x: -35 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="space-y-4"
              id="vision-box"
            >
              <div className="flex items-center gap-3">
                <div className="p-3 bg-[#2E7D32]/10 dark:bg-[#2E7D32]/30 text-[#2E7D32] rounded-2xl shadow-inner">
                  <Eye className="w-6 h-6" />
                </div>
                <h3 className="font-h2 text-2xl uppercase font-black text-slate-900 dark:text-white tracking-wide">
                  {dict.visionTitle}
                </h3>
              </div>
              <p className="font-sans text-xs sm:text-sm text-slate-700 dark:text-slate-350 leading-relaxed font-semibold pl-1">
                {language === "en" ? (
                  "A community where every family has clean water, education opportunities, and food security, living in dignity and with hope for the future."
                ) : (
                  "Jamii ambayo kila familia ina maji safi, fursa za elimu, na usalama wa chakula, wakiishi kwa heshima na misingi ya matumaini thabiti kwa siku zijazo."
                )}
              </p>
            </motion.div>
          </div>

          {/* Decorative Action Cards - 5 Columns */}
          <div className="lg:col-span-5 space-y-4">
            <h4 className="font-sans font-bold text-[#2E7D32] text-xs uppercase tracking-widest pl-1">
              {language === "en" ? "Key Humanitarian Pillars" : "Misingi Kuu ya Kazi Yetu"}
            </h4>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {pillars.map((pillar, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  whileHover={{ y: -4, scale: 1.02 }}
                  className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800 shadow-sm transition-all"
                  id={`pillar-card-${idx}`}
                >
                  <div className="p-2 w-fit bg-white dark:bg-slate-800 rounded-xl shadow-inner mb-3">
                    {pillar.icon}
                  </div>
                  <h5 className="font-sans font-bold text-slate-900 dark:text-white text-xs uppercase tracking-wider">
                    {language === "en" ? pillar.titleEn : pillar.titleSw}
                  </h5>
                  <p className="font-sans text-[10px] text-slate-500 dark:text-slate-400 leading-relaxed mt-1">
                    {language === "en" ? pillar.descEn : pillar.descSw}
                  </p>
                </motion.div>
              ))}
            </div>

            {/* Quick check statistics overlay banner */}
            <div className="p-4 bg-gradient-to-r from-[#2E7D32]/10 via-[#C5A028]/5 to-white/0 dark:from-[#2E7D32]/20 border-l-4 border-[#2E7D32] rounded-r-xl">
              <span className="font-sans text-[10px] font-black uppercase text-[#2E7D32] dark:text-[#C5A028] tracking-wider block">
                {language === "en" ? "100% Voluntary Ground Action" : "Shughuli Zote ni za Kujitolea"}
              </span>
              <p className="font-sans text-[11px] text-slate-600 dark:text-slate-350 leading-relaxed mt-1">
                {language === "en" ? (
                  "We have zero administrative middleman fees. Funds are directly wired to DTB bank accounts in Tanga."
                ) : (
                  "Hatuna gharama za kati za kiutawala. Fedha zote zinatumwa moja kwa moja kwenye akaunti ya benki ya DTB Tanga."
                )}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
