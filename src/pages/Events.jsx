import React, { useRef, useEffect } from "react";
import { useSite, useCountdown } from "../store/SiteStore";
import { Calendar, Clock, MapPin, Copy, Check, ExternalLink, ChevronDown, } from "lucide-react";
import { RevealSection } from "../components/Motifs";
export default function Events() {
  const { weddingEvents, copiedVenue, handleCopyAddress, data } = useSite();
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
}, [data.media.eventsVideo]);

  return (
    <>
      <section className="pt-20 sm:pt-12 pb-6 px-4">
        <RevealSection className="max-w-4xl mx-auto">
          <div className="flex flex-col items-center text-center">

            <div className="relative w-full max-w-[420px]">
              <div className="absolute -inset-2 rounded-[2rem] border border-[#C6A15B]/50 pointer-events-none" />
              <div className="relative overflow-hidden rounded-[1.6rem] shadow-[0_24px_50px_-20px_rgba(74,14,18,0.45)] bg-black aspect-[9/16] border-4 border-white">
                <video
                  ref={videoRef}
                  className="w-full h-full object-cover pointer-events-none"
                  src={data.media.eventsVideo}
                  autoPlay muted loop playsInline preload="auto"
                  controls={false} disablePictureInPicture disableRemotePlayback
                  onContextMenu={(e) => e.preventDefault()}
                />
                <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/50 to-transparent pointer-events-none" />
              </div>
            </div>
            <div className="mt-10 flex justify-center">
            <ChevronDown className="w-6 h-6 text-red-800/60 animate-bounce" />
          </div>
          </div>
        </RevealSection>
      </section>

      <section className="py-12 sm:py-16 px-4">
        <RevealSection className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-amber-800">
              মাঙ্গলিক অনুষ্ঠান • Wedding Itinerary
            </span>
            <h2 className="font-bengali text-4xl sm:text-5xl font-bold text-red-900 mt-2">
              অনুষ্ঠান সূচী
            </h2>
            <p className="text-stone-600 mt-2 max-w-xl mx-auto text-sm sm:text-base">
              Join us across four days of timeless Bengali rituals, music,
              laughter, and traditional feasts in Kolkata.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            {weddingEvents.map((ev) => (
              <article
                key={ev.id}
                className="group rounded- bg-white shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 border border-amber-300/80 flex flex-col overflow-hidden"
              >
                <div className="relative w-full aspect-[3/2] overflow-hidden bg-amber-100">
                  <img
                    src={ev.image}
                    alt={ev.enTitle}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent" />

                  <span className="absolute top-4 left-4 px-3 py-1.5 rounded-full bg-white/95 text-amber-950 text-xs font-bengali font-bold shadow-md backdrop-blur">
                    {ev.badge}
                  </span>

                  <div className="absolute bottom-0 left-0 right-0 p-5">
                    <h3 className="font-bengali text- leading-tight sm:text-3xl font-bold text-white drop-shadow-lg">
                      {ev.bnTitle}
                    </h3>
                    <p className="text- font-bold text-amber-200 mt-1 drop-shadow">
                      {ev.enTitle}
                    </p>
                  </div>

                  <div
                    className={`absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r ${ev.accent}`}
                  />
                </div>

                <div className="p-6 sm:p-7 flex flex-col flex-1">
                  <p className="text-stone-600 text-sm leading-relaxed flex-1">
                    {ev.desc}
                  </p>

                  <div className="mt-6 pt-4 border-t border-amber-200/70 space-y-2.5 text-sm">
                    <div className="flex items-start gap-2.5 text-stone-800">
                      <Calendar className="w-4 h-4 text-red-700 shrink-0 mt-0.5" />
                      <span className="font-bengali font-medium">{ev.date}</span>
                    </div>
                    <div className="flex items-start gap-2.5 text-stone-800">
                      <Clock className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                      <span className="font-bengali font-medium">{ev.time}</span>
                    </div>
                    <div className="flex items-start justify-between gap-2 text-stone-800">
                      <div className="flex items-start gap-2.5">
                        <MapPin className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                        <span className="font-medium">{ev.venue}</span>
                      </div>
                      <button
                        onClick={() => handleCopyAddress(ev.id, ev.venue)}
                        title="Copy Venue Address"
                        className="shrink-0 p-1.5 rounded-lg bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-200 transition-colors cursor-pointer"
                      >
                        {copiedVenue === ev.id ? (
                          <Check className="w-3.5 h-3.5 text-emerald-700" />
                        ) : (
                          <Copy className="w-3.5 h-3.5" />
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-10 rounded-2xl bg-amber-100/80 border border-amber-300 p-5 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3 text-center sm:text-left">
              <div className="w-11 h-11 rounded-full bg-red-900 text-amber-200 flex items-center justify-center shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-bengali font-bold text-red-950 text-lg">
                  বিবাহ বাসর ও প্রীতিভোজের পথনির্দেশ
                </h4>
                <p className="text-xs sm:text-sm text-stone-700">
                 শিবালয় ম্যারেজ হল, খালোড় কালীবাড়ি, বাগনান, হাওড়া
                </p>
              </div>
            </div>
            <a
              href={data.mapsLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-red-900 text-amber-50 text-sm font-semibold hover:bg-red-800 transition-colors shrink-0"
            >
              <span>Open in Google Maps</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </RevealSection>
      </section>
    </>
  );
}