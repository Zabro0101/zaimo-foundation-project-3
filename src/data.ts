import { Program, TeamMember, Testimonial, GalleryItem, BlogArticle, MapLocation } from "./types";

export const DICTIONARY = {
  en: {
    brandName: "Zaimo Foundation",
    tagline: "Improving Lives, One Community at a Time",
    subtitle: "Clean water, education support, Islamic learning and emergency relief for families in need across Tanzania.",
    donateNow: "Donate Now",
    exploreWork: "Explore Our Work",
    seeProjects: "See Detailed Projects",
    learnMore: "Learn More",
    watchVideo: "Watch Our Iftar Community Video",
    videoDesc: "Highlights from food distributions, community engagement, and moments of hope during Ramadan in rural Tanzania.",
    missionTitle: "Our Mission",
    visionTitle: "Our Vision",
    programsTitle: "Our Focus Programs",
    programsSubtitle: "Empowering rural Tanzanian communities through tailored sustainable initiatives and urgent care.",
    spotlightTitle: "Project Spotlight",
    spotlightSubtitle: "Bringing Water, Bringing Life",
    impactTitle: "Direct Project Impact",
    teamTitle: "Our Committed Leadership",
    teamSubtitle: "A team of dedicated professionals guiding our grassroots programs based in Tanga, Pemba, and Rufiji.",
    testimonialsTitle: "Voices of Joy & Hope",
    testimonialsSubtitle: "Real stories from the beautiful people and villages we serve across East Africa.",
    donateSectionTitle: "Your Contribution Creates Lasting Change",
    donateSectionDesc: "A small gift can provide clean water, a school uniform, or a warm meal for a family in need.",
    oneTime: "One-Time Gift",
    monthly: "Monthly Support",
    securePayment: "Secure Direct Bank Transfer & Mobile Money",
    mobileMoneyTitle: "Mobile Money Guide (M-Pesa / Tigo Pesa)",
    copiedSuccess: "Copied to clipboard!",
    copyAll: "Copy All Details",
    copyField: "Copy",
    closeBtn: "Close",
    receiptContact: "Request Receipt & Support",
    receiptDesc: "If you need an official receipt or need translation support, contact us at:",
    ctaTitle: "Join Us in Building a Better Future",
    ctaDesc: "Whether through monthly donations, partnerships, or local volunteering, you can make an immediate impact.",
    becomePartner: "Become a Partner",
    volunteerWithUs: "Volunteer With Us",
    galleryTitle: "Our Visual Legacy",
    gallerySubtitle: "Moments of resilience, joy, and collective progress in rural Tanzania.",
    contactInfo: "Contact Information",
    quickLinks: "Quick Links",
    swahili: "Kiswahili",
    english: "English",
    searchPlaceholder: "Search programs, stories, or regions...",
    searchResults: "Search results for",
    noResults: "No matching contents found.",
    interactiveMap: "Interactive Project Map",
    mapSubtitle: "Click on the Tanzanian regions below to see our direct community impact.",
    annualReports: "Annual Transparency & Impact Reports",
    downloadPDF: "Download PDF Report",
    readOnline: "Read Online",
    volunteerFormTitle: "Register as a Local volunteer",
    partnerCarouselTitle: "Our Trusted Grassroot Partners",
    volName: "Full Name",
    volEmail: "Email Address",
    volPhone: "Phone Number (e.g., +255...)",
    volRegion: "Current Region in Tanzania",
    volSubmit: "Submit Volunteer Registration",
    interestArea: "Primary Interest Area",
    latestNews: "News & Community Updates",
    allCategories: "All Operations",
    searchLabel: "Search",
    beforeText: "Before Support",
    afterText: "After Water Well",
  },
  sw: {
    brandName: "Taasisi ya Zaimo",
    tagline: "Kuboresha Maisha, Jamii Moja Baada ya Nyingine",
    subtitle: "Maji safi, msaada wa elimu, mafunzo ya Kiislamu na misaada ya dharura kwa familia zenye mahitaji nchini Tanzania.",
    donateNow: "Changia Sasa",
    exploreWork: "Gundua Kazi Yetu",
    seeProjects: "Angalia Miradi",
    learnMore: "Soma Zaidi",
    watchVideo: "Tazama Video ya Jamii yetu ya Iftar",
    videoDesc: "Vivutio kutoka kwa ugawaji wa chakula, ushirikiano wa jamii, na nyakati za matumaini wakati wa Ramadan nchini Tanzania vijijini.",
    missionTitle: "Muelekeo Wetu (Mission)",
    visionTitle: "Maono Yetu (Vision)",
    programsTitle: "Programu Zetu Muhimu",
    programsSubtitle: "Kuziwezesha jamii za vijijini nchini Tanzania kupitia jitihada endelevu na huduma za dharura.",
    spotlightTitle: "Mradi Unaoangaziwa",
    spotlightSubtitle: "Kuleta Maji, Kuleta Uzima",
    impactTitle: "Matokeo ya Moja kwa Moja",
    teamTitle: "Uongozi Wetu Thabiti",
    teamSubtitle: "Timu ya wataalamu waliojitolea kuongoza programu zetu za mashinani huko Tanga, Pemba, na Rufiji.",
    testimonialsTitle: "Sauti za Furaha na Matumaini",
    testimonialsSubtitle: "Hadithi halisi kutoka kwa watu na vijiji tunavyovitumikia kote Afrika Mashariki.",
    donateSectionTitle: "Mchango Wako Unaleta Mabadiliko ya Kudumu",
    donateSectionDesc: "Zawadi ndogo inaweza kutoa maji safi, sare ya shule, au mlo wa joto kwa familia iliyo katika shida.",
    oneTime: "Mchango wa Mara Moja",
    monthly: "Msaada wa Kila Mwezi",
    securePayment: "Uhamisho Salama wa Benki & Pesa Mtandao",
    mobileMoneyTitle: "Mwongozo wa Pesa Mtandao (M-Pesa / Tigo Pesa)",
    copiedSuccess: "Imekiliwa kwenye ubao wa kunakili!",
    copyAll: "Kili Maelezo Yote",
    copyField: "Kili",
    closeBtn: "Funga",
    receiptContact: "Omba Risiti & Msaada",
    receiptDesc: "Ikiwa unahitaji risiti rasmi au unahitaji msaada wa tafsiri, wasiliana nasi kwa:",
    ctaTitle: "Ungana Nasi Kujenga Mustakabali Mwema",
    ctaDesc: "Iwe kupitia michango ya kila mwezi, ushirikiano, au kujitolea hapa nchini, unaweza kuleta mabadiliko dharura.",
    becomePartner: "Kuwa Mshirika",
    volunteerWithUs: "Jitolee Nasi",
    galleryTitle: "Urithi Wetu wa Picha",
    gallerySubtitle: "Nyakati za ustahimilivu, furaha, na maendeleo ya pamoja vijijini Tanzania.",
    contactInfo: "Mawasiliano",
    quickLinks: "Viungo vya Haraka",
    swahili: "Kiswahili",
    english: "English",
    searchPlaceholder: "Tafuta programu, hadithi au mikoa...",
    searchResults: "Matokeo ya utafutaji wa",
    noResults: "Hakuna yaliyomo yanayolingana yaliyopatikana.",
    interactiveMap: "Ramani ya Mradi Inayoingiliana",
    mapSubtitle: "Bofya kwenye mikoa ya Tanzania hapa chini kuona athari zetu za moja kwa moja mijini na vijijini.",
    annualReports: "Ripoti za Uwazi na Athari za Kila Mwaka",
    downloadPDF: "Pakua Ripoti ya PDF",
    readOnline: "Soma Mtandaoni",
    volunteerFormTitle: "Sajili Kama Mjitoleaji wa Ndani",
    partnerCarouselTitle: "Washirika Wetu wa Mashinani Wanaoaminika",
    volName: "Majina Kamili",
    volEmail: "Barua Pepe",
    volPhone: "Nambari ya Simu (mfano. +255...)",
    volRegion: "Mkoa wa Sasa nchini Tanzania",
    volSubmit: "Wasilisha Usajili wa Kujitolea",
    interestArea: "Eneo Kuu la Nia",
    latestNews: "Habari & Taarifa za Jamii",
    allCategories: "Shughuli Zote",
    searchLabel: "Tafuta",
    beforeText: "Kabla ya Msaada",
    afterText: "Baada ya Kisima cha Maji",
  }
};

export const STATISTICS = [
  { value: "7+", labelEn: "Water Wells Built", labelSw: "Visima vya Maji Vilivyojengwa", icon: "Droplet" },
  { value: "2,000+", labelEn: "Qurban Meat Distributed", labelSw: "Mifuko ya Qurban Ilivyogawiwa", icon: "Gift" },
  { value: "1,000+", labelEn: "Emergency Food Delivered", labelSw: "Vikapu vya Chakula vya Dharura", icon: "HeartHandshake" },
  { value: "Thousands", labelEn: "Lives Directly Impacted", labelSw: "Maisha Yaliyoguswa", icon: "Sparkles" },
];

export const PROGRAMS: Program[] = [
  {
    id: "prog-education",
    titleEn: "Education & Literacy Support",
    titleSw: "Elimu na Msaada wa Kujisomea",
    descEn: "Renovations and sponsorships improved learning environments and opened higher-education opportunities, especially for girls and women in STEM. School repairs, sanitation upgrades, and school supplies sponsorships increased attendance and high-grade long-term prospects.",
    descSw: "Ukarabati na udhamini umeboresha mazingira ya kujifunzia na kufungua fursa za elimu ya juu, haswa kwa wasichana na wanawake katika masomo ya sayansi (STEM). Ukarabati wa shule, maboresho ya usafi, na udhamini uliongeza mahudhurio.",
    image: "https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=1200",
    linkTextEn: "Learn More",
    linkTextSw: "Soma Zaidi",
    category: "education",
  },
  {
    id: "prog-food",
    titleEn: "Food Assistance Initiatives",
    titleSw: "Mipango ya Msaada wa Chakula",
    descEn: "Ramadan Iftar distributions delivered hundreds of nutritious rice, lentil, and flour food hampers across rural regions in Tanga, improving family nutrition and directly supporting vulnerable households during the holy month.",
    descSw: "Ugawaji wa Iftar wakati wa Ramadhani ulisambaza mamia ya vikapu vya chakula vyenye lishe ya mchele, dengu, na unga katika mikoa ya vijijini huko Tanga, kuboresha lishe ya kifamilia na kusaidia kaya zilizo hatarini.",
    image: "https://images.unsplash.com/photo-1542810634-71277d95dcbb?q=80&w=1200",
    linkTextEn: "Learn More",
    linkTextSw: "Soma Zaidi",
    category: "food",
  },
  {
    id: "prog-qurban",
    titleEn: "Qurban Meat Distribution",
    titleSw: "Ugawaji wa Nyama ya Qurban",
    descEn: "Over 2,000 fresh and healthy meat parcels were processed and distributed in 2024 to vulnerable households, directly supporting local livestock suppliers and strengthening joyous community Eid celebrations.",
    descSw: "Zaidi ya pakiti 2,000 za nyama safi na yenye afya zilichakatwa na kusambazwa mwaka 2024 kwa kaya zilizo hatarini, zikisaidia moja kwa moja wafugaji wa ndani na kuimarisha sherehe za jamii za Eid.",
    image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?q=80&w=1200",
    linkTextEn: "Learn More",
    linkTextSw: "Soma Zaidi",
    category: "food",
  },
  {
    id: "prog-emergency",
    titleEn: "Emergency Relief Response",
    titleSw: "Msaada na Uokoaji wa Dharura",
    descEn: "During the devastating Rufiji hurricane response, over 1,000 emergency food and hygiene hampers were fully distributed in direct coordination with local disaster response authorities and trusted grassroot partners.",
    descSw: "Wakati wa majanga ya kimbunga na mafuriko ya Rufiji, zaidi ya vikapu 1,000 vya chakula cha dharura na usafi vilisambazwa kwa ushirikiano wa moja kwa moja na mamlaka za mitaa na washirika waaminifu mashinani.",
    image: "https://images.unsplash.com/photo-1531266752426-aad472b7bbf4?q=80&w=1200",
    linkTextEn: "Learn More",
    linkTextSw: "Soma Zaidi",
    category: "general",
  },
  {
    id: "prog-plans2025",
    titleEn: "Visionary Plans for 2025",
    titleSw: "Mipango ya Maono ya Mwaka 2025",
    descEn: "Scale our reach, strengthen our localized digital presence, professionalize operational capacities, and expand into rural health accessibility, vocational skills training center constructions, and micro-agricultural initiatives.",
    descSw: "Kuongeza wigo wa miradi yetu, kuimarisha mfumo wetu wa kidijitali, kuongeza uwezo wa kiutendaji, na kupanua wigo hadi kufikia afya vijijini, ujenzi wa vituo vya mafunzo ya ufundi stadi, na kilimo endelevu.",
    image: "https://images.unsplash.com/photo-1516627145497-ae6968895b74?q=80&w=1200",
    linkTextEn: "Learn More",
    linkTextSw: "Soma Zaidi",
    category: "general",
  },
  {
    id: "prog-water2024",
    titleEn: "Water Projects Legacy",
    titleSw: "Miradi ya Maji Safi",
    descEn: "Multiple community deep-bore water wells and school specialized water sanitation systems delivered uninterrupted, secure clean water access to thousands of ecstatic rural school children and local families.",
    descSw: "Visima vingi vya maji marefu na mifumo maalumu ya usafi wa maji ya shule ilitoa huduma endelevu na salama ya maji safi kwa maelfu ya watoto wa shule za vijijini na familia za wenyeji.",
    image: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?q=80&w=1200",
    linkTextEn: "See Detailed Projects",
    linkTextSw: "Angalia Miradi",
    category: "water",
  }
];

export const SPOTLIGHT = {
  titleEn: "The Mkinga Water Wells Project",
  titleSw: "Mradi wa Visima vya Maji Mkinga",
  subtitleEn: "Bringing Water, Bringing Life",
  subtitleSw: "Kuleta Maji, Kuleta Uzima",
  storyEn1: "In Mkinga District, access to clean water was a daily struggle. Women and girls often walked up to 10 kilometers every single day to collect water that was frequently turbid, contaminated, and unsafe for consumption.",
  storyEn2: "With direct support from international partners and generous individual donors, Zaimo Foundation successfully constructed seven physical community water wells that now provide safe, filtered, and reliable water access to thousands of residents.",
  storySw1: "Katika Wilaya ya Mkinga, kupata maji safi ilikuwa changamoto ya kila siku. Wanawake na wasichana mara nyingi walitembea hadi kilomita 10 kila siku kuteka maji ambayo mara nyingi yalikuwa machafu na yasiyo salama.",
  storySw2: "Kwa msaada wa moja kwa moja kutoka kwa washirika na wafadhili wetu, Taasisi ya Zaimo imefanikiwa kujenga visima saba vya maji vya jamii ambavyo sasa vinatoa maji salama na ya kuaminika kwa maelfu ya wakazi.",
  images: {
    before: "https://images.unsplash.com/photo-1542810634-71277d95dcbb?q=80&w=600", // collection from traditional muddy source
    after: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?q=80&w=600", // drinking safe tap water
  },
  impactsEn: [
    "Reduced waterborne diseases significantly",
    "Increased local girl school attendance",
    "Improved daily physical quality of life",
    "More micro-economic opportunities for women",
    "Enhanced long-term community wellbeing",
    "Sustainable and self-maintained water access"
  ],
  impactsSw: [
    "Kupunguza magonjwa ya maji kwa kiasi kikubwa",
    "Kuongeza mahudhurio ya wasichana shuleni",
    "Kuboresha ubora wa maisha ya kila siku",
    "Fursa zaidi za kiuchumi kwa wanawake vijijini",
    "Kuimarisha ustawi wa muda mrefu wa jamii",
    "Maji endelevu yanayotunzwa na jamii yenyewe"
  ]
};

export const TEAM: TeamMember[] = [
  {
    name: "Mohamed Athman",
    roleEn: "Chairman",
    roleSw: "Mwenyekiti",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=300",
    bioEn: "Co-founder of Zaimo Foundation, possessing over 15 years of humanitarian management experience in East Africa. Dedicated to rural empowerment.",
    bioSw: "Mwasisi mwenza wa Taasisi ya Zaimo, mwenye uzoefu wa zaidi ya miaka 15 katika usimamizi wa kibinadamu Afrika Mashariki. Amejitolea kuinua vijiji."
  },
  {
    name: "Abdallah Mohamed",
    roleEn: "Treasurer",
    roleSw: "Mhazini",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=300",
    bioEn: "Financial strategist with deep background in charity accounting audits. Leads transparent allocations for our donor funds.",
    bioSw: "Mtaalamu wa masuala ya fedha mwenye uzoefu katika ukaguzi wa mashirika ya msaada. Anaongoza mgao wa uwazi wa fedha za wafadhili."
  },
  {
    name: "Mohamed Athumani Mponda",
    roleEn: "Secretary",
    roleSw: "Katibu",
    image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=300",
    bioEn: "Coordinates on-the-ground project monitoring and maintains external relations with government agencies and village authorities.",
    bioSw: "Anaratibu ufuatiliaji wa miradi ya nyanjani na kudumisha uhusiano na mashirika ya serikali na mamlaka za vijiji."
  },
  {
    name: "Zaina Mohamed",
    roleEn: "Executive Board Member",
    roleSw: "Mjumbe wa Bodi ya Utendaji",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=300",
    bioEn: "Advocate for girls' specialized standard education and sanitation hygiene programs. Leads our Tanga female literacy campaigns.",
    bioSw: "Mwanaharakati wa elimu ya juu ya wasichana na programu za usafi. Anaongoza kampeni zetu za kukuza kisomo mkoani Tanga."
  },
  {
    name: "Ismail Mohamed",
    roleEn: "Representative & Coordinator",
    roleSw: "Mwakilishi na Mratibu",
    image: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?q=80&w=300",
    bioEn: "Focuses on remote field scouting, deep well mechanical audits, and logistics coordination for emergency disasters.",
    bioSw: "Anajikita katika ukaguzi wa kijijini mbali sana, usimamizi wa visima, na uratibu wa usafirishaji wakati wa misaada ya dharura."
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    textEn: "The new clean water well has completely transformed our community. My children are healthier, and I now have ample time to farm crops and sell fresh produce at the market. We are eternally grateful to Zaimo Foundation.",
    textSw: "Kisima kipya cha maji safi kimebadilisha kabisa jamii yetu. Watoto wangu wana afya bora sasa, na nina wakati wa kutosha kulima na kuuza mboga zangu sokoni. Tunashukuru sana Taasisi ya Zaimo.",
    authorEn: "Fatima",
    authorSw: "Fatima",
    locationEn: "Mkinga Village, Tanga",
    locationSw: "Kijiji cha Mkinga, Tanga"
  },
  {
    textEn: "My daughter can now attend community schooling every single day. Previously, she would have to bypass lessons to trek miles fetching muddy stream water. Now she studies continuously and dreams of becoming a secondary teacher.",
    textSw: "Binti yangu anaweza kwenda shule kila siku sasa. Hapo awali, alilazimika kukosa masomo ili kutembea maili nyingi kuteka maji ya mto yenye matope. Sasa anasoma vizuri na ana ndoto ya kuwa mwalimu wa sekondari.",
    authorEn: "Aisha",
    authorSw: "Aisha",
    locationEn: "Pemba Island",
    locationSw: "Kisiwa cha Pemba"
  },
  {
    textEn: "During the severe flash floods, we unfortunately lost our entire crop harvest. The immediate emergency food hampers from Zaimo Foundation were a sheer physical lifeline for my family. They truly gave us optimism when all hope was lost.",
    textSw: "Wakati wa mafuriko makubwa ya ghafla, kwa bahati mbaya tulipoteza mavuno yetu yote ya mazao. Vikapu vya dharura vya chakula kutoka Taasisi ya Zaimo vilikuwa wokovu kwa familia yangu. Walitupa matumaini wakati yote yamepotea.",
    authorEn: "Juma",
    authorSw: "Juma",
    locationEn: "Rufiji Delta, Coast",
    locationSw: "Mto Rufiji, Pwani"
  }
];

export const GALLERY: GalleryItem[] = [
  {
    id: "g-1",
    category: "water",
    captionEn: "Completing construction is verified by clean sparkling water flow in Mkinga.",
    captionSw: "Kukamilika kwa ujenzi kunathibitishwa na mtiririko wa maji safi huko Mkinga.",
    image: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?q=80&w=800"
  },
  {
    id: "g-2",
    category: "education",
    captionEn: "Primary children celebrating school supply packages and fresh school repairs.",
    captionSw: "Watoto wa shule ya msingi wakisherehekea paket za vifaa na ukarabati mpya.",
    image: "https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=800"
  },
  {
    id: "g-3",
    category: "food",
    captionEn: "Joyous Eid parcel preparation using strictly local organic Tanzanian livestock.",
    captionSw: "Maandalizi ya paket za Eid kwa ushirikiano na wafugaji wetu wa ndani.",
    image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?q=80&w=800"
  },
  {
    id: "g-4",
    category: "emergency",
    captionEn: "Rufiji community relief distribution loaded onto offroad utility transports.",
    captionSw: "Ugawaji wa dharura wa Rufiji ukisafirishwa kwenye magari maalum ya porini.",
    image: "https://images.unsplash.com/photo-1531266752426-aad472b7bbf4?q=80&w=800"
  },
  {
    id: "g-5",
    category: "education",
    captionEn: "Safe community playground and sanitary water infrastructure upgrade.",
    captionSw: "Uwanja salama wa michezo na uboreshaji wa miundombinu ya maji ya shule.",
    image: "https://images.unsplash.com/photo-1516627145497-ae6968895b74?q=80&w=800"
  },
  {
    id: "g-6",
    category: "community",
    captionEn: "Field planning and inspection sessions with Tanga village representative councils.",
    captionSw: "Vikao vya upangaji wa nyanjani na mabaraza ya wawakilishi wa vijiji vya Tanga.",
    image: "https://images.unsplash.com/photo-1542810634-71277d95dcbb?q=80&w=800"
  }
];

export const MAP_LOCATIONS: MapLocation[] = [
  {
    id: "loc-mkinga",
    name: "Mkinga & Tanga",
    x: 75,
    y: 35,
    projectsEn: ["7 Deep Wells Powered", "Ramadan Feedings", "Madrasa Repairs"],
    projectsSw: ["Visima Marefu 7 Vyaendeshwa", "Milo ya Iftar ya Ramadhani", "Ukarabati wa Madrasa"],
    status: "completed"
  },
  {
    id: "loc-pemba",
    name: "Pemba Island",
    x: 84,
    y: 28,
    projectsEn: ["Clean Water Stations", "Scholarships for STEM Girls"],
    projectsSw: ["Vituo Vya Maji Safi", "Udhamini wa Masomo ya Sayansi kwa Wasichana"],
    status: "active"
  },
  {
    id: "loc-rufiji",
    name: "Rufiji District",
    x: 68,
    y: 55,
    projectsEn: ["1,000+ Emergency Supplies Delivered", "Flood Recovery Plans"],
    projectsSw: ["Vikapu vya Dharura Vilisambazwa", "Mipango ya Kukabiliana na Mafuriko"],
    status: "completed"
  },
  {
    id: "loc-singida",
    name: "Central Zone (Planned)",
    x: 42,
    y: 45,
    projectsEn: ["New Water Wells Surveying", "Vocational Training Site"],
    projectsSw: ["Utafiti wa Visima Vipya", "Kituo cha Mafunzo ya Ufundi Stadi"],
    status: "planned"
  }
];

export const ANNUAL_REPORTS = [
  {
    year: "2024",
    titleEn: "Annual Impact & Financial Stewardship 2024",
    titleSw: "Ripoti ya Athari na Fedha za Mwaka 2024",
    size: "2.4 MB",
    highlightsEn: "Audit verified: 91% donation ratio directly committed to field work.",
    highlightsSw: "Kaguzi imethibitisha: 91% ya michango yote imeenda moja kwa moja kwenye miradi ya vijijini."
  },
  {
    year: "2023",
    titleEn: "Water & Community Resilience Report 2023",
    titleSw: "Ripoti ya Maji na Ustahimilivu wa Jamii 2023",
    size: "1.8 MB",
    highlightsEn: "Details our initial deep water wells program in Pemba & Rufiji.",
    highlightsSw: "Inaeleza programu yetu ya mwanzo ya visima vya maji huko Pemba na Rufiji."
  }
];

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    id: "art-1",
    date: "May 12, 2026",
    categoryEn: "Clean Water",
    categorySw: "Maji Safi",
    titleEn: "How Deep Wells Spark Economic Hope for Rural Women",
    titleSw: "Jinsi Visima Marefu Vinavyowapa Matumaini ya Kiuchumi Wanawake Vijijini",
    summaryEn: "A deep dive into Mkinga District's incredible shift from walking hours in the sun to establishing small agricultural micro-farms.",
    summarySw: "Tathmini ya kina jinsi Wilaya ya Mkinga ilivyobadilika kutoka kutembea masaa mengi juani hadi kuanzisha miradi midogo ya kilimo vijijini.",
    contentEn: "We explored how clean water wells constructed in late 2024 has directly resulted in an 80% decrease in waterborne illnesses. Furthermore, the 4 hours saved daily by local matriarchs have been redirected to cultivating vegetables and weaving local artisanal crafts, providing their families with continuous direct secondary income stream.",
    contentSw: "Tulichunguza jinsi visima vya maji safi vilivyojengwa mwishoni mwa mwaka 2024 vilivyosababisha kupungua kwa 80% ya magonjwa yatokanayo na maji machafu. Zaidi ya hayo, masaa 4 yanayookolewa kila siku na kina mama sasa yanaelekezwa kwenye kilimo cha mboga na ufumaji, na kuwapa kipato cha ziada.",
    image: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?q=80&w=400",
    readTime: "4 min read"
  },
  {
    id: "art-2",
    date: "April 02, 2026",
    categoryEn: "Education",
    categorySw: "Elimu",
    titleEn: "Refurbishing Rural Madrasas: Creating Conducive Spaces",
    titleSw: "Ukarabati wa Madrasa za Vijijini: Kuunda Mazingira Wezeshi",
    summaryEn: "Our latest educational project upgrades sanitation toilets and installs solar lamps in local Tanga classrooms.",
    summarySw: "Mradi wetu wa hivi karibuni wa elimu unaboresha vyoo vya usafi na kufunga taa za jua za solar katika madarasa ya Tanga.",
    contentEn: "Islamic literacy and secure, safe learning environments go hand-in-hand. By ensuring access to high-quality solar lighting and renovated tiled environments, attendance rates have risen tremendously. Girls are now participating fully, protected by safe private sanitation rooms engineered directly on ground.",
    contentSw: "Elimu thabiti na mazingira salama ya kujifunzia yanaenda pamoja. Kwa kuhakikisha upatikanaji wa taa bora za sola na mazingira yaliyokarabatiwa kwa marumaru, viwango vya mahudhurio vimepanda sana. Wasichana sasa wanashiriki kikamilifu wakilindwa na vyoo salama vya faragha.",
    image: "https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=400",
    readTime: "5 min read"
  },
  {
    id: "art-3",
    date: "March 15, 2026",
    categoryEn: "Emergency Relief",
    categorySw: "Msaada wa Dharura",
    titleEn: "Lessons from our Rufiji Hurricane Recovery Deployment",
    titleSw: "Mafunzo Kutokana na Misaada ya Kimbunga na Mafuriko Huko Rufiji",
    summaryEn: "A recap of our immediate supply distribution that saved dozens of families from nutritional crisis.",
    summarySw: "Muhtasari wa usambazaji wetu wa haraka wa chakula uliookoa makumi ya familia kutoka kwenye njaa kali.",
    contentEn: "When extreme flooding struck the remote Rufiji basin, local partners responded inside 48 hours. The coordination framework allowed immediate deployment of over 1,000 emergency kits containing direct wheat flour, multi-vitamins, clean clothing garments, and custom water purification treatment tables to prevent water cholera epidemics.",
    contentSw: "Wakati mafuriko makubwa yalipotokea katika bonde la Rufiji, washirika wetu walijibu ndani ya masaa 48. Mfumo wetu uliwezesha usambazaji wa haraka wa zaidi ya vifurushi 1,000 vyenye unga wa ngano, virutubisho, nguo safi, na vidonge vya kusafisha maji kuzuia kipindupindu.",
    image: "https://images.unsplash.com/photo-1531266752426-aad472b7bbf4?q=80&w=400",
    readTime: "6 min read"
  }
];

export const PARTNERS = [
  { name: "Diamond Trust Bank (T) Ltd", logo: "DTB" },
  { name: "Zanzibar Humanitarian Society", logo: "ZHS" },
  { name: "Tanzania Community Development Directorate", logo: "TCDD" },
  { name: "East Africa Well Association", logo: "EAWA" }
];
