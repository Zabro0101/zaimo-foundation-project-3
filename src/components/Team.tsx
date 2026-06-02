import React from "react";
import { motion } from "motion/react";
import { ShieldCheck, Mail, Linkedin, Twitter } from "lucide-react";
import { useApp } from "../context/AppContext";
import { TEAM, DICTIONARY } from "../data";

export const Team: React.FC = () => {
  const { language } = useApp();
  const dict = DICTIONARY[language];

  return (
    <section className="py-24 bg-slate-50 dark:bg-slate-900 transition-colors duration-300" id="team">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#0A4D92]/10 dark:bg-[#0A4D92]/25 text-[#0A4D92] dark:text-[#C5A028] font-sans text-[10px] font-black uppercase tracking-wider mb-3"
          >
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>{language === "en" ? "Grassroot Stewards" : "Uongozi Thabiti"}</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-h2 text-3xl sm:text-4xl text-slate-900 dark:text-white uppercase font-black"
          >
            {dict.teamTitle}
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="font-sans text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-3 font-semibold"
          >
            {dict.teamSubtitle}
          </motion.p>
        </div>

        {/* Dynamic Leadership grid - 5 members */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6" id="team-cards-row">
          {TEAM.map((member, index) => {
            const role = language === "en" ? member.roleEn : member.roleSw;
            const bio = language === "en" ? member.bioEn : member.bioSw;

            return (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -6 }}
                className="bg-white dark:bg-slate-950 rounded-2xl overflow-hidden border border-slate-100 dark:border-slate-800 shadow-md hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
                id={`team-box-${member.name.replace(/\s+/g, "-").toLowerCase()}`}
              >
                {/* Visual Area */}
                <div>
                  <div className="relative aspect-square w-full bg-slate-300 overflow-hidden">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-103"
                      referrerPolicy="no-referrer"
                    />
                    
                    {/* Dark gradient blur over image bottom */}
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/0 to-transparent opacity-90" />
                    
                    {/* Social links float overlay */}
                    <div className="absolute bottom-3 left-0 right-0 flex justify-center gap-2.5 translate-y-8 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 z-10 select-none">
                      <a href="#" className="p-1.5 bg-white hover:bg-[#C5A028] hover:text-white text-slate-900 rounded-lg hover:scale-110 transition shadow-sm" aria-label="Twitter">
                        <Twitter className="w-3.5 h-3.5" />
                      </a>
                      <a href="#" className="p-1.5 bg-white hover:bg-[#0A4D92] hover:text-white text-slate-900 rounded-lg hover:scale-110 transition shadow-sm" aria-label="LinkedIn">
                        <Linkedin className="w-3.5 h-3.5" />
                      </a>
                      <a href={`mailto:info@zaimofoundation.org?subject=Inquiry for ${member.name}`} className="p-1.5 bg-white hover:bg-[#2E7D32] hover:text-white text-slate-900 rounded-lg hover:scale-110 transition shadow-sm" aria-label="Email">
                        <Mail className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>

                  {/* Profile info */}
                  <div className="p-4 sm:p-5 text-center sm:text-left space-y-1">
                    <h3 className="font-sans font-extrabold text-sm text-slate-900 dark:text-white leading-tight uppercase">
                      {member.name}
                    </h3>
                    <span className="block font-sans text-[10px] text-emerald-600 dark:text-emerald-400 font-extrabold tracking-wider uppercase">
                      {role}
                    </span>
                    <p className="font-sans text-[10px] text-slate-550 dark:text-slate-400 leading-relaxed pt-2 font-medium">
                      {bio}
                    </p>
                  </div>
                </div>

                {/* Card footer decorative status line */}
                <div className="h-1 bg-gradient-to-r from-[#0A4D92] via-[#2E7D32] to-[#C5A028] w-full transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
