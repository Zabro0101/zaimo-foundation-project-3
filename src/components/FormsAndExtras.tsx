import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Search, PenTool, Flame, ArrowUp, Briefcase, Sparkles, MessageCircle, Heart, CheckCircle, X } from "lucide-react";
import { useApp } from "../context/AppContext";
import { BLOG_ARTICLES, PARTNERS, DICTIONARY } from "../data";
import { BlogArticle } from "../types";

export const FormsAndExtras: React.FC = () => {
  const { language, triggerToast, openDonationModal } = useApp();
  const dict = DICTIONARY[language];

  // Blog and news state
  const [blogSearch, setBlogSearch] = useState("");
  const [blogCategory, setBlogCategory] = useState("all");
  const [selectedArticle, setSelectedArticle] = useState<BlogArticle | null>(null);

  // Volunteer registration state
  const [volSubmitted, setVolSubmitted] = useState(false);
  const [volName, setVolName] = useState("");
  const [volEmail, setVolEmail] = useState("");
  const [volPhone, setVolPhone] = useState("");
  const [volRegion, setVolRegion] = useState("Tanga");
  const [volInterest, setVolInterest] = useState("water");

  // Scroll visibility
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 400) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Filter articles
  const filteredArticles = BLOG_ARTICLES.filter((art) => {
    const term = blogSearch.toLowerCase();
    const matchesKeyword =
      art.titleEn.toLowerCase().includes(term) ||
      art.titleSw.toLowerCase().includes(term) ||
      art.summaryEn.toLowerCase().includes(term) ||
      art.summarySw.toLowerCase().includes(term);

    const matchesCategory =
      blogCategory === "all" ||
      art.categoryEn.toLowerCase().replace(/\s+/g, "") === blogCategory ||
      art.categorySw.toLowerCase().replace(/\s+/g, "") === blogCategory;

    return matchesKeyword && matchesCategory;
  });

  const handleVolunteerSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!volName || !volEmail || !volPhone) {
      triggerToast(language === "en" ? "Please fill all fields." : "Mpendwa, tafadhali jaza nafasi zote.");
      return;
    }
    setVolSubmitted(true);
    triggerToast(language === "en" ? "Registration submitted successfully!" : "Usajili wako umepokelewa!");
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // WhatsApp helper
  const handleWhatsAppClick = () => {
    const messageEn = "Hello Zaimo Foundation, I visited your website and would like to learn more about supporting your programs or donating.";
    const messageSw = "Habari Taasisi ya Zaimo, nimefika kwenye wavuti yenu na ningependa kujifunza zaidi kuhusu kusaidia programu zenu.";
    const activeMsg = encodeURIComponent(language === "en" ? messageEn : messageSw);
    window.open(`https://wa.me/255755123456?text=${activeMsg}`, "_blank");
  };

  return (
    <section className="py-24 bg-slate-50 dark:bg-slate-900 transition-colors duration-300" id="blog">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24">
        
        {/* News & Updates list split layout */}
        <div className="space-y-12">
          
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#0A4D92]/10 dark:bg-[#0A4D92]/25 text-[#0A4D92] dark:text-[#C5A028] font-sans text-[10px] font-black uppercase tracking-wider mb-2">
                <Briefcase className="w-3.5 h-3.5" />
                <span>{language === "en" ? "Dispatches from the Field" : "Habari zetu za hivi karibuni"}</span>
              </span>
              <h2 className="font-h2 text-3xl sm:text-4xl text-slate-930 dark:text-white uppercase font-black">
                {dict.latestNews}
              </h2>
            </div>

            {/* Inline search box */}
            <div className="relative shrink-0 w-full md:w-80">
              <input
                type="text"
                placeholder={dict.searchPlaceholder}
                value={blogSearch}
                onChange={(e) => setBlogSearch(e.target.value)}
                className="w-full pl-9 pr-3 py-2 font-sans text-xs bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl outline-none focus:border-emerald-500"
              />
              <Search className="w-4.5 h-4.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>
          </div>

          {/* Core Blog List */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6" id="blog-posts-row">
            {filteredArticles.map((art) => {
              const title = language === "en" ? art.titleEn : art.titleSw;
              const summary = language === "en" ? art.summaryEn : art.summarySw;
              const category = language === "en" ? art.categoryEn : art.categorySw;

              return (
                <div
                  key={art.id}
                  onClick={() => setSelectedArticle(art)}
                  className="bg-white dark:bg-slate-950 rounded-2xl overflow-hidden border border-slate-100 dark:border-slate-800 hover:shadow-xl hover:scale-101 cursor-pointer transition flex flex-col justify-between"
                  id={`article-${art.id}`}
                >
                  <div>
                    <div className="h-48 bg-slate-300 relative overflow-hidden">
                      <img
                        src={art.image}
                        alt={title}
                        className="w-full h-full object-cover transition-transform duration-500 hover:scale-104"
                        referrerPolicy="no-referrer"
                      />
                      <span className="absolute top-4 left-4 bg-emerald-500 text-white px-2.5 py-1 text-[9px] font-bold uppercase tracking-wider rounded-md">
                        {category}
                      </span>
                    </div>

                    <div className="p-5 sm:p-6 space-y-2">
                      <span className="block font-sans text-[10px] text-slate-400 font-extrabold uppercase tracking-wide">
                        {art.date}
                      </span>
                      <h3 className="font-sans font-extrabold text-sm text-slate-900 dark:text-white uppercase leading-tight line-clamp-2">
                        {title}
                      </h3>
                      <p className="font-sans text-[11px] text-slate-500 dark:text-slate-400 line-clamp-3 leading-relaxed font-semibold">
                        {summary}
                      </p>
                    </div>
                  </div>

                  <div className="p-5 border-t border-slate-100 dark:border-slate-800/40 flex items-center justify-between text-[10px] uppercase font-bold text-slate-400">
                    <span>{art.readTime}</span>
                    <span className="text-[#0A4D92]">{dict.learnMore} &rarr;</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Volunteer Form Panel and Partner display split layout */}
        <div id="volunteer-section" className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Volunteer Form Column (7 Columns) */}
          <div className="lg:col-span-7 bg-white dark:bg-slate-950 p-6 sm:p-10 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-xl space-y-6">
            <div className="space-y-2 text-center sm:text-left">
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#2E7D32]/10 dark:bg-[#2E7D32]/25 text-[#2E7D32] font-sans text-[10px] font-black uppercase tracking-wider">
                <PenTool className="w-3.5 h-3.5" />
                <span>{language === "en" ? "Stand with Tanzania" : "Simama na Tanzania"}</span>
              </span>
              <h3 className="font-h2 text-2xl uppercase font-black text-slate-900 dark:text-white">
                {dict.volunteerFormTitle}
              </h3>
              <p className="font-sans text-xs text-slate-500 dark:text-slate-405 font-semibold">
                {language === "en" ? "Register with us to receive deployment logistics updates." : "Sajili maelezo yako kupokea taarifa za uandaliwaji wa miradi yetu."}
              </p>
            </div>

            <AnimatePresence mode="wait">
              {!volSubmitted ? (
                <form onSubmit={handleVolunteerSubmit} className="space-y-4 select-text">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label htmlFor="volunteer-name" className="block font-sans text-[10px] font-bold uppercase tracking-wider text-slate-400">
                        {dict.volName}
                      </label>
                      <input
                        type="text"
                        id="volunteer-name"
                        value={volName}
                        onChange={(e) => setVolName(e.target.value)}
                        className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-900 border border-slate-150 dark:border-slate-800 rounded-xl font-sans text-xs text-slate-900 dark:text-white outline-none focus:border-blue-500"
                        required
                        placeholder="e.g. Abdallah Ally"
                      />
                    </div>

                    <div className="space-y-1">
                      <label htmlFor="volunteer-email" className="block font-sans text-[10px] font-bold uppercase tracking-wider text-slate-400">
                        {dict.volEmail}
                      </label>
                      <input
                        type="email"
                        id="volunteer-email"
                        value={volEmail}
                        onChange={(e) => setVolEmail(e.target.value)}
                        className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-900 border border-slate-150 dark:border-slate-800 rounded-xl font-sans text-xs text-slate-900 dark:text-white outline-none focus:border-blue-500"
                        required
                        placeholder="e.g. abdallah@domain.tz"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label htmlFor="volunteer-phone" className="block font-sans text-[10px] font-bold uppercase tracking-wider text-slate-400">
                        {dict.volPhone}
                      </label>
                      <input
                        type="tel"
                        id="volunteer-phone"
                        value={volPhone}
                        onChange={(e) => setVolPhone(e.target.value)}
                        className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-900 border border-slate-150 dark:border-slate-800 rounded-xl font-sans text-xs text-slate-900 dark:text-white outline-none focus:border-blue-500"
                        required
                        placeholder="+255 755 123 456"
                      />
                    </div>

                    <div className="space-y-1">
                      <label htmlFor="volunteer-region" className="block font-sans text-[10px] font-bold uppercase tracking-wider text-slate-400">
                        {dict.volRegion}
                      </label>
                      <select
                        id="volunteer-region"
                        value={volRegion}
                        onChange={(e) => setVolRegion(e.target.value)}
                        className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-900 border border-slate-155 dark:border-slate-800 rounded-xl font-sans text-xs text-slate-800 dark:text-slate-200 outline-none"
                      >
                        <option value="Tanga">Tanga</option>
                        <option value="Pemba">Pemba</option>
                        <option value="Coast / Rufiji">Coast / Rufiji</option>
                        <option value="Dar es Salaam">Dar es Salaam</option>
                        <option value="Mwanza">Mwanza</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label htmlFor="volunteer-interest" className="block font-sans text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      {dict.interestArea}
                    </label>
                    <select
                      id="volunteer-interest"
                      value={volInterest}
                      onChange={(e) => setVolInterest(e.target.value)}
                      className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-900 border border-slate-155 dark:border-slate-800 rounded-xl font-sans text-xs text-slate-800 dark:text-slate-205 outline-none"
                    >
                      <option value="water">{language === "en" ? "Deep Water Well Engineering" : "Uhandisi wa Visima vya Maji"}</option>
                      <option value="food">{language === "en" ? "Ramadan Food Distribution Logistics" : "Usajili wa Chakula na Lishe"}</option>
                      <option value="education">{language === "en" ? "Madrasa & Secondary STEM Tutoring" : "Ufundishaji wa Shule na STEM"}</option>
                      <option value="emergency">{language === "en" ? "First Responder Emergency Care" : "Huduma ya Kwanza ya Dharura"}</option>
                    </select>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 bg-gradient-to-r from-[#0A4D92] to-[#2E7D32] text-white font-sans text-xs font-black uppercase tracking-wider rounded-xl hover:shadow-lg transition cursor-pointer btn-pulse"
                  >
                    {dict.volSubmit}
                  </button>
                </form>
              ) : (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="p-6 rounded-2xl bg-emerald-50/45 dark:bg-emerald-950/20 border border-emerald-100 dark:border-emerald-910/30 text-center space-y-4 select-text"
                >
                  <div className="mx-auto w-12 h-12 bg-emerald-500 rounded-full flex items-center justify-center text-white text-xl font-extrabold shadow-sm">
                    <CheckCircle className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="font-sans font-extrabold text-sm text-emerald-805 dark:text-emerald-400 uppercase tracking-wider">
                      {language === "en" ? "Application Coordinate Logged Successfully!" : "Ombi lako Lumerekodiwa kikamilifu!"}
                    </h4>
                    <p className="font-sans text-xs text-slate-600 dark:text-slate-350 mt-1 leading-relaxed">
                      {language === "en" ? (
                        <>
                          Thank you, <b>{volName}</b>! Our field secretary, <b>Mohamed Athumani Mponda</b>, will reach out to <b>{volPhone}</b>/<b>{volEmail}</b> via official WhatsApp with volunteer logistics.
                        </>
                      ) : (
                        <>
                          Asante sana, <b>{volName}</b>! Katibu wetu wa nyanjani, <b>Mohamed Athumani Mponda</b>, atawasiliana nawe kupitia <b>{volPhone}</b>/<b>{volEmail}</b> ili kuratibu shughuli za kujitolea.
                        </>
                      )}
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Partner and Floating Logo display (5 Columns) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-6 sm:p-8 rounded-3xl bg-slate-900/10 border border-slate-150 dark:border-slate-800 shadow-inner space-y-3">
              <span className="font-sans text-[10px] font-black uppercase tracking-wider text-slate-400 block">
                {dict.partnerCarouselTitle}
              </span>
              <p className="font-sans text-xs text-slate-500 dark:text-slate-400 leading-relaxed font-semibold">
                {language === "en" ? (
                  "We coordinate directly with governmental, local village councils, and verified banks to authorize strict project execution in Tanzania."
                ) : (
                  "Tunafanya kazi bega kwa bega na serikali, mabaraza ya vijiji, na benki zilizothibitishwa kuratibu miradi ya Tanzania."
                )}
              </p>

              <div className="grid grid-cols-2 gap-3 pt-3">
                {PARTNERS.map((p) => (
                  <div
                    key={p.name}
                    className="p-3 bg-white dark:bg-slate-950 rounded-2xl border border-slate-100 dark:border-slate-850 flex flex-col items-center justify-center text-center shadow-sm hover:scale-104 transition"
                    id={`partner-${p.logo.replace(/\s+/g, "").toLowerCase()}`}
                  >
                    <div className="w-10 h-10 rounded-full bg-slate-50 dark:bg-slate-900 text-slate-705 dark:text-slate-300 font-bold text-center flex items-center justify-center select-none shadow-inner border border-slate-100 dark:border-slate-800 mb-1 font-mono text-xs">
                      {p.logo}
                    </div>
                    <span className="font-sans text-[9px] font-extrabold tracking-tight text-slate-700 dark:text-slate-300 leading-tight uppercase">
                      {p.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick emotional call out stats */}
            <div className="bg-gradient-to-br from-[#0A4D92]/10 to-[#2E7D32]/10 p-6 rounded-2xl border border-[#0A4D92]/15 text-center space-y-2">
              <h4 className="font-sans font-bold text-slate-905 dark:text-slate-205 text-xs uppercase tracking-widest flex items-center justify-center gap-1">
                <Flame className="w-4 h-4 text-orange-500 animate-pulse" />
                {language === "en" ? "Operational Integrity Ratio" : "Kiwango cha Uadilifu"}
              </h4>
              <span className="font-h1 text-4xl font-black text-[#2E7D32]">91%</span>
              <p className="font-sans text-[10px] text-slate-550 dark:text-slate-400 leading-snug">
                {language === "en" ? (
                  "Over 91% of each dollar is invested directly into local wells construction, classrooms and Emergency supplies. There are no corporate bonuses."
                ) : (
                  "Zaidi ya 91% ya kila shilingi inaenda moja kwa moja kwenye miradi ya visima na chakula. Hakuna malipo ya ziada ya utendaji."
                )}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Floating interactive tools (Scroll to top and WhatsApp floating button) */}
      <div className="fixed bottom-6 right-6 flex flex-col gap-3 z-30 select-none">
        
        {/* Scroll To Top button */}
        <AnimatePresence>
          {showScrollTop && (
            <motion.button
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              onClick={scrollToTop}
              className="p-3 bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 border border-slate-150 dark:border-slate-700 text-slate-700 dark:text-slate-300 rounded-full shadow-xl hover:-translate-y-1 transition-all focus:outline-none cursor-pointer"
              aria-label="Scroll To Top"
            >
              <ArrowUp className="w-5 h-5 text-emerald-600" />
            </motion.button>
          )}
        </AnimatePresence>

        {/* WhatsApp Floating button */}
        <motion.button
          whileHover={{ scale: 1.15 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleWhatsAppClick}
          className="p-4 bg-[#25D366] text-white rounded-full shadow-2xl hover:bg-[#20ba56] hover:shadow-emerald-500/30 transition-all flex items-center justify-center cursor-pointer relative group"
          id="whatsapp-floating-btn"
          aria-label="Contact official WhatsApp"
        >
          {/* Breathing notification ring */}
          <span className="absolute inset-0 rounded-full bg-[#25D366]/30 animate-pulse" />
          <MessageCircle className="w-6 h-6 fill-white text-[#25D366]" />

          {/* Quick tool-tip on hover */}
          <span className="absolute right-14 bg-slate-900 text-white text-[9px] font-bold uppercase tracking-widest px-3 py-1.5 rounded-lg border border-slate-800 shadow-xl opacity-0 scale-90 group-hover:opacity-100 group-hover:scale-100 transition duration-200 select-none pointer-events-none shrink-0 whitespace-nowrap">
            {language === "en" ? "Chat on WhatsApp" : "Zungumza Nasi"}
          </span>
        </motion.button>
      </div>

      {/* Blog Article detailed modal */}
      <AnimatePresence>
        {selectedArticle && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedArticle(null)}
              className="absolute inset-0 bg-black/90 backdrop-blur-md"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative w-full max-w-2xl bg-white dark:bg-slate-900 rounded-3xl overflow-hidden shadow-2xl z-10 border border-slate-100 dark:border-slate-850"
              id="article-detail-lightbox"
            >
              <button
                onClick={() => setSelectedArticle(null)}
                className="absolute top-4 right-4 bg-black/60 hover:bg-black/80 text-white p-2.5 rounded-full z-20 focus:outline-none"
                aria-label="Close article"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="h-56 bg-slate-300 relative">
                <img
                  src={selectedArticle.image}
                  alt={language === "en" ? selectedArticle.titleEn : selectedArticle.titleSw}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent opacity-85" />
                <div className="absolute bottom-6 left-6 text-white pr-10">
                  <span className="inline-block px-2.5 py-1 text-[9px] font-bold uppercase tracking-wide bg-[#2E7D32] rounded-md mb-2">
                    {language === "en" ? selectedArticle.categoryEn : selectedArticle.categorySw}
                  </span>
                  <h4 className="font-sans font-black text-sm uppercase tracking-wide leading-tight">
                    {language === "en" ? selectedArticle.titleEn : selectedArticle.titleSw}
                  </h4>
                </div>
              </div>

              <div className="p-6 sm:p-8 space-y-4">
                <div className="flex items-center gap-3 font-sans text-[10px] text-slate-400 font-extrabold uppercase tracking-widest">
                  <span>{selectedArticle.date}</span>
                  <span>&bull;</span>
                  <span>{selectedArticle.readTime}</span>
                </div>

                <p className="font-sans text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed font-semibold">
                  {language === "en" ? selectedArticle.contentEn : selectedArticle.contentSw}
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-800 pt-3 mt-4">
                  <div className="flex items-start gap-2 max-w-sm">
                    <Heart className="w-5 h-5 text-red-500 shrink-0 mt-0.5 animate-pulse" />
                    <span className="font-sans text-[10px] text-slate-500 leading-normal font-semibold">
                      {language === "en" ? "Donations sustain this field coverage. Stand with families today." : "Michango yako inafanya habari hizi ziwezekane. Simama na familia hizi leo."}
                    </span>
                  </div>

                  <button
                    onClick={() => {
                      setSelectedArticle(null);
                      openDonationModal();
                    }}
                    className="px-4 py-2 text-[10px] font-sans font-black uppercase text-white tracking-widest bg-emerald-600 rounded-lg shadow cursor-pointer focus:outline-none hover:bg-emerald-700"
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
