/* ==========================================================================
   CENTRAL DATA — edit anything here and it changes across the whole app.
   Runtime changes: useSite().setData({...}) or useSite().updateEvent(id, {...})
   ========================================================================== */

/* ==========================================================================
   CENTRAL DATA — edit anything here and it changes across the whole app.
   Runtime changes: useSite().setData({...}) or useSite().updateEvent(id, {...})
   ========================================================================== */

export const siteData = {
  couple: {
    groomEn: "Mintu",
    brideEn: "Rinku",
    namesLine: "Mintu & Rinku",
    footerFamilies: "মান্না পরিবার",
    footerLine: "MINTU ♥ RINKU • JANUARY 2027 • BAGNAN, HOWRAH",
  },

  // Countdown target + labels
  wedding: {
    dateISO: "2027-01-26T18:30:00+05:30",
    dateLabel: "Tuesday, 26th January 2027 • ১১ই মাঘ, ১৪৩৩ বঙ্গাব্দ",
  },

  mapsLink:
    "https://maps.app.goo.gl/vrgRLPooFLVkDgoM9",

  // Media paths (files live in /public)
  media: {
    homeVideo: "/video3.mp4",
    familyVideo: "/video2.mp4",
    eventsVideo: "/video1.mp4",
  },

  families: {
    groom: {
      image: "/family1.png",
      bnName: "কল্যাণীয় মিন্টু",
      enName: "Mintu Santra",
      bnParents: ["স্বর্গীয় বিশ্বজিৎ সাঁতরা ও শ্রীমতী তাপসী সাঁতরার", "পুত্র"],
      enParents: "Son of Late Bishwajit & Mrs. Tapasi Santra",
      location: "বাঁটুল, বাগনান, হাওড়া • Bantul, Bagnan, Howrah",
    },
    bride: {
      image: "/family2.png",
      bnName: "কল্যাণীয়া রিঙ্কু",
      enName: "Rinku Manna",
      bnParents: [
        "শ্রীযুক্ত প্রদীপ কুমার মান্না ও শ্রীমতী শিপ্রা মান্নার",
        "কনিষ্ঠা কন্যা",
      ],
      brother: "সুদীপ কুমার মান্না",
      enBrother: "Sudip Kumar Manna",
      enParents:
        "Daughter of Mr. Pradeep Kumar & Mrs. Shipra Manna",
      location:
        "খালোড়, দক্ষিণ পল্লী, বাগনান, হাওড়া • Khalor, Dakshin Pally, Bagnan, Howrah",
    },
    screenshort1: { image: "/screenshort1.png" },
    screenshort2: { image: "/screenshort2.png" },
  },

  events: [
    {
      id: "aiburobhat",
      image: "/iburo_vat.jpg",
      bnTitle: "আইবুড়ো ভাত",
      enTitle: "Aiburobhat (Traditional Pre-Wedding Feast)",
      date: "মঙ্গলবার, ২৫শে জানুয়ারি ২০২৭ • Tuesday, Jan 25, 2027",
      time: "দুপুরে",
      venue: "শিবালয় ম্যারেজ হল, খালোড় কালীবাড়ি, বাগনান, হাওড়া",
      desc: "অবিবাহিত জীবনের শেষ বিশেষ আয়োজনে গুরুজনদের আশীর্বাদে পঞ্চব্যঞ্জন, মাছ, মিষ্টি ও পায়েসের রাজকীয় আপ্যায়ন।",
      accent: "from-red-700 to-rose-900",
      badge: "প্রাক-বিবাহ ",
    },
    {
      id: "gayeholud",
      image: "/haldi.jpg",
      bnTitle: "গায়ে হলুদ ও তত্ত্ব",
      enTitle: "Gaye Holud & Tatta Exchange",
      date: "মঙ্গলবার, ২৬শে জানুয়ারি ২০২৭ • Tuesday, Jan 26, 2027",
      time: "সকালে • Morning",
      venue: "শিবালয় ম্যারেজ হল, খালোড় কালীবাড়ি, বাগনান, হাওড়া",
      desc: "শাঁখ, উলুধ্বনি ও মঙ্গল পরিবেশে সুগন্ধি হলুদ ছোঁয়ানো এবং সাজানো তত্ত্ব আদান-প্রদানের আনন্দময় রীতি।",
      accent: "from-yellow-500 to-amber-600",
      badge: "শুভ সকাল • Auspicious Morning",
    },
    {
      id: "bibaho-o-apayon",
      image: "/biea.jpg",
      bnTitle: "শুভ বিবাহ ও অতিথি আপ্যায়ন",
      enTitle: "Shubho Bibaho & Reception",
      date: "মঙ্গলবার, ২৬শে জানুয়ারি ২০২৭ • Tuesday, Jan 26, 2027",
      time: "সন্ধ্যা • Evening",
      venue: "শিবালয় ম্যারেজ হল, খালোড় কালীবাড়ি, বাগনান, হাওড়া",
      desc: "মঙ্গল শঙ্খ ও সানাইয়ের সুরে এবং বৈদিক মন্ত্রোচ্চারণে অগ্নিদেবতা ও প্রজাপতি ঋষিকে সাক্ষী রেখে শুভ পরিণয় ও অতিথি আপ্যায়ন।",
      accent: "from-red-700 to-rose-900",
      badge: "শুভ বিবাহ • Wedding",
    },
  ],

  // Seed blessings (visitor-added ones are stored separately and shown on top)
  blessings: [],

  defaultWellWisherRelation: "শুভানুধ্যায়ী • Well-Wisher",
  blessingCountStart: 0,

  rsvpDefaults: {
    name: "",
    side: "বরপক্ষ (Groom Side)",
    guests: "2",
    events: "শুভ বিবাহ ও অতিথি আপ্যায়ন (Wedding & Reception)",
  },
};
