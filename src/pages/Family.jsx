import React, { useRef, useEffect } from "react";
import { Link, useOutletContext } from "react-router-dom";
import { Calendar, Clock, MapPin, Sparkles, Copy, Check, Send, ChevronDown, ExternalLink } from "lucide-react";
import { AlpanaCorner, AlpanaDivider, RevealSection } from "../components/Motifs";

export default function Family() {
  const { timeLeft } = useOutletContext();
  const videoRef = useRef(null);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.muted = true;
      videoRef.current.play().catch(() => {});
    }
  }, []);

  return (<>
      {/* ================= VIDEO SECTION - TOP - 9:16 ================= */}
      <section className="pt-20 sm:pt-12 pb-4 px-4">
        <RevealSection className="max-w-4xl mx-auto">
          <div className="flex flex-col items-center text-center">
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-emerald-800">
              আন্তরিক আমন্ত্রণ • Family Invitation
            </span>
            <h2 className="font-bengali text-2xl sm:text-3xl font-bold text-red-900 mt-2">
              আমাদের গল্প • Our Story
            </h2>
            <p className="text-xs tracking-[0.2em] uppercase text-stone-500 font-semibold mt-1 mb-6">
              Ritam &amp; Anushka
            </p>

            <div className="relative w-full max-w- sm:max-w-">
              {/* Decorative frame */}
              <div className="absolute -inset-2 rounded- border-2 border-amber-500/40 pointer-events-none" />
              <div className="absolute -inset-4 rounded-[2.2rem] border border-red-300/30 pointer-events-none" />

              <div className="relative overflow-hidden rounded-[1.8rem] shadow-2xl bg-black aspect-[9/16] border-4 border-white">
                <video
                  ref={videoRef}
                  className="w-full h-full object-cover pointer-events-none"
                  src="/video1.mp4"
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="auto"
                  controls={false}
                  disablePictureInPicture
                  disableRemotePlayback
                  onContextMenu={(e) => e.preventDefault()}
                />
                {/* Soft bottom gradient */}
                <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/40 to-transparent pointer-events-none" />
                <p className="absolute bottom-4 left-0 right-0 text-center font-bengali text-white text-sm drop-shadow-md pointer-events-none">
                  শুভ পরিণয় • 12.12.2026
                </p>
              </div>
            </div>
          </div>
        </RevealSection>
      </section>
      {/* ================= VIDEO END ================= */}

<section className="relative py-12 sm:py-16 px-4 overflow-hidden">
  {/* ===== Animated Background ===== */}
  <div className="absolute inset-0 pointer-events-none">
    <div className="absolute -top-20 -left-20 w-72 h-72 bg-amber-300/30 rounded-full blur-3xl animate-pulse" />
    <div className="absolute top-1/2 -right-20 w-80 h-80 bg-rose-300/30 rounded-full blur-3xl animate-pulse delay-500" />
    <div className="absolute bottom-0 left-1/3 w-72 h-72 bg-emerald-200/30 rounded-full blur-3xl animate-pulse delay-1000" />
    {/* Floating petals / sparkles */}
    <span className="absolute left-[8%] top-[15%] text-2xl animate-bounce">🌸</span>
    <span className="absolute right-[10%] top-[25%] text-2xl animate-bounce delay-300">✨</span>
    <span className="absolute left-[12%] bottom-[15%] text-2xl animate-bounce delay-700">🌺</span>
    <span className="absolute right-[14%] bottom-[20%] text-2xl animate-bounce delay-1000">💛</span>
    <span className="absolute left-1/2 top-[8%] text-xl animate-[spin_8s_linear_infinite]">❀</span>
  </div>

  <RevealSection className="max-w-4xl mx-auto relative z-10">
    {/* ===== Main Card with Animated Gradient Border ===== */}
    <div className="relative rounded- p-6 bg-gradient-to-r from-amber-400 via-rose-400 via-emerald-400 to-amber-400 bg-[length:300%_300%] animate-[gradientMove_6s_ease_infinite] shadow-[0_25px_60px_-15px_rgba(136,19,19,0.35)]">
      <div className="relative bg-[#FFFDF7]/95 backdrop-blur-md rounded-[1.9rem] p-6 sm:p-12 overflow-hidden">
        
        {/* Top decorative wave */}
        <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-red-600 via-amber-400 via-emerald-600 to-red-600" />
        {/* Soft pattern */}
        <div className="absolute inset-0 opacity-[0.04] pointer-events-none"
          style={{ backgroundImage: `radial-gradient(#b45309 1px, transparent 1px)`, backgroundSize: `22px 22px` }} />

        <AlpanaCorner className="w-20 h-20 sm:w-24 sm:h-24 text-amber-600/30 absolute top-3 left-3 animate-[spin_20s_linear_infinite]" rotate={0} />
        <AlpanaCorner className="w-20 h-20 sm:w-24 sm:h-24 text-rose-500/30 absolute bottom-3 right-3 animate-[spin_20s_linear_infinite_reverse]" rotate={180} />

        {/* ===== Header ===== */}
        <div className="text-center relative">

          <h2 className="font-bengali text-4xl sm:text-5xl font-black mt-4 leading-tight bg-gradient-to-r from-red-800 via-amber-600 to-red-800 bg-clip-text text-transparent drop-shadow-sm animate-[fadeUp_0.8s_ease_0.1s_both]">
            শুভ পরিণয় পরিচয়
          </h2>

          {/* Decorative divider */}
          <div className="flex items-center justify-center gap-3 mt-4 animate-[fadeUp_0.8s_ease_0.2s_both]">
            <span className="h- w-12 sm:w-20 bg-gradient-to-r from-transparent to-amber-500" />
            <span className="text-amber-600 text-lg">❖</span>
            <span className="text-rose-500 text-lg animate-pulse">♥</span>
            <span className="text-amber-600 text-lg">❖</span>
            <span className="h- w-12 sm:w-20 bg-gradient-to-l from-transparent to-amber-500" />
          </div>

          <p className="font-bengali text-base sm:text-lg text-stone-600 mt-4 italic max-w-2xl mx-auto leading-relaxed animate-[fadeUp_0.8s_ease_0.3s_both]">
            “মঙ্গল শঙ্খ বাজুক ঘরে ঘরে, আলপনা আঁকা হোক আঙিনায়—দুটি পরিবারের
            ভালোবাসায় শুরু হোক এক <span className="text-red-700 font-bold not-italic bg-amber-100 px-2 py-0.5 rounded-full">নতুন পথচলা</span>।”
          </p>
        </div>

        {/* ===== Family Cards ===== */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 relative">
          {/* VS / + Connector - Desktop */}
          <div className="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full bg-white shadow-xl border-2 border-amber-400 items-center justify-center text-xl animate-[heartbeat_1.8s_ease-in-out_infinite]">💍</div>

          {/* ===== GROOM CARD ===== */}
          <div className="group relative rounded-[1.5rem] p- bg-gradient-to-br from-amber-400 via-orange-300 to-yellow-400 hover:scale-[1.02] hover:-translate-y-1 transition-all duration-500 hover:shadow-[0_20px_40px_-10px_rgba(217,119,6,0.4)] animate-[fadeUp_0.8s_ease_0.4s_both]">
            <div className="rounded-[1.4rem] bg-gradient-to-br from-amber-50 via-[#FFF8E7] to-orange-50 p-6 text-center h-full relative overflow-hidden">
              {/* shine */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/60 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
              <span className="text-3xl block animate-bounce">🤵‍</span>
              <span className="inline-block mt-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-amber-500 to-orange-500 text-white text- font-bold uppercase tracking-wider shadow-md">
                বরপক্ষ • Groom’s Family
              </span>
              <h3 className="font-bengali text- leading-tight font-bold text-red-900 mt-4 group-hover:text-amber-700 transition-colors">
                শ্রীমান রিতম চ্যাটার্জী
              </h3>
              <p className="text-sm font-bold tracking-wide text-amber-900">Ritam Chatterjee</p>
              <div className="w-14 h-1 bg-gradient-to-r from-amber-400 to-orange-500 mx-auto my-3 rounded-full" />
              <p className="font-bengali text- text-stone-700 leading-relaxed">
                শ্রী সুভাষ চ্যাটার্জী ও শ্রীমতী অনন্যা চ্যাটার্জীর একমাত্র সুপুত্র
              </p>
              <p className="text- text-stone-500 mt-1.5">Son of Mr. Subhash &amp; Mrs. Ananya Chatterjee</p>
              <p className="inline-flex items-center gap-1.5 text-xs font-bold text-red-800 mt-4 bg-white px-3.5 py-1.5 rounded-full border border-amber-200 shadow-sm">
                <MapPin className="w-3.5 h-3.5 text-amber-600" /> বালিগঞ্জ, কলকাতা (Ballygunge, Kolkata)
              </p>
            </div>
          </div>

          {/* ===== BRIDE CARD ===== */}
          <div className="group relative rounded-[1.5rem] p- bg-gradient-to-br from-rose-400 via-pink-300 to-amber-300 hover:scale-[1.02] hover:-translate-y-1 transition-all duration-500 hover:shadow-[0_20px_40px_-10px_rgba(225,29,72,0.35)] animate-[fadeUp_0.8s_ease_0.5s_both]">
            <div className="rounded-[1.4rem] bg-gradient-to-br from-rose-50 via-[#FFF5F5] to-amber-50 p-6 text-center h-full relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/60 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
              <span className="text-3xl block animate-bounce delay-300">👰‍</span>
              <span className="inline-block mt-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-rose-500 to-pink-500 text-white text- font-bold uppercase tracking-wider shadow-md">
                কনেপক্ষ • Bride’s Family
              </span>
              <h3 className="font-bengali text- leading-tight font-bold text-red-900 mt-4 group-hover:text-rose-600 transition-colors">
                শ্রীমতী অনুষ্কা সেন
              </h3>
              <p className="text-sm font-bold tracking-wide text-amber-900">【entity-Anushka Sen¦canonical_name=Anushka Sen】</p>
              <div className="w-14 h-1 bg-gradient-to-r from-rose-400 to-pink-500 mx-auto my-3 rounded-full" />
              <p className="font-bengali text- text-stone-700 leading-relaxed">
                শ্রী দেবাশীষ সেন ও শ্রীমতী কাকলী সেনের জ্যেষ্ঠা কন্যা
              </p>
              <p className="text- text-stone-500 mt-1.5">Daughter of Mr. Debashis &amp; Mrs. Kakoli Sen</p>
              <p className="inline-flex items-center gap-1.5 text-xs font-bold text-red-800 mt-4 bg-white px-3.5 py-1.5 rounded-full border border-rose-200 shadow-sm">
                <MapPin className="w-3.5 h-3.5 text-rose-500" /> সল্টলেক, কলকাতা (Salt Lake, Kolkata)
              </p>
            </div>
          </div>
        </div>

        {/* ===== Bottom Tagline ===== */}
        <div className="mt-8 text-center animate-[fadeUp_0.8s_ease_0.6s_both]">
          <p className="inline-flex flex-wrap justify-center items-center gap-2 text- font-bold text-stone-600 bg-white/80 border border-amber-200 px-4 py-2 rounded-full shadow-sm">
            <span>🪔</span> দুটি মন <span className="text-red-600">•</span> দুটি পরিবার <span className="text-red-600">•</span> একটি নতুন শুরু <span>🪔</span>
          </p>
        </div>

      </div>
    </div>
  </RevealSection>

  {/* ===== Custom Animations ===== */}
  <style>{`
    @keyframes gradientMove {
      0%,100% { background-position: 0% 50%; }
      50% { background-position: 100% 50%; }
    }
    @keyframes fadeUp {
      from { opacity: 0; transform: translateY(18px); }
      to { opacity: 1; transform: translateY(0); }
    }
    @keyframes heartbeat {
      0%,100% { transform: translate(-50%,-50%) scale(1); }
      50% { transform: translate(-50%,-50%) scale(1.15); }
    }
  `}</style>
</section>

      {/* ====================================================================
          AUSPICIOUS COUNTDOWN TIMER (শুভক্ষণের প্রতীক্ষা)
         ==================================================================== */}
      <section className="py-12 px-4">
        <RevealSection className="max-w-4xl mx-auto">
          <div className="rounded-3xl bg-gradient-to-r from-[#5C0606] via-[#881313] to-[#5C0606] p-8 sm:p-10 text-center text-amber-50 shadow-2xl border-2 border-amber-400/70 relative overflow-hidden">
            <p className="font-bengali text-amber-300 text-lg sm:text-xl font-semibold">
              গোধূলি লগ্নের প্রতীক্ষায়
            </p>
            <h2 className="font-regal text-2xl sm:text-3xl font-bold tracking-wider mt-1">
              Counting Down to Shubho Bibaho
            </h2>
            <p className="text-xs sm:text-sm text-amber-200/80 mt-1">
              Saturday, 12th December 2026 • ২৬শে অগ্রহায়ণ, ১৪৩৩ বঙ্গাব্দ
            </p>

            <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-2xl mx-auto">
              {[
                { labelBn: "দিন", labelEn: "Days", value: timeLeft.days },
                { labelBn: "ঘণ্টা", labelEn: "Hours", value: timeLeft.hours },
                {
                  labelBn: "মিনিট",
                  labelEn: "Minutes",
                  value: timeLeft.minutes,
                },
                {
                  labelBn: "সেকেন্ড",
                  labelEn: "Seconds",
                  value: timeLeft.seconds,
                },
              ].map((unit, idx) => (
                <div
                  key={idx}
                  className="rounded-2xl bg-[#FFF8E7] text-red-950 p-4 shadow-inner border-2 border-amber-400 flex flex-col items-center"
                >
                  <span className="font-regal text-3xl sm:text-4xl font-black text-red-900">
                    {String(unit.value).padStart(2, "0")}
                  </span>
                  <span className="font-bengali text-sm font-bold text-amber-900 mt-1">
                    {unit.labelBn}
                  </span>
                  <span className="text- uppercase tracking-wider text-stone-500 font-semibold">
                    {unit.labelEn}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </RevealSection>
      </section>
</>); }