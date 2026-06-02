import React, { useState } from "react";
import { Mail, Phone, MapPin, Landmark, Heart, Send, Sparkles } from "lucide-react";
import { useApp } from "../context/AppContext";
import { DICTIONARY } from "../data";

export const Footer: React.FC = () => {
  const { language, openDonationModal, triggerToast } = useApp();
  const dict = DICTIONARY[language];

  // Newsletter Email
  const [newsEmail, setNewsEmail] = useState("");

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsEmail) return;
    triggerToast(language === "en" ? `Newsletter registered: ${newsEmail}` : `Jisajili kwa barua pepe: ${newsEmail}`);
    setNewsEmail("");
  };

  return (
    <footer className="bg-slate-950 dark:bg-slate-950 text-slate-300 border-t border-slate-805 transition-colors duration-300" id="footer">
      
      {/* Upper Footer section: Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        
        {/* Column 1: NGO Bio branding */}
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#0A4D92] to-[#2E7D32] flex items-center justify-center text-white font-bold text-lg shadow-md">
              <Landmark className="w-5 h-5 text-white" />
            </div>
            <div className="flex flex-col">
              <span className="font-h1 uppercase text-lg text-white leading-none font-black tracking-tighter">
                {dict.brandName}
              </span>
              <span className="font-sans text-[10px] text-emerald-400 font-bold tracking-widest mt-0.5 uppercase">
                Tanzania NGO
              </span>
            </div>
          </div>

          <p className="font-sans text-xs text-slate-400 leading-relaxed font-semibold">
            {language === "en" ? (
              "Zaimo Foundation is a grassroot humanitarian and community development NGO operating primarily in Tanga, Pemba, and Coast regions, committed to empowering families in dignity."
            ) : (
              "Taasisi ya Zaimo ni shirika la kibinadamu la mashinani linalofanya kazi Tanga, Pemba, na mkoa wa Pwani, likijitolea kuwawezesha wananchi kwa heshima kubwa."
            )}
          </p>

          <button
            onClick={openDonationModal}
            className="px-5 py-2.5 bg-[#C5A028] hover:opacity-90 transition font-sans text-xs font-black uppercase text-white rounded-xl shadow flex items-center gap-2 select-none cursor-pointer btn-pulse"
          >
            <Heart className="w-4 h-4 fill-white" />
            {dict.donateNow}
          </button>
        </div>

        {/* Column 2: Quick Links */}
        <div className="space-y-4">
          <h4 className="font-sans font-bold text-xs uppercase tracking-widest text-[#0A4D92] dark:text-[#C5A028]">
            {language === "en" ? "Internal Directories" : "Viungo vya Haraka"}
          </h4>
          <ul className="space-y-2.5">
            {[
              { href: "#about", labelEn: "Our Core Mission", labelSw: "Malengo Yetu" },
              { href: "#programs", labelEn: "Specific Programs", labelSw: "Programu Zetu" },
              { href: "#spotlight", labelEn: "Mkinga Case Study", labelSw: "Mkinga Spotlight" },
              { href: "#gallery", labelEn: "Operations Library", labelSw: "Picha za Kazi" },
              { href: "#blog", labelEn: "News & Dispatches", labelSw: "Habari Mpya" },
            ].map((link, idx) => (
              <li key={idx}>
                <a
                  href={link.href}
                  className="font-sans text-xs text-slate-400 hover:text-white transition font-medium"
                >
                  {language === "en" ? link.labelEn : link.labelSw}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 3: Contact Coordinates */}
        <div className="space-y-4 select-text">
          <h4 className="font-sans font-bold text-xs uppercase tracking-widest text-[#2E7D32] dark:text-emerald-400">
            {dict.contactInfo}
          </h4>
          <ul className="space-y-3.5 text-xs text-slate-400 font-medium">
            <li className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
              <span>
                Sheen Centre Ngamiani Area,<br />
                Taifa Road, Tanga, Tanzania
              </span>
            </li>
            <li className="flex items-center gap-2.5">
              <Phone className="w-4 h-4 text-blue-400 shrink-0" />
              <span>+255 755 123 456</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Mail className="w-4 h-4 text-[#C5A028] shrink-0" />
              <a href="mailto:info@zaimofoundation.org" className="hover:underline">
                info@zaimofoundation.org
              </a>
            </li>
          </ul>
        </div>

        {/* Column 4: Newsletter Subscription */}
        <div className="space-y-4">
          <h4 className="font-sans font-bold text-xs uppercase tracking-widest text-yellow-405">
            {language === "en" ? "Subscribe for Dispatches" : "Barua ya Taarifa"}
          </h4>
          <p className="font-sans text-xs text-slate-400 leading-normal font-semibold">
            {language === "en" ? (
              "Receive quarterly financial stewardship files, water testing updates, and field reports directly."
            ) : (
              "Pokea kwa barua pepe ripoti za maendeleo ya visima, matumizi ya rasilimali, na matukio yetu kwa uwazi."
            )}
          </p>

          <form onSubmit={handleSubscribe} className="relative select-text">
            <input
              type="email"
              placeholder="e.g. juma@domain.tz"
              value={newsEmail}
              onChange={(e) => setNewsEmail(e.target.value)}
              className="w-full px-4 py-2.5 bg-slate-900 border border-slate-800 rounded-xl font-sans text-xs text-white outline-none focus:border-yellow-400 pr-10"
              required
            />
            <button
              type="submit"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 bg-[#2E7D32] text-white hover:bg-[#2E7D32]/90 rounded-lg transition"
              aria-label="Subscribe submit"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>
        </div>
      </div>

      {/* Under footer metadata column */}
      <div className="bg-slate-950 border-t border-slate-900/60 py-6 text-center text-[10px] text-slate-500 uppercase font-black tracking-widest">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <span>
            &copy; {new Date().getFullYear()} Zaimo Foundation. 
            {language === "en" ? " All Rights Reserved." : " Haki zote zimehifadhiwa."}
          </span>
          <div className="flex gap-4">
            <span className="flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-yellow-500" />
              Tanzania Registration No. NGO/R/1092
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};
