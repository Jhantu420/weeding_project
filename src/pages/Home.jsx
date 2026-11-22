import React from "react";
import { Link, useOutletContext } from "react-router-dom";
import {
  Calendar,
  Clock,
  MapPin,
  Sparkles,
  Copy,
  Check,
  Send,
  ChevronDown,
  ExternalLink,
} from "lucide-react";
import {
  AlpanaCorner,
  AlpanaDivider,
  RevealSection,
} from "../components/Motifs";

export default function Home() {
  const { triggerBlessingShower } = useOutletContext();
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

          <h1 className="font-bengali text-5xl sm:text-7xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-red-900 via-red-700 to-amber-700 drop-shadow-sm py-1">
            শুভ বিবাহ
          </h1>
          <p className="font-regal text-lg sm:text-2xl tracking-[0.2em] text-amber-900 font-bold mt-1">
            SHUBHO BIBAHO
          </p>

          <p className="font-bengali text-lg sm:text-xl text-stone-700 max-w-2xl mx-auto mt-4 leading-relaxed">
            সকল বাধা পেরিয়ে দুটি মনের মিলন—আমাদের জীবনের এই পরম আনন্দময়
            মুহূর্তে আপনাদের সাদর আমন্ত্রণ জানাই।
          </p>

          {/* 2nd Porichoy Janun - same fix */}
          <div className="relative w-full max-w-md mx-auto mt-10 group cursor-pointer">
            <img
              src="/topheading.jpg"
              alt=""
              className="w-full h-auto object-cover block translate-y-4 mt-10"
            />
          </div>

          <div
            onClick={() => triggerBlessingShower(true)}
            className="relative w-full max-w-md mx-auto cursor-pointer overflow-hidden rounded-xl group animate-zoom-rapid"
          >
            <img
              src="/alpana_button_gradient.png"
              alt="Invitation Card"
              className="w-full h-auto object-cover block"
            />

            {/* Overlay - 2 span image er upore */}
            <div  className="absolute inset-0 flex flex-col items-center justify-center gap-1">
              <Sparkles className="w-5 h-5 text-red-800" />

              <Link to="/family" className="font-bengali text-[11px] text-red-900-50 font-semibold sm:text-l group-hover:scale-105 transition-all duration-300 mt-5">
                পরিচয় জানুন • Meet the Families →
              </Link>

              <span className="text-xs uppercase tracking-wider text-red-950 font-semibold sm:text-sm">
                🌾
              </span>
            </div>
          </div>
          <div className="mt-10 flex justify-center">
            <ChevronDown className="w-6 h-6 text-red-800/60 animate-bounce" />
          </div>
        </div>
      </header>
     
    </>
  );
}
