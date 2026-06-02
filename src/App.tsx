import React from "react";
import { AppProvider, useApp } from "./context/AppContext";
import { Navbar } from "./components/Navbar";
import { DonationModal } from "./components/DonationModal";
import { Hero } from "./components/Hero";
import { VideoSection } from "./components/VideoSection";
import { MissionVision } from "./components/MissionVision";
import { Programs } from "./components/Programs";
import { ProjectSpotlight } from "./components/ProjectSpotlight";
import { TanzaniaMap } from "./components/TanzaniaMap";
import { Team } from "./components/Team";
import { Testimonials } from "./components/Testimonials";
import { ReportsAndGallery } from "./components/ReportsAndGallery";
import { FormsAndExtras } from "./components/FormsAndExtras";
import { Footer } from "./components/Footer";
import { motion, AnimatePresence } from "motion/react";
import { Check } from "lucide-react";

const AppContent: React.FC = () => {
  const { toastMessage } = useApp();

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 text-slate-800 dark:text-slate-100 transition-colors duration-300 antialiased selection:bg-[#2E7D32]/35">
      {/* Structural Headers and navigation */}
      <Navbar />

      {/* Main Sections */}
      <main className="relative overflow-hidden">
        <Hero />
        <VideoSection />
        <MissionVision />
        <Programs />
        <ProjectSpotlight />
        <TanzaniaMap />
        <Team />
        <Testimonials />
        <ReportsAndGallery />
        <FormsAndExtras />
      </main>

      {/* Footers */}
      <Footer />

      {/* Dynamic Donation Modal overlay triggered globally */}
      <DonationModal />

      {/* Universal Floating Toast Center */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.8 }}
            className="fixed bottom-6 left-6 z-50 bg-[#2E7D32] text-white py-3.5 px-5 rounded-2xl shadow-2xl flex items-center gap-3 border border-emerald-400/40 select-none max-w-sm"
            id="global-toast"
          >
            <div className="p-1 rounded-full bg-white/20 select-none">
              <Check className="w-4 h-4 text-white" />
            </div>
            <span className="font-sans text-xs font-black uppercase tracking-wider text-white">
              {toastMessage}
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
