import React, { useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import { useSite, useCountdown } from "../store/SiteStore";
import {
  MapPin,
  ChevronDown,
  Heart,
  Sparkles,
  CalendarHeart,
  ArrowRight,
  Users,
  Home,
} from "lucide-react";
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
  const { data } = useSite();
  const timeLeft = useCountdown();
  const videoRef = useRef(null);

  useEffect(() => {
    const video = videoRef.current;

    if (!video) return;

    video.muted = false;
    video.play().catch(() => {});

    return () => {
      video.pause();
      video.currentTime = 0;
    };
  }, [data.media.familyVideo]);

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
              Rinku & Mintu
            </p>

            <div className="relative w-full max-w-[420px]">
              <div className="absolute -inset-2 rounded-[2rem] border border-[#C6A15B]/50 pointer-events-none" />
              <div className="relative overflow-hidden rounded-[1.6rem] shadow-[0_24px_50px_-20px_rgba(74,14,18,0.45)] bg-black aspect-[9/16] border-4 border-white">
                <video
                  ref={videoRef}
                  className="w-full h-full object-cover pointer-events-none"
                  src={data.media.familyVideo}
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
                <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/50 to-transparent pointer-events-none" />
              </div>
            </div>

            {/* ============ EVENTS BADGE — overlaps video + ZOOMS in/out, animation REUSED from App.jsx ============ */}
            {/* Outer div = position (-mt-*) + zoom (animate-zoom-rapid from App.jsx). Inner Link = click only, no hover scale so it won't fight the zoom. */}

            <div className="mt-10 flex justify-center">
              <ChevronDown className="w-6 h-6 text-red-800/60 animate-bounce" />
            </div>
          </div>
        </RevealSection>
      </section>

      {/* ================= FAMILY ================= */}
      <section className="relative py-12 sm:py-16 px-4">
        <RevealSection className="max-w-5xl mx-auto">
          <div className="relative rounded-[2rem] bg-white/70 backdrop-blur border border-[#E8DCC2] shadow-[0_20px_50px_-25px_rgba(74,14,18,0.25)] p-5 sm:p-10 overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-[4px] bg-gradient-to-r from-transparent via-[#C6A15B] to-transparent" />
            <div className="absolute -top-10 -right-10 w-48 h-48 bg-[#FFF1D6] rounded-full blur-2xl pointer-events-none" />
            <AlpanaCorner
              className="w-24 h-24 text-[#C6A15B]/20 absolute top-3 left-3"
              rotate={0}
            />
            <AlpanaCorner
              className="w-24 h-24 text-[#C6A15B]/20 absolute bottom-3 right-3"
              rotate={180}
            />

            <div className="text-center relative">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FFF9EE] border border-[#E8DCC2] text-[11px] tracking-[0.28em] uppercase font-bold text-[#8A2B1E]">
                <Users className="w-3.5 h-3.5" /> পরিচয় • Meet The Families
              </span>
              <h2 className="font-bengali text-[34px] sm:text-[46px] font-black leading-[1.15] text-[#4A0E12] mt-4">
                শুভ পরিণয় <span className="text-[#C6A15B]">পরিচয়</span>
              </h2>
              <div className="flex items-center justify-center gap-3 mt-4">
                <span className="h-px w-12 sm:w-16 bg-gradient-to-r from-transparent to-[#C6A15B]" />
                <span className="w-2 h-2 rotate-45 bg-[#C6A15B]" />
                <span className="text-[#C6A15B] text-[10px]">◆ ◆ ◆</span>
                <span className="w-2 h-2 rotate-45 bg-[#C6A15B]" />
                <span className="h-px w-12 sm:w-16 bg-gradient-to-l from-transparent to-[#C6A15B]" />
              </div>
              <p className="font-bengali text-[15px] sm:text-[17px] text-[#7A6A5E] mt-4 max-w-2xl mx-auto leading-relaxed">
                “মঙ্গল শঙ্খ বাজুক ঘরে ঘরে, আলপনা আঁকা হোক আঙিনায় — দুটি
                পরিবারের ভালোবাসায় শুরু হোক এক{" "}
                <span className="text-[#4A0E12] font-bold underline decoration-[#C6A15B] decoration-2 underline-offset-4">
                  নতুন পথচলা
                </span>
                ।”
              </p>
            </div>

            <div className="mt-9 grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6 relative">
              {/* Center Heart */}
              <div className="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-30 w-14 h-14 rounded-full bg-gradient-to-br from-[#4A0E12] to-[#8A2B1E] text-[#E9C97A] shadow-[0_10px_25px_rgba(74,14,18,0.4)] border-[3px] border-[#FFF9EE] items-center justify-center">
                <Heart className="w-5 h-5 fill-[#E9C97A]" />
              </div>

              {/* GROOM CARD */}
              <article className="group relative rounded-[1.6rem] bg-white border border-[#E8DCC2] p-5 sm:p-7 text-center overflow-hidden hover:border-[#C6A15B] hover:shadow-[0_25px_45px_-20px_rgba(74,14,18,0.35)] hover:-translate-y-1 transition-all duration-500">
                <div className="absolute top-0 left-0 right-0 h-[5px] bg-gradient-to-r from-[#4A0E12] via-[#8A2B1E] to-[#C6A15B]" />
                <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#4A0E12] text-[#F5E6B8] text-[11px] font-bold uppercase tracking-[0.14em] shadow-sm">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#E9C97A] animate-pulse" />{" "}
                  বরপক্ষ • Groom’s Family
                </span>
                <div className="mt-5 mx-auto w-full max-w-[270px] relative">
                  <div className="absolute -inset-2 rounded-[1.3rem] bg-gradient-to-br from-[#C6A15B]/25 to-transparent blur-md" />
                  <div className="relative rounded-[1.1rem] bg-[#FFF9EE] border border-[#E8DCC2] p-3 overflow-hidden">
                    <img
                      src={data.families.groom.image}
                      alt="Groom's family"
                      className="w-full h-[240px] sm:h-[260px] object-contain group-hover:scale-[1.04] transition-transform duration-700"
                      loading="lazy"
                    />
                    <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[#4A0E12]/90 text-white text-[10px] font-bold tracking-wider">
                      BOR • বর
                    </span>
                  </div>
                </div>
                <h3 className="font-bengali text-[24px] leading-tight font-black text-[#4A0E12] mt-5">
                  {data.families.groom.bnName}
                </h3>
                <p className="text-[13px] font-bold tracking-[0.12em] uppercase text-[#8A2B1E] mt-1">
                  {data.families.groom.enName}
                </p>
                <div className="flex items-center justify-center gap-2 my-4">
                  <span className="h-px w-8 bg-[#C6A15B]" />
                  <span className="text-[#C6A15B] text-[10px]">✦</span>
                  <span className="h-px w-8 bg-[#C6A15B]" />
                </div>
                <p className="font-bengali text-[15px] text-[#2B2320] leading-relaxed">
                  {data.families.groom.bnParents[0]}
                  <br />
                  {data.families.groom.bnParents[1]}
                </p>
                <p className="text-[13px] text-[#7A6A5E] mt-1.5">
                  {data.families.groom.enParents}
                </p>
                <p className="inline-flex items-center gap-1.5 text-xs font-bold text-[#4A0E12] mt-5 bg-[#FFF9EE] px-4 py-2 rounded-full border border-[#E8DCC2]">
                  <MapPin className="w-3.5 h-3.5 text-[#C6A15B]" />{" "}
                  {data.families.groom.location}
                </p>
              </article>

              {/* BRIDE CARD */}
              <article className="group relative rounded-[1.6rem] bg-[#FFFDF8] border border-[#E8DCC2] p-5 sm:p-7 text-center overflow-hidden hover:border-[#C6A15B] hover:shadow-[0_25px_45px_-20px_rgba(74,14,18,0.35)] hover:-translate-y-1 transition-all duration-500">
                <div className="absolute top-0 left-0 right-0 h-[5px] bg-gradient-to-r from-[#C6A15B] via-[#E9C97A] to-[#8A2B1E]" />
                <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FFF1D6] text-[#4A0E12] border border-[#C6A15B]/70 text-[11px] font-bold uppercase tracking-[0.14em]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#8A2B1E] animate-pulse" />{" "}
                  কনেপক্ষ • Bride’s Family
                </span>
                <div className="mt-5 mx-auto w-full max-w-[270px] relative">
                  <div className="absolute -inset-2 rounded-[1.3rem] bg-gradient-to-br from-[#C6A15B]/30 to-transparent blur-md" />
                  <div className="relative rounded-[1.1rem] bg-[#FFF9EE] border border-[#E8DCC2] p-3 overflow-hidden">
                    <img
                      src={data.families.bride.image}
                      alt="Bride's family"
                      className="w-full h-[240px] sm:h-[260px] object-contain group-hover:scale-[1.04] transition-transform duration-700"
                      loading="lazy"
                    />
                    <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[#FFF1D6] border border-[#C6A15B]/50 text-[#4A0E12] text-[10px] font-bold tracking-wider">
                      KONE • কনে
                    </span>
                  </div>
                </div>
                <h3 className="font-bengali text-[24px] leading-tight font-black text-[#4A0E12] mt-5">
                  {data.families.bride.bnName}
                </h3>
                <p className="text-[13px] font-bold tracking-[0.12em] uppercase text-[#8A2B1E] mt-1">
                  {data.families.bride.enName}
                </p>
                <div className="flex items-center justify-center gap-2 my-4">
                  <span className="h-px w-8 bg-[#C6A15B]" />
                  <span className="text-[#C6A15B] text-[10px]">✦</span>
                  <span className="h-px w-8 bg-[#C6A15B]" />
                </div>
                <p className="font-bengali text-[15px] text-[#2B2320] leading-relaxed">
                  {data.families.bride.bnParents[0]}
                  <br />
                  {data.families.bride.bnParents[1]}
                </p>
                <p className="text-[13px] text-[#7A6A5E] mt-1.5">
                  {data.families.bride.enParents}
                </p>
                {/* Brother */}
                {data.families.bride.brother && (
                  <div className="mt-4 pt-4 border-t border-dashed border-[#E8DCC2]">
                    <p className="font-bengali text-[15px] text-[#2B2320] leading-relaxed">
                      ভ্রাতা :{" "}
                      <span className="font-bold text-[#4A0E12]">
                        {data.families.bride.brother}
                      </span>
                    </p>
                    <p className="text-[12px] text-[#7A6A5E] mt-1 tracking-wide">
                      Brother :{" "}
                      <span className="font-semibold text-[#4A0E12]">
                        {data.families.bride.enBrother || "Sudip Kumar Manna"}
                      </span>
                    </p>
                  </div>
                )}
                <p className="inline-flex items-center gap-1.5 text-xs font-bold text-[#4A0E12] mt-5 bg-white px-4 py-2 rounded-full border border-[#E8DCC2]">
                  <MapPin className="w-3.5 h-3.5 text-[#C6A15B]" />{" "}
                  {data.families.bride.location}
                </p>
              </article>
            </div>

            {/* Mini strip */}
            <div className="mt-6 flex flex-wrap justify-center gap-2">
              {[
                "দুই পরিবার • Two Families",
                "এক ভালোবাসা • One Love",
                "এক নতুন শুরু • New Beginning",
              ].map((t) => (
                <span
                  key={t}
                  className="px-3.5 py-1.5 rounded-full bg-[#FFF9EE] border border-[#E8DCC2] text-[11px] font-bold text-[#4A0E12]"
                >
                  {t}
                </span>
              ))}
            </div>
            {/* Bottom Images - Responsive Side by Side */}
            <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
              <img
                src={data.families.screenshort2.image}
                alt="Wedding Family Moments"
                className="w-full h-auto sm:h-[560px] sm:w-[560px] object-contain rounded-xl transition-transform duration-700 hover:scale-[1.02]"
                loading="lazy"
              />

              <img
                src={data.families.screenshort1.image}
                alt="Wedding Family Moments"
                className="w-full h-auto sm:h-[560px] sm:w-[560px] rounded-xl object-contain transition-transform duration-700 hover:scale-[1.02]"
                loading="lazy"
              />
            </div>
          </div>
        </RevealSection>
      </section>

      {/* ================= COUNTDOWN ================= */}
      <section className="pb-14 px-4 pt-8">
        <RevealSection className="max-w-4xl mx-auto">
          <div className="relative rounded-[1.8rem] bg-[#4A0E12] p-6 sm:p-10 text-center text-[#FFF9EE] shadow-[0_30px_60px_-20px_rgba(74,14,18,0.65)] overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(198,161,91,0.25),transparent_60%)] pointer-events-none" />
            <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-transparent via-[#C6A15B] to-transparent" />
            <AlpanaCorner
              className="w-20 h-20 text-[#C6A15B]/15 absolute -top-2 -left-2"
              rotate={0}
            />
            <AlpanaCorner
              className="w-20 h-20 text-[#C6A15B]/15 absolute -bottom-2 -right-2"
              rotate={180}
            />

            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/15 backdrop-blur text-[11px] font-bold tracking-[0.22em] uppercase text-[#E9C97A]">
              <CalendarHeart className="w-4 h-4" /> গোধূলি লগ্নের প্রতীক্ষায়
            </span>
            <h2 className="font-bengali  text-[26px] sm:text-[34px] font-bold tracking-wide mt-4 leading-tight">
              আর মাত্র কিছু{" "}
              <span className="text-[#E9C97A]">ক্ষণের অপেক্ষা...</span>
            </h2>
            <p className="text-xs sm:text-sm text-white/70 mt-2">
              {data.wedding.dateLabel}
            </p>

            <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 max-w-2xl mx-auto relative">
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
              ].map((unit) => (
                <div
                  key={unit.labelEn}
                  className="relative rounded-2xl bg-[#FFF9EE] text-[#4A0E12] p-4 sm:p-5 border border-[#E9C97A]/70 flex flex-col items-center overflow-hidden group hover:-translate-y-1 transition-transform duration-300"
                >
                  <div className="absolute top-0 left-0 right-0 h-[3px] bg-[#C6A15B]" />
                  <span className="font-regal text-[34px] sm:text-[42px] leading-none font-black tabular-nums">
                    {String(unit.value).padStart(2, "0")}
                  </span>
                  <span className="font-bengali text-[15px] font-bold text-[#4A0E12] mt-1.5">
                    {unit.labelBn}
                  </span>
                  <span className="text-[10px] uppercase tracking-[0.2em] text-[#7A6A5E] font-bold">
                    {unit.labelEn}
                  </span>
                </div>
              ))}
            </div>
          </div>
          <div className="animate-zoom-rapid relative z-1 mx-auto -mt-16 sm:-mt-32 sm:top-22 w-[350px] h-[350px] sm:w-[350px] sm:h-[350px]">
            <Link
              to="/events"
              aria-label="অনুষ্ঠান — Events"
              className="group relative block w-full h-full active:scale-[0.98]"
            >
              <img
                src="/alpana_button_gradient.png"
                alt="/alpana_button_gradient.png"
                aria-hidden="true"
                className="absolute inset-0 w-full h-full object-contain drop-shadow-[0_18px_30px_rgba(74,14,18,0.35)]"
              />
              <span className="absolute inset-x-0 top-6 h-[62%] flex flex-col items-center justify-center text-center px-6">
                {/* <span className="font-bengali font-black leading-none text-[30px] sm:text-[35px] tracking-tight bg-gradient-to-b from-[#FFF3C4] via-[#E9C97A] to-[#C6A15B] bg-clip-text text-transparent drop-shadow-[0_1px_0_rgba(0,0,0,0.25)]">
                  অনুষ্ঠান
                </span> */}
              
                <span className="font-bengali mt-25 text-[25px] sm:text-[33px] font-bold  tracking-[0.12em] text-[#edd3d3] pl-[0.42em]">
                  ক্লিক করুন
                </span>
              </span>
              <span className="sr-only">Go to Events</span>
            </Link>
          </div>
        </RevealSection>
      </section>

      <style>{`
        @keyframes float { 0%,100%{ transform: translateY(0)} 50%{ transform: translateY(-6px)} }
        .custom-scroll::-webkit-scrollbar{ width:5px } .custom-scroll::-webkit-scrollbar-thumb{ background:#C6A15B; border-radius:999px }
      `}</style>
    </div>
  );
}
