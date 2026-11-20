import React from "react";
import { Link, useOutletContext } from "react-router-dom";
import { Calendar, Clock, MapPin, Sparkles, Copy, Check, Send, ChevronDown, ExternalLink } from "lucide-react";
import { AlpanaCorner, AlpanaDivider, RevealSection } from "../components/Motifs";

export default function Events() {
  const { weddingEvents, copiedVenue, handleCopyAddress } = useOutletContext();
  return (<>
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
              <div
                key={ev.id}
                className="group rounded-3xl bg-white p-6 sm:p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-amber-300/80 flex flex-col justify-between relative overflow-hidden"
              >
                {/* Top Decorative Gradient Strip */}
                <div
                  className={`absolute top-0 left-0 right-0 h-2 bg-gradient-to-r ${ev.accent}`}
                />

                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-950 text-xs font-bengali font-semibold">
                      {ev.badge}
                    </span>
                  </div>

                  <h3 className="font-bengali text-2xl sm:text-3xl font-bold text-red-900">
                    {ev.bnTitle}
                  </h3>
                  <p className="text-sm font-bold text-amber-800 mt-0.5">
                    {ev.enTitle}
                  </p>

                  <p className="text-stone-600 text-sm leading-relaxed mt-4">
                    {ev.desc}
                  </p>
                </div>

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
            ))}
          </div>

          {/* Quick Map Direction Bar */}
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
                  Sovabazar Heritage Rajbari (North Kolkata) &amp; Eco Park
                  Banquets (New Town)
                </p>
              </div>
            </div>
            <a
              href="https://maps.google.com/?q=Sovabazar+Rajbari+Kolkata"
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
</>); }
