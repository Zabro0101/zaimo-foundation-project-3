import React from "react";
import { motion } from "motion/react";
import { Droplet, HeartHandshake, Gift, Sparkles, ArrowDown } from "lucide-react";
import { useApp } from "../context/AppContext";
import { DICTIONARY, STATISTICS } from "../data";

export const Hero: React.FC = () => {
  const { language, openDonationModal } = useApp();
  const dict = DICTIONARY[language];

  // Map icon strings to Lucide icon components
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case "Droplet":
        return <Droplet className="w-7 h-7 text-sky-400" />;
      case "Gift":
        return <Gift className="w-7 h-7 text-yellow-400" />;
      case "HeartHandshake":
        return <HeartHandshake className="w-7 h-7 text-emerald-400" />;
      default:
        return <Sparkles className="w-7 h-7 text-amber-400" />;
    }
  };

  return (
    <section className="relative min-h-[92vh] flex flex-col justify-center bg-slate-950 text-white overflow-hidden" id="hero-section">
      {/* Background with Rural Tanzania humanitarian documentary visual */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1542810634-71277d95dcbb?q=80&w=1600"
          alt="Rural Tanzanian family and village gathering"
          className="w-full h-full object-cover object-center opacity-45 scale-105 filter brightness-95"
          referrerPolicy="no-referrer"
        />
        {/* Multilayered color gradient overlay for pristine reading safety */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/85 to-[#0A4D92]/30" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 flex-1 flex flex-col justify-center">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Main Hero Copy - 7 Columns */}
          <div className="lg:col-span-7 space-y-6">
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#2E7D32]/25 border border-[#2E7D32]/50 text-emerald-300 font-sans text-xs font-black uppercase tracking-wider glow-green"
            >
              <Sparkles className="w-3.5 h-3.5 animate-spin" />
              <span>{language === "en" ? "Zaimo Foundation NGO Tanzania" : "Taasisi ya Zaimo Tanzania"}</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, x: -35 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="font-h1 text-4xl sm:text-5xl lg:text-6xl text-white tracking-tight leading-none font-black uppercase"
            >
              {dict.tagline}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="font-sans text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl font-medium"
            >
              {dict.subtitle}
            </motion.p>

            {/* Premium CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4 pt-3"
            >
              <button
                onClick={openDonationModal}
                className="px-8 py-4 font-sans font-black text-xs uppercase tracking-wider text-white bg-[#C5A028] rounded-xl btn-pulse shadow-md transform hover:-translate-y-1 hover:shadow-xl active:scale-95 transition-all duration-300 cursor-pointer"
                id="hero-donate-btn"
              >
                {dict.donateNow}
              </button>
              <a
                href="#programs"
                className="px-8 py-4 font-sans font-black text-xs uppercase tracking-wider text-center text-white border border-white/20 hover:border-white bg-white/5 hover:bg-white/10 rounded-xl transform hover:-translate-y-1 transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer"
                id="hero-explore-btn"
              >
                {dict.exploreWork}
                <ArrowDown className="w-4 h-4 animate-bounce" />
              </a>
            </motion.div>
          </div>

          {/* Quick Informational / Video Teaser Card - 5 Columns */}
          <div className="lg:col-span-5 flex justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="w-full max-w-md bg-white/10 dark:bg-slate-900/40 backdrop-blur-md rounded-3xl p-6 border border-white/10 dark:border-slate-800 shadow-2xl relative glow-blue"
              id="hero-action-card"
            >
              <h3 className="font-sans font-bold text-xs text-[#C5A028] uppercase tracking-widest mb-2 flex items-center gap-1">
                <HeartHandshake className="w-4 h-4" />
                {language === "en" ? "Immediate Urgent Relief Needed" : "Msaada Haraka Unahitajika"}
              </h3>
              <p className="font-sans text-xs text-slate-200 leading-relaxed mb-4">
                {language === "en" ? (
                  "Severe flood displacement and waterborne threats require immediate, coordinated ground operations across the Coast and Pemba."
                ) : (
                  "Kupotea kwa makazi kwa sababu ya mafuriko na milipuko ya magonjwa ya dharura inahitaji majibu ya haraka mkoani Pwani na Pemba."
                )}
              </p>

              {/* Instant Donation Shortcut Options */}
              <div className="space-y-2">
                {[
                  { en: "$15 / TZS 40,000 provides educational packs for 3 kids", sw: "TZS 40,000 inatunuku paket ya vifaa vya shule" },
                  { en: "$50 / TZS 135,000 gives 1 month family food hamper", sw: "TZS 135,000 inalisha familia moja kwa mwezi mmoja" },
                  { en: "$300 / TZS 820,000 builds 1% sharing deep well access", sw: "TZS 820,000 inachangia ujenzi wa kisima cha maji" },
                ].map((tier, idx) => (
                  <button
                    key={idx}
                    onClick={openDonationModal}
                    className="w-full p-2.5 rounded-xl bg-white/5 hover:bg-white/15 dark:hover:bg-slate-850 border border-white/5 hover:border-white/25 flex justify-between items-center text-left focus:outline-none transition group cursor-pointer text-xs"
                  >
                    <span className="font-sans text-slate-200 group-hover:text-white font-medium leading-tight">
                      {language === "en" ? tier.en : tier.sw}
                    </span>
                    <span className="font-sans font-bold text-[10px] uppercase text-[#C5A028] shrink-0 select-none ml-2">
                      {dict.donateNow} &rarr;
                    </span>
                  </button>
                ))}
              </div>
            </motion.div>
          </div>
        </div>

        {/* Animated Statistics Row */}
        <div className="mt-16 border-t border-white/10 pt-10 grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-4 select-none">
          {STATISTICS.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              whileHover={{ scale: 1.05 }}
              className="flex flex-col items-center text-center p-4 rounded-2xl bg-white/5 hover:bg-white/10 dark:bg-slate-900/20 shadow-md border border-white/5 hover:border-emerald-500/30 transition-all duration-300 cursor-pointer"
              id={`stat-box-${index}`}
            >
              <div className="bg-slate-900/60 p-3 rounded-full mb-3 shadow-inner">
                {getIcon(item.icon)}
              </div>
              <span className="font-h1 text-2xl sm:text-3xl font-black text-[#C5A028] drop-shadow-md">
                {item.value}
              </span>
              <span className="font-sans text-xs text-slate-300 font-bold uppercase tracking-wider mt-1.5">
                {language === "en" ? item.labelEn : item.labelSw}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
