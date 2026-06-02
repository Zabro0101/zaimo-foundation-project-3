import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Copy, Check, X, CreditCard, Landmark, Smartphone, Mail } from "lucide-react";
import { useApp } from "../context/AppContext";
import { DICTIONARY } from "../data";

export const DonationModal: React.FC = () => {
  const { isDonationModalOpen, closeDonationModal, language, triggerToast } = useApp();
  const dict = DICTIONARY[language];

  // Clipboard copies
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const bankDetails = [
    { key: "accName", labelEn: "Account Name", labelSw: "Jina la Akaunti", value: "Zaimo Foundation" },
    { key: "bankName", labelEn: "Bank Name", labelSw: "Jina la Benki", value: "Diamond Trust Bank (T) Ltd" },
    { key: "branch", labelEn: "Branch", labelSw: "Tawi", value: "Tanga Branch" },
    { key: "country", labelEn: "Country", labelSw: "Nchi", value: "Tanzania" },
    { key: "address", labelEn: "Bank Physical Address", labelSw: "Anwani ya Benki", value: "Sheen Centre Ngamiani Area, Taifa Road, Tanga, Tanzania" },
    { key: "accNum", labelEn: "Account Number / IBAN", labelSw: "Nambari ya Akaunti (A/C)", value: "0257797001" },
    { key: "swift", labelEn: "SWIFT Code", labelSw: "Nambari ya SWIFT", value: "DTKETZTZ" },
  ];

  const handleCopy = (fieldKey: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(fieldKey);
    triggerToast(dict.copiedSuccess);
    setTimeout(() => setCopiedField(null), 2000);
  };

  const handleCopyAll = () => {
    const allText = bankDetails
      .map((detail) => `${language === "en" ? detail.labelEn : detail.labelSw}: ${detail.value}`)
      .join("\n");
    navigator.clipboard.writeText(allText);
    triggerToast(dict.copiedSuccess);
  };

  return (
    <AnimatePresence>
      {isDonationModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop-blur and overlay overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeDonationModal}
            className="absolute inset-0 bg-black/60 backdrop-blur-md"
            id="modal-overlay"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            transition={{ type: "spring", duration: 0.4 }}
            className="relative w-full max-w-2xl bg-white dark:bg-slate-900 rounded-3xl shadow-2xl overflow-hidden border border-slate-100 dark:border-slate-800 z-10 max-h-[90vh] flex flex-col"
            id="donation-modal-card"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-[#0A4D92] via-[#2E7D32] to-[#C5A028] p-6 text-white relative">
              <button
                onClick={closeDonationModal}
                className="absolute top-4 right-4 bg-white/20 hover:bg-white/35 p-2 rounded-full transition-colors focus:outline-none"
                aria-label="Close"
              >
                <X className="w-5 h-5 text-white" />
              </button>
              <div className="flex items-center gap-3">
                <Landmark className="w-8 h-8 text-white" />
                <div>
                  <h3 className="font-sans text-xl font-black uppercase tracking-wider text-white">
                    {dict.donateNow}
                  </h3>
                  <p className="font-sans text-xs text-white/95 mt-1 font-medium">
                    {dict.securePayment}
                  </p>
                </div>
              </div>
            </div>

            {/* Scrollable Content */}
            <div className="p-6 overflow-y-auto space-y-6 select-text flex-1">
              <p className="font-sans text-sm text-slate-600 dark:text-slate-300">
                {dict.donateSectionDesc}
              </p>

              {/* Direct Bank Account Section */}
              <div>
                <h4 className="font-sans font-bold text-slate-800 dark:text-white uppercase text-xs tracking-wider mb-3 flex items-center gap-2">
                  <CreditCard className="w-4 h-4 text-[#0A4D92]" />
                  {language === "en" ? "Official Trust Bank Details" : "Maelezo ya Benki"}
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {bankDetails.map((detail) => (
                    <div
                      key={detail.key}
                      onClick={() => handleCopy(detail.key, detail.value)}
                      className={`group cursor-pointer p-3 rounded-xl border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40 hover:bg-[#0A4D92]/10 dark:hover:bg-[#0A4D92]/20 transition-all duration-200 flex items-center justify-between ${
                        detail.key === "address" ? "md:col-span-2" : ""
                      }`}
                      id={`bank-row-${detail.key}`}
                    >
                      <div className="flex-1 pr-3">
                        <span className="block font-sans text-[10px] text-slate-400 dark:text-slate-500 uppercase tracking-wider font-semibold">
                          {language === "en" ? detail.labelEn : detail.labelSw}
                        </span>
                        <span className="block font-sans text-sm font-bold text-slate-800 dark:text-slate-200 mt-1 break-words">
                          {detail.value}
                        </span>
                      </div>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleCopy(detail.key, detail.value);
                        }}
                        className="p-2 rounded-lg bg-white dark:bg-slate-700 shadow-sm border border-slate-100 dark:border-slate-600 hover:scale-105 group-hover:bg-primary-50 transition-all focus:outline-none"
                      >
                        {copiedField === detail.key ? (
                          <Check className="w-4 h-4 text-emerald-600" />
                        ) : (
                          <Copy className="w-4 h-4 text-slate-500 hover:text-blue-600" />
                        )}
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Mobile Money Section (M-Pesa / Tigo Pesa) */}
              <div className="p-4 rounded-2xl bg-amber-50/30 dark:bg-amber-950/20 border border-amber-200/50 dark:border-amber-900/50">
                <h4 className="font-sans font-bold text-amber-800 dark:text-amber-400 uppercase text-xs tracking-wider mb-2 flex items-center gap-2">
                  <Smartphone className="w-4 h-4" />
                  {dict.mobileMoneyTitle}
                </h4>
                <p className="font-sans text-xs text-amber-700 dark:text-amber-300 leading-relaxed">
                  {language === "en" ? (
                    <>
                      You can also transfer directly from your local mobile phone to our bank account. 
                      Dial your carrier code (e.g. <b>*150*00#</b> for Vodacom M-Pesa or <b>*150*01#</b> for Tigo Pesa), 
                      choose <b>"Send Money to Bank"</b>, select <b>"Diamond Trust Bank"</b> and input 
                      A/C: <span className="font-bold underline">0257797001</span>.
                    </>
                  ) : (
                    <>
                      Unaweza pia kutuma moja kwa moja kutoka kwenye simu yako kwenda kwenye akaunti yetu. 
                      Piga nambari ya mtandao wako (mfano. <b>*150*00#</b> M-Pesa au <b>*150*01#</b> Tigo Pesa), 
                      chagua <b>"Tuma Pesa Kwenye Benki"</b>, chagua <b>"Diamond Trust Bank"</b> kisha weka 
                      A/C: <span className="font-bold underline">0257797001</span>.
                    </>
                  )}
                </p>
              </div>

              {/* Support Contact */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between p-4 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-800 gap-3">
                <div className="flex items-start gap-2">
                  <Mail className="w-5 h-5 text-emerald-600 mt-0.5 shrink-0" />
                  <div>
                    <h5 className="font-sans font-bold text-xs text-slate-800 dark:text-white uppercase tracking-wider">
                      {dict.receiptContact}
                    </h5>
                    <p className="font-sans text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                      {dict.receiptDesc}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <a
                    href="mailto:info@zaimofoundation.org"
                    className="font-sans font-bold text-sm text-[#0A4D92] hover:underline"
                  >
                    info@zaimofoundation.org
                  </a>
                </div>
              </div>
            </div>

            {/* Footer buttons */}
            <div className="p-4 bg-slate-50 dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800 flex gap-3 justify-end">
              <button
                onClick={closeDonationModal}
                className="px-5 py-2.5 font-sans font-bold text-xs rounded-xl bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-300 dark:hover:bg-slate-700 transition"
              >
                {dict.closeBtn}
              </button>
              <button
                onClick={handleCopyAll}
                className="px-6 py-2.5 font-sans font-bold text-xs text-white rounded-xl bg-gradient-to-r from-[#0A4D92] to-[#2E7D32] hover:opacity-90 active:scale-95 transition shadow-md"
              >
                {dict.copyAll}
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
