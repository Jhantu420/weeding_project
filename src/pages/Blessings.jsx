import React from "react";
import { Link, useOutletContext } from "react-router-dom";
import { Calendar, Clock, MapPin, Sparkles, Copy, Check, Send, ChevronDown, ExternalLink } from "lucide-react";
import { AlpanaCorner, AlpanaDivider, RevealSection } from "../components/Motifs";

export default function Blessings() {
  const { blessingsList, newWishName, setNewWishName, newWishMessage, setNewWishMessage, handleAddBlessing } = useOutletContext();
  return (<>
      <section className="py-12 sm:py-20 px-4">
        <RevealSection className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8">


          {/* Right Column: Live Ashirwad / Blessings Wall */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl bg-gradient-to-br from-[#FFFDF9] to-amber-50/90 p-6 sm:p-8 shadow-xl border-2 border-amber-400/60 h-full flex flex-col">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span className="text-xs font-bold uppercase tracking-widest text-amber-800">
                    শুভেচ্ছা বার্তা • Blessings Wall
                  </span>
                  <h3 className="font-bengali text-3xl font-bold text-red-900 mt-1">
                    আশীর্বাদ ও শুভকামনা
                  </h3>
                </div>
                <span className="px-3 py-1 rounded-full bg-red-100 text-red-900 text-xs font-bold">
                  {blessingsList.length} Wishes
                </span>
              </div>

              {/* Post a New Blessing Form */}
              <form
                onSubmit={handleAddBlessing}
                className="mt-5 bg-white p-4 rounded-2xl border border-amber-200 shadow-sm space-y-3"
              >
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <input
                    type="text"
                    required
                    value={newWishName}
                    onChange={(e) => setNewWishName(e.target.value)}
                    placeholder="আপনার নাম (Your Name)"
                    className="sm:col-span-1 px-3.5 py-2.5 rounded-xl bg-[#FFF8E7] border border-amber-200 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
                  />
                  <input
                    type="text"
                    required
                    value={newWishMessage}
                    onChange={(e) => setNewWishMessage(e.target.value)}
                    placeholder="নবদম্পতিকে আপনার আশীর্বাদ লিখুন..."
                    className="sm:col-span-2 px-3.5 py-2.5 rounded-xl bg-[#FFF8E7] border border-amber-200 text-sm font-bengali focus:outline-none focus:ring-2 focus:ring-amber-500"
                  />
                </div>
                <div className="flex justify-end">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-amber-600 hover:bg-amber-700 text-white text-xs sm:text-sm font-semibold shadow transition-colors cursor-pointer"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span className="font-bengali">
                      আশীর্বাদ পাঠান (Post Blessing)
                    </span>
                  </button>
                </div>
              </form>

              {/* Scrollable Blessings Feed */}
              <div className="mt-5 space-y-3 max-h-80 overflow-y-auto pr-1">
                {blessingsList.map((wish) => (
                  <div
                    key={wish.id}
                    className="rounded-2xl bg-white p-4 border-l-4 border-red-800 shadow-sm"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <h4 className="font-bengali font-bold text-red-950 text-base">
                        {wish.name}
                      </h4>
                      <span className="text-[11px] font-semibold text-amber-800 bg-amber-100/80 px-2.5 py-0.5 rounded-full">
                        {wish.relation}
                      </span>
                    </div>
                    <p className="font-bengali text-sm text-stone-700 mt-1.5 leading-relaxed">
                      “{wish.message}”
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </RevealSection>
      </section>
</>); }
