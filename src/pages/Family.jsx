import React, { useRef, useEffect } from "react";
import { Link, useOutletContext } from "react-router-dom";
import { MapPin } from "lucide-react";
import { AlpanaCorner, RevealSection } from "../components/Motifs";

/* THEME — from Shubho Bibaho invite
   maroon: #4A0E12 | ivory: #FFF9EE | gold: #C6A15B
   brick: #8A2B1E | ink: #2B2320 | muted: #7A6A5E
   IMAGES — put in public/ folder: /family1.png (Groom) /family2.png (Bride)
   /fam_btn.png (blank maroon/gold badge - no text in image)
   ANIMATION — reused from App.jsx, NOT redefined here:
   .animate-zoom-rapid / @keyframes zoomRapid (scale 1 -> 1.08, 0.8s ease-in-out infinite)
   NOTE: App.jsx zoomRapid is fast (0.8s). If you want it slower/gentler,
   change 0.8s in App.jsx only — Family.jsx will follow automatically.
*/

export default function Family() {
  const { timeLeft } = useOutletContext();
  const videoRef = useRef(null);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.muted = true;
      videoRef.current.play().catch(() => {});
    }
  }, []);

  return (
    <div className="bg-[#FFF9EE] text-[#2B2320]">
      {/* ============ VIDEO ============ */}
      <section className="pt-20 sm:pt-12 pb-6 px-4">
        <RevealSection className="max-w-4xl mx-auto">
          <div className="flex flex-col items-center text-center">
            <span className="text-[11px] font-bold uppercase tracking-[0.28em] text-[#8A2B1E]">
              আন্তরিক আমন্ত্রণ • Family Invitation
            </span>
            <h2 className="font-bengali text-2xl sm:text-3xl font-bold text-[#4A0E12] mt-2">
              আমাদের গল্প • Our Story
            </h2>
            <p className="text-[11px] tracking-[0.22em] uppercase text-[#7A6A5E] font-semibold mt-1 mb-6">
              Ritam & Anushka
            </p>

            <div className="relative w-full max-w-[420px]">
              <div className="absolute -inset-2 rounded-[2rem] border border-[#C6A15B]/50 pointer-events-none" />
              <div className="relative overflow-hidden rounded-[1.6rem] shadow-[0_24px_50px_-20px_rgba(74,14,18,0.45)] bg-black aspect-[9/16] border-4 border-white">
                <video
                  ref={videoRef}
                  className="w-full h-full object-cover pointer-events-none"
                  src="/video1.mp4"
                  autoPlay muted loop playsInline preload="auto"
                  controls={false} disablePictureInPicture disableRemotePlayback
                  onContextMenu={(e) => e.preventDefault()}
                />
                <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/50 to-transparent pointer-events-none" />
              </div>
            </div>

            {/* ============ EVENTS BADGE — overlaps video + ZOOMS in/out, animation REUSED from App.jsx ============ */}
            {/* Outer div = position (-mt-*) + zoom (animate-zoom-rapid from App.jsx). Inner Link = click only, no hover scale so it won't fight the zoom. */}
            <div className="animate-zoom-rapid relative z-10 mx-auto -mt-28 sm:-mt-32 w-[210px] h-[210px] sm:w-[240px] sm:h-[240px]">
              <Link
                to="/events"
                aria-label="অনুষ্ঠান — Events"
                className="group relative block w-full h-full active:scale-[0.98]"
              >
                <img
                  src="/fam_btn.png"
                  alt=""
                  aria-hidden="true"
                  className="absolute inset-0 w-full h-full object-contain drop-shadow-[0_18px_30px_rgba(74,14,18,0.35)]"
                />
                <span className="absolute inset-x-0 top-6 h-[62%] flex flex-col items-center justify-center text-center px-6">
                  <span className="font-bengali font-black leading-none text-[30px] sm:text-[35px] tracking-tight bg-gradient-to-b from-[#FFF3C4] via-[#E9C97A] to-[#C6A15B] bg-clip-text text-transparent drop-shadow-[0_1px_0_rgba(0,0,0,0.25)]">
                    অনুষ্ঠান
                  </span>
                  <span className="flex items-center gap-2 mt-2.5">
                    <span className="h-px w-9 bg-gradient-to-r from-transparent to-[#E9C97A]" />
                    <span className="w-1.5 h-1.5 rotate-45 bg-[#E9C97A]" />
                    <span className="h-px w-9 bg-gradient-to-l from-transparent to-[#E9C97A]" />
                  </span>
                  <span className="mt-2 text-[10px] sm:text-[13px] font-bold uppercase tracking-[0.42em] text-[#F5E6B8] pl-[0.42em]">
                    Events
                  </span>
                </span>
                <span className="sr-only">Go to Events</span>
              </Link>
            </div>
          </div>
        </RevealSection>
      </section>

      {/* ============ FAMILY ============ */}
      <section className="py-10 sm:py-14 px-4">
        <RevealSection className="max-w-4xl mx-auto">
          <div className="relative rounded-[2rem] bg-[#FFFBF2] border border-[#C6A15B]/40 shadow-[0_20px_50px_-20px_rgba(74,14,18,0.25)] p-6 sm:p-10 overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-[3px] bg-[#C6A15B]" />
            <AlpanaCorner className="w-20 h-20 text-[#C6A15B]/25 absolute top-4 left-4" rotate={0} />
            <AlpanaCorner className="w-20 h-20 text-[#C6A15B]/25 absolute bottom-4 right-4" rotate={180} />
            <div className="text-center relative">
              <p className="text-[11px] tracking-[0.28em] uppercase font-bold text-[#8A2B1E]">পরিচয় • Meet The Families</p>
              <h2 className="font-bengali text-4xl sm:text-[44px] font-bold leading-tight text-[#4A0E12] mt-3">শুভ পরিণয় পরিচয়</h2>
              <div className="flex items-center justify-center gap-3 mt-4">
                <span className="h-px w-14 bg-[#C6A15B]" />
                <span className="text-[#C6A15B] text-sm">◆</span>
                <span className="h-px w-14 bg-[#C6A15B]" />
              </div>
              <p className="font-bengali text-[15px] sm:text-base text-[#7A6A5E] mt-4 max-w-2xl mx-auto leading-relaxed">
                “মঙ্গল শঙ্খ বাজুক ঘরে ঘরে, আলপনা আঁকা হোক আঙিনায় — দুটি পরিবারের ভালোবাসায় শুরু হোক এক <span className="text-[#4A0E12] font-bold">নতুন পথচলা</span>।”
              </p>
            </div>
            <div className="mt-9 grid grid-cols-1 md:grid-cols-2 gap-5 relative">
              <div className="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-[#4A0E12] text-[#E9C97A] shadow-lg border-2 border-white items-center justify-center text-[13px] font-bold">R ♥ A</div>
              <article className="rounded-[1.4rem] bg-white border border-[#E8DCC2] p-6 sm:p-7 text-center hover:border-[#C6A15B] hover:shadow-[0_16px_35px_-18px_rgba(74,14,18,0.35)] transition-all overflow-hidden">
                <span className="inline-block px-4 py-1.5 rounded-full bg-[#4A0E12] text-[#F5E6B8] text-[11px] font-bold uppercase tracking-[0.14em]">বরপক্ষ • Groom’s Family</span>
                <div className="mt-5 mx-auto w-full max-w-[260px] rounded-[1.1rem] bg-[#FFF9EE] border border-[#E8DCC2] p-3">
                  <img src="/family1.png" alt="Groom's family — Bor o Kone in traditional Bengali wedding attire" className="w-full h-[240px] sm:h-[260px] object-contain" loading="lazy" />
                </div>
                <h3 className="font-bengali text-[22px] leading-tight font-bold text-[#4A0E12] mt-5">শ্রীমান রিতম চ্যাটার্জী</h3>
                <p className="text-[13px] font-bold tracking-wide text-[#8A2B1E] mt-1">Ritam Chatterjee</p>
                <div className="w-10 h-px bg-[#C6A15B] mx-auto my-4" />
                <p className="font-bengali text-[15px] text-[#2B2320] leading-relaxed">শ্রী সুভাষ চ্যাটার্জী ও শ্রীমতী অনন্যা চ্যাটার্জীর একমাত্র সুপুত্র</p>
                <p className="text-[13px] text-[#7A6A5E] mt-1.5">Son of Mr. Subhash & Mrs. Ananya Chatterjee</p>
                <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#4A0E12] mt-5 bg-[#FFF9EE] px-3.5 py-2 rounded-full border border-[#E8DCC2]"><MapPin className="w-3.5 h-3.5 text-[#C6A15B]" /> বালিগঞ্জ, কলকাতা (Ballygunge, Kolkata)</p>
              </article>
              <article className="rounded-[1.4rem] bg-white border border-[#E8DCC2] p-6 sm:p-7 text-center hover:border-[#C6A15B] hover:shadow-[0_16px_35px_-18px_rgba(74,14,18,0.35)] transition-all overflow-hidden">
                <span className="inline-block px-4 py-1.5 rounded-full bg-[#FFF1D6] text-[#4A0E12] border border-[#C6A15B]/60 text-[11px] font-bold uppercase tracking-[0.14em]">কনেপক্ষ • Bride’s Family</span>
                <div className="mt-5 mx-auto w-full max-w-[260px] rounded-[1.1rem] bg-[#FFF9EE] border border-[#E8DCC2] p-3">
                  <img src="/family2.png" alt="Bride's family — Bor o Kone with mala in traditional Bengali wedding attire" className="w-full h-[240px] sm:h-[260px] object-contain" loading="lazy" />
                </div>
                <h3 className="font-bengali text-[22px] leading-tight font-bold text-[#4A0E12] mt-5">শ্রীমতী অনুষ্কা সেন</h3>
                <p className="text-[13px] font-bold tracking-wide text-[#8A2B1E] mt-1">Anushka Sen</p>
                <div className="w-10 h-px bg-[#C6A15B] mx-auto my-4" />
                <p className="font-bengali text-[15px] text-[#2B2320] leading-relaxed">শ্রী দেবাশীষ সেন ও শ্রীমতী কাকলী সেনের জ্যেষ্ঠা কন্যা</p>
                <p className="text-[13px] text-[#7A6A5E] mt-1.5">Daughter of Mr. Debashis & Mrs. Kakoli Sen</p>
                <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#4A0E12] mt-5 bg-[#FFF9EE] px-3.5 py-2 rounded-full border border-[#E8DCC2]"><MapPin className="w-3.5 h-3.5 text-[#C6A15B]" /> সল্টলেক, কলকাতা (Salt Lake, Kolkata)</p>
              </article>
            </div>
            <div className="mt-8 text-center">
              <p className="inline-flex flex-wrap justify-center items-center gap-2 text-[13px] font-semibold text-[#4A0E12] bg-white border border-[#E8DCC2] px-4 py-2 rounded-full">
                দুটি মন <span className="text-[#C6A15B]">•</span> দুটি পরিবার <span className="text-[#C6A15B]">•</span> একটি নতুন শুরু
              </p>
            </div>
          </div>
        </RevealSection>
      </section>

      {/* ============ COUNTDOWN ============ */}
      <section className="pb-14 px-4">
        <RevealSection className="max-w-4xl mx-auto">
          <div className="rounded-[1.8rem] bg-[#4A0E12] p-7 sm:p-10 text-center text-[#FFF9EE] shadow-[0_24px_50px_-20px_rgba(74,14,18,0.6)] relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-[3px] bg-[#C6A15B]" />
            <p className="font-bengali text-[#E9C97A] text-lg sm:text-xl font-semibold">গোধূলি লগ্নের প্রতীক্ষায়</p>
            <h2 className="font-regal text-2xl sm:text-3xl font-bold tracking-wide mt-1">Counting Down to Shubho Bibaho</h2>
            <p className="text-xs sm:text-sm text-white/70 mt-1.5">Saturday, 12th December 2026 • ২৬শে অগ্রহায়ণ, ১৪৩৩ বঙ্গাব্দ</p>
            <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 max-w-2xl mx-auto">
              {[
                { labelBn: "দিন", labelEn: "Days", value: timeLeft.days },
                { labelBn: "ঘণ্টা", labelEn: "Hours", value: timeLeft.hours },
                { labelBn: "মিনিট", labelEn: "Minutes", value: timeLeft.minutes },
                { labelBn: "সেকেন্ড", labelEn: "Seconds", value: timeLeft.seconds },
              ].map((unit, idx) => (
                <div key={idx} className="rounded-2xl bg-[#FFF9EE] text-[#4A0E12] p-4 border border-[#E9C97A]/60 flex flex-col items-center">
                  <span className="font-regal text-3xl sm:text-4xl font-bold tabular-nums">{String(unit.value).padStart(2, "0")}</span>
                  <span className="font-bengali text-sm font-bold text-[#4A0E12] mt-1">{unit.labelBn}</span>
                  <span className="text-[10px] uppercase tracking-[0.18em] text-[#7A6A5E] font-semibold">{unit.labelEn}</span>
                </div>
              ))}
            </div>
          </div>
        </RevealSection>
      </section>
    </div>
  );
}
