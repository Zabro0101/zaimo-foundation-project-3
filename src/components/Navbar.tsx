import React, { useState } from "react";
import { Search, Heart, Sun, Moon, Languages, Menu, X, Landmark } from "lucide-react";
import { useApp } from "../context/AppContext";
import { DICTIONARY } from "../data";

export const Navbar: React.FC = () => {
  const {
    language,
    setLanguage,
    isDarkMode,
    setIsDarkMode,
    openDonationModal,
    searchQuery,
    setSearchQuery,
  } = useApp();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const dict = DICTIONARY[language];

  const toggleLanguage = () => {
    setLanguage(language === "en" ? "sw" : "en");
  };

  const menuItems = [
    { href: "#about", labelEn: "Our Work", labelSw: "Kazi Yetu" },
    { href: "#programs", labelEn: "Programs", labelSw: "Programu" },
    { href: "#spotlight", labelEn: "Mkinga Spotlight", labelSw: "Mkinga Spotlight" },
    { href: "#map", labelEn: "Project Map", labelSw: "Ramani ya Kazi" },
    { href: "#gallery", labelEn: "Gallery & Reports", labelSw: "Picha & Ripoti" },
    { href: "#blog", labelEn: "News", labelSw: "Habari" },
  ];

  return (
    <header className="sticky top-0 z-40 w-full bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-100 dark:border-slate-800 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Brand Logo */}
          <div className="flex-shrink-0 flex items-center">
            <a href="#" className="flex items-center gap-2 group">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#0A4D92] to-[#2E7D32] flex items-center justify-center text-white font-bold text-lg shadow-md group-hover:scale-105 transition-all">
                <Landmark className="w-5 h-5 text-[#C5A028]" />
              </div>
              <div className="flex flex-col">
                <span className="font-h1 uppercase text-lg text-slate-900 dark:text-white leading-none font-black tracking-tighter">
                  Zaimo
                </span>
                <span className="font-sans text-[10px] text-[#2E7D32] dark:text-[#C5A028] font-bold tracking-widest mt-0.5 uppercase">
                  Foundation
                </span>
              </div>
            </a>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex space-x-6">
            {menuItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="font-sans text-xs font-bold text-slate-600 dark:text-slate-300 hover:text-[#0A4D92] dark:hover:text-[#C5A028] uppercase tracking-wider transition-colors"
              >
                {language === "en" ? item.labelEn : item.labelSw}
              </a>
            ))}
          </nav>

          {/* Tools & CTA */}
          <div className="hidden lg:flex items-center space-x-4">
            
            {/* Search Input inline */}
            <div className="relative">
              <input
                type="text"
                placeholder={dict.searchPlaceholder}
                value={searchQuery}
                aria-label={dict.searchLabel}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-48 pl-8 pr-3 py-1.5 font-sans text-xs text-slate-800 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 focus:bg-white dark:focus:bg-slate-950 focus:w-64 border border-transparent focus:border-blue-500 rounded-full transition-all outline-none"
              />
              <Search className="w-4.5 h-4.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>

            {/* Language toggle button */}
            <button
              onClick={toggleLanguage}
              className="p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition flex items-center gap-1.5 focus:outline-none"
              title="Toggle Language"
            >
              <Languages className="w-4.5 h-4.5 text-[#2E7D32]" />
              <span className="font-sans text-xs font-black uppercase tracking-wider text-[#2E7D32]">
                {language === "en" ? "SW" : "EN"}
              </span>
            </button>

            {/* Theme Toggle */}
            <button
              onClick={() => setIsDarkMode(!isDarkMode)}
              className="p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition focus:outline-none"
              title="Toggle Theme"
            >
              {isDarkMode ? (
                <Sun className="w-4.5 h-4.5 text-[#C5A028]" />
              ) : (
                <Moon className="w-4.5 h-4.5 text-slate-600" />
              )}
            </button>

            {/* Continuous Pulse Donate button */}
            <button
              onClick={openDonationModal}
              className="px-5 py-2.5 bg-gradient-to-r from-[#0A4D92] to-[#2E7D32] text-white font-sans text-xs font-black uppercase tracking-wider rounded-full hover:shadow-lg active:scale-95 transition-all animate-pulse-subtle flex items-center gap-2 shadow-md cursor-pointer"
            >
              <Heart className="w-4 h-4 fill-white" />
              {dict.donateNow}
            </button>
          </div>

          {/* Mobile elements (Search and toggles) */}
          <div className="flex lg:hidden items-center gap-2">
            
            {/* Lang & Theme toggles on mobile right next to menu */}
            <button
              onClick={toggleLanguage}
              className="p-2 rounded-lg text-[#2E7D32] hover:bg-slate-50 dark:hover:bg-slate-800 transition focus:outline-none"
            >
              <span className="font-sans text-xs font-black tracking-wider uppercase">
                {language === "en" ? "SW" : "EN"}
              </span>
            </button>

            <button
              onClick={() => setIsDarkMode(!isDarkMode)}
              className="p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition focus:outline-none"
            >
              {isDarkMode ? <Sun className="w-4.5 h-4.5 text-[#C5A028]" /> : <Moon className="w-4.5 h-4.5" />}
            </button>

            {/* Mobile menu trigger */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors focus:outline-none"
              aria-expanded={mobileMenuOpen}
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-slate-50 dark:bg-slate-950 border-b border-slate-200 dark:border-slate-850 py-4 px-4 transition-all duration-200 animate-fade-in">
          {/* Mobile search bar */}
          <div className="relative mb-4">
            <input
              type="text"
              placeholder={dict.searchPlaceholder}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-3 py-2 font-sans text-xs text-slate-800 dark:text-slate-200 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl outline-none"
            />
            <Search className="w-4.5 h-4.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          </div>

          <div className="flex flex-col space-y-3">
            {menuItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="font-sans text-xs font-black text-slate-750 dark:text-slate-350 hover:text-[#0A4D92] uppercase tracking-wider py-1"
              >
                {language === "en" ? item.labelEn : item.labelSw}
              </a>
            ))}

            <hr className="border-slate-100 dark:border-slate-800" />

            <button
              onClick={() => {
                setMobileMenuOpen(false);
                openDonationModal();
              }}
              className="w-full py-3 bg-gradient-to-r from-[#0A4D92] to-[#2E7D32] text-white font-sans text-xs font-black uppercase tracking-wider rounded-xl hover:shadow-md transition text-center flex items-center justify-center gap-2 shadow-lg cursor-pointer"
            >
              <Heart className="w-4 h-4 fill-white animate-pulse" />
              {dict.donateNow}
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
