
import React, { useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import { useSite } from "../store/SiteStore";
import { Sparkles } from "lucide-react";
import {
  AlpanaCorner,
} from "../components/Motifs";

export default function Home() {
  const { triggerPetalShower, data } = useSite();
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
  }, [data.media.homeVideo]);

  return (
    <>
      <header className="relative pt-24 pb-16 sm:pt-28 sm:pb-24 px-4 bg-gradient-to-b from-[#FCECD2] via-[#FFF8E7] to-[#FFF8E7]">

        {/* Corner Alpana Accents */}
        <AlpanaCorner
          className="w-28 h-28 sm:w-44 sm:h-44 text-red-900/20 absolute top-16 left-2"
          rotate={0}
        />

        <AlpanaCorner
          className="w-28 h-28 sm:w-44 sm:h-44 text-red-900/20 absolute top-16 right-2"
          rotate={90}
        />

        <div className="max-w-5xl mx-auto text-center relative z-10">

          {/* Sacred Invocation */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-red-900/10 border border-red-800/25 text-red-900 text-sm sm:text-base font-bengali font-semibold mb-4">
            <span>॥ প্রজাপতয়ে নমঃ ॥</span>
          </div>

          {/* Main Heading */}
          <h1 className="font-regal text-5xl sm:text-7xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-red-900 via-red-700 to-amber-700 drop-shadow-sm py-1">
            শুভ বিবাহ
          </h1>

          <p className="font-regal text-lg sm:text-2xl tracking-[0.2em] text-amber-900 font-bold mt-1">
            SHUBHO BIBAHO
          </p>

          {/* Invitation Text */}
          <p className="font-bengali text-lg sm:text-xl text-stone-700 max-w-2xl mx-auto mt-4 leading-relaxed">
            সকল বাধা পেরিয়ে দুটি মনের মিলন—আমাদের জীবনের এই পরম আনন্দময়
            মুহূর্তে আপনাদের সাদর আমন্ত্রণ জানাই।
          </p>

          {/* Video with Floating Logo */}
         <div className="relative w-full max-w-[420px] mx-auto mt-6">
              <div className="absolute -inset-2 rounded-[2rem] border border-[#C6A15B]/50 pointer-events-none" />
              <div className="relative overflow-hidden rounded-[1.6rem] shadow-[0_24px_50px_-20px_rgba(74,14,18,0.45)] bg-black aspect-[9/16] border-4 border-white">

              {/* Main Video */}
              <video
                ref={videoRef}
                className="w-full h-full object-cover pointer-events-none"
                src={data.media.homeVideo}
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

              {/* Bottom Gradient */}
              <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/50 to-transparent pointer-events-none" />

              {/* Floating Shubho Bibaho Logo */}
              {/* Floating Shubho Bibaho Logo with Flower Effect */}
<div
  onClick={triggerPetalShower}
  className="absolute -bottom-3 -right-3 w-[40vw] h-40 sm:w-40 sm:h-40 z-20 cursor-pointer animate-float active:scale-90 transition-transform duration-300 group animate-zoom-rapid"
>
  <img
    src="/subho_bibaho.png"
    alt="Shubho Bibaho Logo"
    className="w-full h-full object-contain drop-shadow-xl pointer-events-none"
  />
</div>

            </div>
          </div>

          {/* Family Introduction Button */}
          <div
            onClick={() => triggerPetalShower()}
            className="relative w-full max-w-md mx-auto mt-6 cursor-pointer overflow-hidden rounded-xl group animate-zoom-rapid"
          >
            <img
              src="/alpana_button_gradient.png"
              alt="Invitation Card"
              className="w-full h-auto object-cover block"
            />

            {/* Button Overlay */}
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-1">

              <Sparkles className="w-5 h-5 text-red-800" />

              <Link
                to="/family"
                className="font-bengali text-[16px] text-white font-semibold sm:text-lg group-hover:scale-105 transition-all duration-300"
              >
                পরিচয় জানুন
                <br />
                <span className="text-amber-100 text-[12px]">
                  Meet the Families →
                </span>
              </Link>

              <span className="text-xs uppercase tracking-wider text-red-950 font-semibold sm:text-sm">
                🌾
              </span>

            </div>
          </div>

        </div>
      </header>
    </>
  );
}
