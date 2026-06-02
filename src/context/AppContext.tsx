import React, { createContext, useContext, useState, useEffect } from "react";
import { Language } from "../types";

interface AppContextProps {
  language: Language;
  setLanguage: (lang: Language) => void;
  isDarkMode: boolean;
  setIsDarkMode: (dark: boolean) => void;
  isDonationModalOpen: boolean;
  openDonationModal: () => void;
  closeDonationModal: () => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  toastMessage: string | null;
  triggerToast: (msg: string) => void;
}

const AppContext = createContext<AppContextProps | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>(() => {
    const saved = localStorage.getItem("zaimo_lang");
    return (saved === "sw" ? "sw" : "en") as Language;
  });

  const [isDarkMode, setIsDarkModeState] = useState<boolean>(() => {
    const saved = localStorage.getItem("zaimo_theme");
    return saved === "dark";
  });

  const [isDonationModalOpen, setIsDonationModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    localStorage.setItem("zaimo_lang", language);
  }, [language]);

  useEffect(() => {
    localStorage.setItem("zaimo_theme", isDarkMode ? "dark" : "light");
    if (isDarkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [isDarkMode]);

  const setLanguage = (lang: Language) => setLanguageState(lang);
  const setIsDarkMode = (dark: boolean) => setIsDarkModeState(dark);

  const openDonationModal = () => {
    setIsDonationModalOpen(true);
    document.body.style.overflow = "hidden"; // Block background scroll
  };

  const closeDonationModal = () => {
    setIsDonationModalOpen(false);
    document.body.style.overflow = "unset"; // Restore background scroll
  };

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 2500);
  };

  return (
    <AppContext.Provider
      value={{
        language,
        setLanguage,
        isDarkMode,
        setIsDarkMode,
        isDonationModalOpen,
        openDonationModal,
        closeDonationModal,
        searchQuery,
        setSearchQuery,
        toastMessage,
        triggerToast,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useApp must be used within an AppProvider");
  }
  return context;
};
