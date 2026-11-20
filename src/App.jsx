import React, { useState, useEffect, useRef } from "react";
import { Routes, Route, NavLink, Outlet, useLocation } from "react-router-dom";
import { Volume2, VolumeX, Sparkles } from "lucide-react";
import { AlpanaCorner, MarigoldGarland } from "./components/Motifs";
import Home from "./pages/Home";
import Family from "./pages/Family";
import Events from "./pages/Events";
import Blessings from "./pages/Blessings";

function Layout() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  // Invitation Envelope / Curtain State
  const [isOpened, setIsOpened] = useState(false);
  const [isOpeningAnim, setIsOpeningAnim] = useState(false);

  // Ambient Synthesized Shehnai / Raag Yaman Melody State
  const [isPlayingMusic, setIsPlayingMusic] = useState(false);
  const audioCtxRef = useRef(null);
  const melodyTimerRef = useRef(null);

  // Blessing Shower & Counter State
  const [blessingCount, setBlessingCount] = useState(108);
  const [activePetals, setActivePetals] = useState([]);
  const [justBlessed, setJustBlessed] = useState(false);

  // Interactive Shubho Drishti State
  const [paanRevealed, setPaanRevealed] = useState(false);

  // Countdown Timer State (Target: December 12, 2026, 7:30 PM IST)
  const [timeLeft, setTimeLeft] = useState({
    days: 27,
    hours: 14,
    minutes: 35,
    seconds: 40,
  });

  // Address Copy Feedback
  const [copiedVenue, setCopiedVenue] = useState(null);

  // RSVP Form State
  const [rsvpData, setRsvpData] = useState({
    name: "",
    side: "বরপক্ষ (Groom Side)",
    guests: "2",
    events: "সকল অনুষ্ঠান (All Events)",
  });
  const [rsvpSubmitted, setRsvpSubmitted] = useState(false);

  // Live Ashirwad / Blessings Wall State
  const [blessingsList, setBlessingsList] = useState([
    {
      id: 1,
      name: "সৌমিত্র ও মধুমিতা মুখার্জী",
      relation: "মামা ও মামি",
      message:
        "নবদম্পতিকে জানাই আন্তরিক শুভকামনা ও আশীর্বাদ। তোমাদের নতুন জীবন সুখ, শান্তি ও ভালোবাসায় ভরে উঠুক।",
    },
    {
      id: 2,
      name: "Anirban & Priya Bose",
      relation: "College Friends",
      message:
        "Heartiest congratulations Ritam & Anushka! Cannot wait for the Gaye Holud dance and the grand feast!",
    },
    {
      id: 3,
      name: "দাদু ও ঠাকুমা",
      relation: "Grandparents",
      message: "দুধে-ভাতে থাকো, চিরসুখী হও। ঈশ্বর তোমাদের মঙ্গল করুন।",
    },
  ]);
  const [newWishName, setNewWishName] = useState("");
  const [newWishMessage, setNewWishMessage] = useState("");

  // Load Google Fonts dynamically for authentic Bengali & Regal Typography
  useEffect(() => {
    const link = document.createElement("link");
    link.href =
      "https://fonts.googleapis.com/css2?family=Cinzel+Decorative:wght@700;900&family=Noto+Serif+Bengali:wght@400;600;700;800&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap";
    link.rel = "stylesheet";
    document.head.appendChild(link);
    return () => {
      document.head.removeChild(link);
    };
  }, []);

  // Countdown Timer Effect
  useEffect(() => {
    const targetDate = new Date("2026-12-12T19:30:00+05:30").getTime();
    const updateTimer = () => {
      const now = Date.now();
      const diff = Math.max(0, targetDate - now);
      setTimeLeft({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((diff / 1000 / 60) % 60),
        seconds: Math.floor((diff / 1000) % 60),
      });
    };
    updateTimer();
    const interval = setInterval(updateTimer, 1000);
    return () => clearInterval(interval);
  }, []);

  // Gentle Ambient Background Floating Petals
  useEffect(() => {
    if (!isOpened) return;
    const interval = setInterval(() => {
      const id = Date.now() + Math.random();
      const types = ["marigold", "rose", "dhan"];
      const newPetal = {
        id,
        left: Math.random() * 100,
        duration: 6 + Math.random() * 5,
        size: 10 + Math.random() * 10,
        type: types[Math.floor(Math.random() * types.length)],
      };
      setActivePetals((prev) => [...prev.slice(-24), newPetal]);
    }, 900);
    return () => clearInterval(interval);
  }, [isOpened]);

  // Self-Contained Web Audio API Festive Raag Yaman / Shehnai-style Chime Loop
  const toggleMusic = () => {
    if (isPlayingMusic) {
      if (melodyTimerRef.current) clearInterval(melodyTimerRef.current);
      setIsPlayingMusic(false);
      return;
    }

    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!audioCtxRef.current) {
        audioCtxRef.current = new AudioCtx();
      }
      const ctx = audioCtxRef.current;
      if (ctx.state === "suspended") ctx.resume();

      // Raag Yaman / Kalyan auspicious notes (Sa, Re, Ga, Ma#, Pa, Dha, Ni, Sa')
      const notes = [
        261.63, 293.66, 329.63, 369.99, 392.0, 440.0, 493.88, 523.25,
      ];
      const pattern = [0, 2, 4, 6, 7, 6, 4, 2, 1, 3, 4, 2, 0];
      let step = 0;

      const playNote = () => {
        if (!audioCtxRef.current) return;
        const now = ctx.currentTime;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        // Warm reed-like triangle + sine blend
        osc.type = "triangle";
        const freq = notes[pattern[step % pattern.length]];
        osc.frequency.setValueAtTime(freq, now);

        gain.gain.setValueAtTime(0.001, now);
        gain.gain.exponentialRampToValueAtTime(0.045, now + 0.15);
        gain.gain.exponentialRampToValueAtTime(0.0008, now + 1.1);

        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 1.15);
        step += 1;
      };

      playNote();
      melodyTimerRef.current = setInterval(playNote, 850);
      setIsPlayingMusic(true);
    } catch (e) {
      // Fallback if browser blocks audio
      setIsPlayingMusic(false);
    }
  };

  useEffect(() => {
    return () => {
      if (melodyTimerRef.current) clearInterval(melodyTimerRef.current);
    };
  }, []);

  // Open Invitation Card Handler
  const handleOpenCard = () => {
    setIsOpeningAnim(true);
    triggerBlessingShower(false);
    setTimeout(() => {
      setIsOpened(true);
    }, 650);
  };

  // Trigger Burst of Dhan-Durba (Paddy & Grass) + Marigold & Rose Petals
  const triggerBlessingShower = (incrementCount = true) => {
    if (incrementCount) {
      setBlessingCount((c) => c + 1);
      setJustBlessed(true);
      setTimeout(() => setJustBlessed(false), 1800);
    }
    const burst = Array.from({ length: 28 }).map((_, i) => ({
      id: Date.now() + i + Math.random(),
      left: 10 + Math.random() * 80,
      duration: 3 + Math.random() * 2.5,
      size: 12 + Math.random() * 10,
      type: i % 3 === 0 ? "dhan" : i % 2 === 0 ? "marigold" : "rose",
    }));
    setActivePetals((prev) => [...prev.slice(-20), ...burst]);
  };

  // Copy Venue Address Helper
  const handleCopyAddress = (label, text) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(text).catch(() => {});
    }
    setCopiedVenue(label);
    setTimeout(() => setCopiedVenue(null), 2200);
  };

  // RSVP Submit Handler
  const handleRsvpSubmit = (e) => {
    e.preventDefault();
    if (!rsvpData.name.trim()) return;
    setRsvpSubmitted(true);
    triggerBlessingShower(true);
  };

  // Add Blessing Message Handler
  const handleAddBlessing = (e) => {
    e.preventDefault();
    if (!newWishName.trim() || !newWishMessage.trim()) return;
    const item = {
      id: Date.now(),
      name: newWishName.trim(),
      relation: "শুভানুধ্যায়ী • Well-Wisher",
      message: newWishMessage.trim(),
    };
    setBlessingsList([item, ...blessingsList]);
    setNewWishName("");
    setNewWishMessage("");
    triggerBlessingShower(true);
  };

  // Wedding Events Data
  const weddingEvents = [
    {
      id: "aiburobhat",
      bnTitle: "আইবুড়ো ভাত",
      enTitle: "Aiburobhat (Traditional Pre-Wedding Feast)",
      date: "বৃহস্পতিবার, ১০ই ডিসেম্বর ২০২৬ • Thursday, Dec 10, 2026",
      time: "দুপুর ১:০০ ঘটিকা • 1:00 PM Onwards",
      venue: "Respective Family Residences (Ballygunge & Salt Lake)",
      desc: "The bride and groom savor their final festive meal as bachelors—a royal platter of Pancha Byanjan, Golda Chingri, Ilish, and Payesh blessed by elders.",
      accent: "from-amber-600 to-orange-700",
      badge: "প্রাক-বিবাহ • Pre-Wedding",
    },
    {
      id: "gayeholud",
      bnTitle: "গায়ে হলুদ ও তত্ত্ব",
      enTitle: "Gaye Holud & Tatta Exchange",
      date: "শনিবার, ১২ই ডিসেম্বর ২০২৬ • Saturday, Dec 12, 2026",
      time: "সকাল ৮:৩০ ঘটিকা • 8:30 AM Onwards",
      venue: "Sen Villa Courtyard, Salt Lake Sector-I, Kolkata",
      desc: "A vibrant morning drenched in fragrant turmeric paste, conch shell sounds (Shankhadhwani), ululation (Uludhwani), and beautifully decorated Tatta trays.",
      accent: "from-yellow-500 to-amber-600",
      badge: "শুভ সকাল • Auspicious Morning",
    },
    {
      id: "bibaho",
      bnTitle: "শুভ বিবাহ ও সাত পাক",
      enTitle: "Shubho Bibaho, Shubho Drishti & Saat Paak",
      date: "শনিবার, ১২ই ডিসেম্বর ২০২৬ • Saturday, Dec 12, 2026",
      time: "সন্ধ্যা ৭:৩০ ঘটিকা • 7:30 PM (গোধূলি লগ্ন)",
      venue: "Sovabazar Heritage Rajbari Courtyard, North Kolkata",
      desc: "Arrival of Bor Jatri, seven sacred circles (Saat Paak) on Piri, the magical Shubho Drishti behind betel leaves, Mala Bodol, and Sindoor Daan.",
      accent: "from-red-700 to-rose-900",
      badge: "মূল অনুষ্ঠান • Main Ceremony",
    },
    {
      id: "boubhaat",
      bnTitle: "বৌভাত ও প্রীতিভোজ",
      enTitle: "Bou Bhaat & Grand Reception",
      date: "সোমবার, ১৪ই ডিসেম্বর ২০২৬ • Monday, Dec 14, 2026",
      time: "সন্ধ্যা ৭:০০ ঘটিকা • 7:00 PM Onwards",
      venue: "The Royal Banyan Lawn, Eco Park, New Town, Kolkata",
      desc: "The groom warmly welcomes his bride into her new home with Bhaat-Kapor, followed by an evening of Rabindra Sangeet, adda, and authentic Bengali feast.",
      accent: "from-emerald-700 to-teal-900",
      badge: "প্রীতিভোজ • Grand Feast",
    },
  ];

  return (
    <div
      className="min-h-screen bg-[#FFF8E7] text-[#3B0A0A] relative overflow-x-hidden selection:bg-red-800 selection:text-amber-100"
      style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
    >
      {/* Embedded Keyframe Animations & Font Utilities */}
      <style>{`
        .font-bengali {
          font-family: 'Noto Serif Bengali', serif;
        }
        .font-regal {
          font-family: 'Cinzel Decorative', serif;
        }
        @keyframes sway {
          0%, 100% { transform: rotate(-3.5deg); }
          50% { transform: rotate(3.5deg); }
        }
        .animate-sway {
          animation: sway 4.2s ease-in-out infinite;
        }
        @keyframes floatSlow {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-8px); }
        }
        .animate-float-slow {
          animation: floatSlow 4.5s ease-in-out infinite;
        }
        .animate-float-slow-delayed {
          animation: floatSlow 4.5s ease-in-out 1.2s infinite;
        }
        @keyframes blinkEyes {
          0%, 94%, 100% { transform: scaleY(1); }
          97% { transform: scaleY(0.1); }
        }
        .animate-blink {
          animation: blinkEyes 4.8s infinite;
        }
        @keyframes petalFall {
          0% {
            transform: translateY(-10vh) rotate(0deg) translateX(0px);
            opacity: 0;
          }
          15% {
            opacity: 0.95;
          }
          85% {
            opacity: 0.85;
          }
          100% {
            transform: translateY(105vh) rotate(360deg) translateX(35px);
            opacity: 0;
          }
        }
        .animate-petal {
          animation-name: petalFall;
          animation-timing-function: linear;
          animation-fill-mode: forwards;
        }
        @keyframes pulseGlow {
          0%, 100% { box-shadow: 0 0 0 0 rgba(217, 119, 6, 0.45); }
          50% { box-shadow: 0 0 0 14px rgba(217, 119, 6, 0); }
        }
        .animate-pulse-gold {
          animation: pulseGlow 2.4s infinite;
        }
          @keyframes zoomRapid {
    0%, 100% { transform: scale(1); }
    50% { transform: scale(1.08); }
  }
  .animate-zoom-rapid {
    animation: zoomRapid 0.8s ease-in-out infinite;
  }
      `}</style>

      {/* ====================================================================
          STAGE 1: TRADITIONAL BENGALI INVITATION ENVELOPE / CURTAIN SCREEN
         ==================================================================== */}
      {!isOpened && (
        <div
          className={`fixed inset-0 z-50 flex items-center justify-center p-4 bg-gradient-to-br  from-amber-100 via-yellow-200 to-amber-400 transition-all duration-700 ${
            isOpeningAnim
              ? "opacity-0 scale-105 pointer-events-none"
              : "opacity-100 scale-100"
          }`}
        >
          {/* Decorative Alpana Corners on Envelope */}
          <AlpanaCorner
            className="w-28 h-28 sm:w-40 sm:h-40 text-red-500 fixed top-3 left-3"
            rotate={0}
          />
          <AlpanaCorner
            className="w-28 h-28 sm:w-40 sm:h-40 text-red-500 fixed top-3 right-3"
            rotate={90}
          />
          <AlpanaCorner
            className="w-28 h-28 sm:w-40 sm:h-40 text-red-500 fixed bottom-3 left-3"
            rotate={270}
          />
          <AlpanaCorner
            className="w-28 h-28 sm:w-40 sm:h-40 text-red-500 fixed bottom-3 right-3"
            rotate={180}
          />

          {/* Main Invitation Card Cover */}

          <div
            className="relative w-full max-w-lg text-center rounded-3xl overflow-hidden shadow-2xl"
            style={{
              backgroundImage: "url('/envelopbg1.png')",
              backgroundSize: "100% 100%",
              backgroundPosition: "center",
              backgroundRepeat: "no-repeat",
            }}
          >
            {/* Slight overlay for readability */}
            <div className="absolute inset-0 bg-black/10" />

            {/* All invitation content on top of image */}
            <div className="relative z-10 p-6 sm:p-10 flex flex-col items-center">
              {/* Auspicious Symbol */}
              <div className="w-14 h-14 rounded-full bg-amber-100 text-red-900 flex items-center justify-center shadow-md mb-3 border-2 border-amber-400">
                <span className="font-bengali text-2xl font-bold">卐</span>
              </div>
              {/* Religious Header */}
              <p className="font-bengali text-lg sm:text-xl font-bold text-amber-100 tracking-wide drop-shadow-lg">
                ॥ শ্রী শ্রী প্রজাপতয়ে নমঃ ॥
              </p>
              {/* <p className="text-xs uppercase tracking-[0.25em] text-amber-200 mt-1 font-semibold drop-shadow-lg">
                Shubho Bibaho Invitation
              </p> */}
              <img
                src="/WedGrooms.png"
                alt=""
                className="w-20 object-contain drop-shadow-lg -mb-1"
              />
              {/* Wedding Title */}
              <h1 className="font-bengali text-4xl sm:text-5xl font-extrabold text-amber-100 leading-none -mt-1 drop-shadow-lg">
                শুভ বিবাহ
              </h1>
              {/* Couple Names */}
              {/* Couple Names */}
              <p className="font-regal text-xl sm:text-2xl text-yellow-200 mt-2 font-bold drop-shadow-lg">
                Ritam &amp; Anushka
              </p>
              {/* Banana Tree - EKHON PICHONE / NICHE */}
              <img
                src="/BananaTree.png"
                alt="Banana Tree"
                className="absolute -bottom-2 right-0 w-42 sm:w-46 h-auto object-contain drop-shadow-lg -z-10 opacity-90 pointer-events-none"
              />
              {/* Invitation Message */}
              <p className="font-bengali text-base text-amber-50 mt-3 max-w-sm leading-relaxed drop-shadow-lg">
                “চার হাত এক হওয়ার এই পুণ্য লগ্নে আপনার সপরিবার উপস্থিতি একান্ত
                কাম্য।”
              </p>
              {/* Wedding Date */}
              {/* <div className="mt-4 inline-flex flex-wrap items-center justify-center gap-2 px-4 py-2 rounded-full bg-amber-100/95 border border-amber-300 text-red-950 text-sm font-bold shadow-md">
                <Calendar className="w-4 h-4 text-red-800" />
                <span>১২ই ডিসেম্বর, ২০২৬ • Kolkata</span>
              </div> */}
              {/* Open Invitation Button */}{" "}
              <div
                onClick={handleOpenCard}
                className="relative w-full max-w-md mx-auto cursor-pointer overflow-hidden rounded-xl group animate-zoom-rapid"
              >
                <img
                  src="/buttonlogo.png"
                  alt="Invitation Card"
                  className="w-full h-auto object-cover block"
                />

                {/* Overlay - 2 span image er upore */}
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-1">
                  <Sparkles className="w-5 h-5 text-red-800" />

                  <span className="font-bengali text-lg text-red-950 font-semibold sm:text-lg shadow-xl group-hover:scale-105 transition-all duration-300">
                    নিমন্ত্রণ পত্র খুলুন
                  </span>

                  <span className="text-xs uppercase tracking-wider text-red-950 font-semibold sm:text-sm">
                    Open Card
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ====================================================================
          FLOATING FALLING PETALS & DHAN-DURBA SHOWER LAYER
         ==================================================================== */}
      <div className="fixed inset-0 pointer-events-none z-40 overflow-hidden">
        {activePetals.map((p) => (
          <div
            key={p.id}
            className="absolute -top-6 animate-petal"
            style={{
              left: `${p.left}%`,
              animationDuration: `${p.duration}s`,
            }}
          >
            {p.type === "marigold" && (
              <div
                style={{ width: p.size, height: p.size }}
                className="rounded-full bg-gradient-to-br from-amber-300 to-orange-600 shadow-sm opacity-90"
              />
            )}
            {p.type === "rose" && (
              <div
                style={{ width: p.size, height: p.size * 0.8 }}
                className="rounded-tl-full rounded-br-full bg-gradient-to-br from-rose-500 to-red-800 shadow-sm opacity-85"
              />
            )}
            {p.type === "dhan" && (
              <div
                style={{ width: p.size * 0.45, height: p.size * 1.2 }}
                className="rounded-full bg-gradient-to-b from-yellow-300 to-amber-600 border border-emerald-700/40 rotate-12"
              />
            )}
          </div>
        ))}
      </div>

      {/* Swaying Marigold Garland Header */}
      <MarigoldGarland />

      {/*{/* Floating Ambient Music Toggle Button */}
{/*      <button
        onClick={toggleMusic}
        aria-label="Toggle Festive Melody"
        className="fixed bottom-5 right-5 z-40 flex items-center gap-2 px-4 py-3 rounded-full bg-red-900/95 text-amber-100 border-2 border-amber-400/80 shadow-2xl hover:bg-red-800 transition-all cursor-pointer backdrop-blur-sm"
      >
        {isPlayingMusic ? (
          <>
            <Volume2 className="w-5 h-5 text-amber-300 animate-pulse" />
            <span className="text-xs font-semibold hidden sm:inline">
              রাগ ইমন • Playing
            </span>
          </>
        ) : (
          <>
            <VolumeX className="w-5 h-5 text-amber-300/80" />
            <span className="text-xs font-semibold hidden sm:inline">
              সানাই • Music
            </span>
          </>
        )}
      </button>*/}

{/*      <nav className="relative z-30 pt-20 flex flex-wrap justify-center gap-2 px-4">
        {[["/", "প্রচ্ছদ • Home"], ["/family", "পরিচয় • Family"], ["/events", "অনুষ্ঠান • Events"], ["/blessings", "আশীর্বাদ • Blessings"]].map(([to, label]) => (
          <NavLink key={to} to={to} end={to === "/"} className={({ isActive }) => `px-4 py-2 rounded-full text-sm font-bengali font-semibold border transition-colors ${isActive ? "bg-red-900 text-amber-100 border-amber-400" : "bg-white/80 text-red-900 border-amber-300 hover:bg-amber-100"}`}>{label}</NavLink>
        ))}
      </nav>*/}
      <Outlet context={{ triggerBlessingShower, timeLeft, weddingEvents, copiedVenue, handleCopyAddress, blessingsList, newWishName, setNewWishName, newWishMessage, setNewWishMessage, handleAddBlessing }} />
      <footer className="mt-8 bg-[#3B0404] text-amber-100 py-12 px-4 text-center border-t-4 border-amber-500">
        <div className="max-w-3xl mx-auto">
          <p className="font-bengali text-2xl sm:text-3xl font-bold text-amber-300">
            ॥ ইতি বিনীত — চ্যাটার্জী ও সেন পরিবার ॥
          </p>
          <p className="font-bengali text-base text-amber-100/85 mt-2">
            আপনার স্নেহ ও আশীর্বাদ আমাদের একান্ত কাম্য।
          </p>
          <div className="w-24 h-0.5 bg-amber-500/40 mx-auto my-5" />
          <p className="font-regal text-sm tracking-widest text-amber-400">
            RITAM ♥ ANUSHKA • DECEMBER 2026 • KOLKATA
          </p>
        </div>
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/family" element={<Family />} />
        <Route path="/events" element={<Events />} />
        <Route path="/blessings" element={<Blessings />} />
      </Route>
    </Routes>
  );
}
