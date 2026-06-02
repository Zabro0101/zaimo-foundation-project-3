import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Play, X, Compass, Award } from "lucide-react";
import { useApp } from "../context/AppContext";
import { DICTIONARY } from "../data";

export const VideoSection: React.FC = () => {
  const { language } = useApp();
  const [isPlaying, setIsPlaying] = useState(false);
  const dict = DICTIONARY[language];

  // Tanzania humanitarian camp clip or beautiful community stock video context
  const videoEmbedUrl = "https://www.youtube.com/embed/e_Zg_O7jO70?autoplay=1"; // YouTube documentary on children access in rural Africa

  return (
    <section className="py-20 bg-slate-50 dark:bg-slate-900 transition-colors duration-300" id="video-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0A4D92]/10 dark:bg-[#0A4D92]/30 text-[#0A4D92] dark:text-[#38bdf8] font-sans text-[10px] font-black uppercase tracking-wider mb-3"
          >
            <Compass className="w-3.5 h-3.5 animate-bounce" />
            <span>{language === "en" ? "Grassroot Documentary" : "Hifadhi Halisi ya Kampeni"}</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-h2 text-3xl sm:text-4xl text-slate-900 dark:text-white uppercase font-black"
          >
            {dict.watchVideo}
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="font-sans text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-3 font-medium"
          >
            {dict.videoDesc}
          </motion.p>
        </div>

        {/* Video Thumbnail Wrapper with Hover Overlay and Zoom */}
        <div className="max-w-4xl mx-auto rounded-3xl overflow-hidden shadow-2xl relative group cursor-pointer border-4 border-white dark:border-slate-850 bg-slate-200">
          <div className="relative aspect-video" onClick={() => setIsPlaying(true)}>
            {/* Visual Direction: Rural Sub-Saharan Africa children gathering */}
            <img
              src="https://images.unsplash.com/photo-1516627145497-ae6968895b74?q=80&w=1200"
              alt="Rural children smiling at the camera"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              referrerPolicy="no-referrer"
            />
            
            {/* Dark Layer */}
            <div className="absolute inset-0 bg-slate-950/25 group-hover:bg-slate-950/15 transition-colors" />

             {/* Glowing Pulsating Play Button */}
            <div className="absolute inset-0 flex items-center justify-center">
              <motion.button
                whileHover={{ scale: 1.15 }}
                whileTap={{ scale: 0.95 }}
                className="w-20 h-20 sm:w-24 sm:h-24 bg-[#C5A028] rounded-full flex items-center justify-center text-white shadow-2xl relative cursor-pointer btn-pulse border border-[#C5A028]/40"
                aria-label="Play video"
              >
                {/* Continuous Pulsing Wave */}
                <span className="absolute inset-0 rounded-full bg-[#C5A028]/35 animate-ping" />
                <Play className="w-8 h-8 fill-white text-white translate-x-0.5" />
              </motion.button>
            </div>

            {/* Subtle floating branding overlay */}
            <div className="absolute bottom-4 left-6 hidden sm:flex items-center gap-2 bg-black/50 backdrop-blur-md px-3 py-1.5 rounded-xl border border-white/10">
              <Award className="w-4 h-4 text-[#C5A028]" />
              <span className="font-sans text-[10px] text-[#C5A028] uppercase tracking-wider font-extrabold">
                {language === "en" ? "Official Campaign" : "Kampeni Rasmi"}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Lightbox Modal Video Player */}
      <AnimatePresence>
        {isPlaying && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsPlaying(false)}
              className="absolute inset-0 bg-black/90 backdrop-blur-md"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.92 }}
              transition={{ duration: 0.35 }}
              className="relative w-full max-w-5xl aspect-video rounded-2xl overflow-hidden shadow-2xl z-10 border border-white/10"
              id="lightbox-container"
            >
              {/* Close Button overlay */}
              <button
                onClick={() => setIsPlaying(false)}
                className="absolute top-4 right-4 bg-black/60 hover:bg-black/90 text-white p-2.5 rounded-full transition-colors z-20 focus:outline-none"
                aria-label="Close Lightbox"
              >
                <X className="w-5 h-5" />
              </button>

              <iframe
                title="Zaimo Foundation Video Campaign"
                src={videoEmbedUrl}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-full border-none"
              />
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
