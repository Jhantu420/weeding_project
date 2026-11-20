import React, { useState, useEffect, useRef } from "react";
const AlpanaCorner = ({ className = "", rotate = 0 }) => (
  <svg
    viewBox="0 0 160 160"
    className={`pointer-events-none select-none ${className}`}
    style={{ transform: `rotate(${rotate}deg)` }}
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M8 8 C60 8, 120 20, 152 8 C140 40, 152 100, 152 152"
      stroke="currentColor"
      strokeWidth="2"
      strokeDasharray="4 4"
      opacity="0.6"
    />
    <path
      d="M12 12 C45 12, 85 18, 115 12 C95 35, 65 45, 45 45 C45 65, 35 95, 12 115 C18 85, 12 45, 12 12 Z"
      stroke="currentColor"
      strokeWidth="2"
    />
    {/* Lotus Petals */}
    <path
      d="M20 20 Q55 20 75 45 Q45 55 20 20 Z"
      stroke="currentColor"
      strokeWidth="1.5"
      fill="currentColor"
      fillOpacity="0.12"
    />
    <path
      d="M20 20 Q20 55 45 75 Q55 45 20 20 Z"
      stroke="currentColor"
      strokeWidth="1.5"
      fill="currentColor"
      fillOpacity="0.12"
    />
    <path
      d="M22 22 Q68 35 88 88 Q35 68 22 22 Z"
      stroke="currentColor"
      strokeWidth="1.5"
    />
    {/* Traditional Dots (Bindu) */}
    <circle cx="96" cy="24" r="3" fill="currentColor" />
    <circle cx="112" cy="18" r="2.5" fill="currentColor" />
    <circle cx="24" cy="96" r="3" fill="currentColor" />
    <circle cx="18" cy="112" r="2.5" fill="currentColor" />
    <circle cx="65" cy="65" r="4" fill="currentColor" />
    <circle cx="80" cy="52" r="2" fill="currentColor" />
    <circle cx="52" cy="80" r="2" fill="currentColor" />
  </svg>
);

/**
 * Traditional Alpana Horizontal Divider with Lotus & Conch Motif
 */
const AlpanaDivider = ({ color = "#B71C1C" }) => (
  <div className="w-full flex items-center justify-center my-6 px-4 overflow-hidden">
    <svg
      viewBox="0 0 600 48"
      className="w-full max-w-2xl h-10"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Left Paisley/Vine */}
      <path
        d="M20 24 Q90 8 160 24 T260 24"
        stroke={color}
        strokeWidth="1.5"
        opacity="0.7"
      />
      <path
        d="M20 24 Q90 40 160 24 T260 24"
        stroke={color}
        strokeWidth="1.5"
        opacity="0.7"
      />
      {/* Right Paisley/Vine */}
      <path
        d="M340 24 Q410 8 480 24 T580 24"
        stroke={color}
        strokeWidth="1.5"
        opacity="0.7"
      />
      <path
        d="M340 24 Q410 40 480 24 T580 24"
        stroke={color}
        strokeWidth="1.5"
        opacity="0.7"
      />
      {/* Dots along vines */}
      {[60, 110, 160, 210, 390, 440, 490, 540].map((cx, i) => (
        <circle key={i} cx={cx} cy="24" r="2.5" fill={color} />
      ))}
      {/* Center Lotus / Swastika-inspired auspicious flower */}
      <g transform="translate(300, 24)">
        <path
          d="M0 -18 C6 -8, 6 8, 0 18 C-6 8, -6 -8, 0 -18 Z"
          fill={color}
          fillOpacity="0.85"
        />
        <path
          d="M-18 0 C-8 -6, 8 -6, 18 0 C8 6, -8 6, -18 0 Z"
          fill={color}
          fillOpacity="0.85"
        />
        <path
          d="M-13 -13 C-4 -9, 9 4, 13 13 C4 9, -9 -4, -13 -13 Z"
          stroke={color}
          strokeWidth="1.5"
          fill="#F59E0B"
          fillOpacity="0.4"
        />
        <path
          d="M13 -13 C9 -4, -4 9, -13 13 C-9 4, 4 -9, 13 -13 Z"
          stroke={color}
          strokeWidth="1.5"
          fill="#F59E0B"
          fillOpacity="0.4"
        />
        <circle
          cx="0"
          cy="0"
          r="4"
          fill="#FFF8E7"
          stroke={color}
          strokeWidth="1.5"
        />
      </g>
    </svg>
  </div>
);

/**
 * Swaying Marigold (Genda Phool) & Mango Leaf (Aam Pata) Top Toran Garland
 */
const MarigoldGarland = () => {
  const strands = Array.from({ length: 14 });
  return (
    <div className="fixed top-0 left-0 right-0 z-30 pointer-events-none overflow-hidden h-24 flex justify-between px-1">
      {strands.map((_, idx) => {
        const isLong = idx % 2 === 0;
        const delay = `${(idx * 0.25) % 2}s`;
        return (
          <div
            key={idx}
            className="flex flex-col items-center origin-top animate-sway"
            style={{ animationDelay: delay }}
          >
            {/* Green Mango Leaf */}
            <div className="w-3 h-5 bg-emerald-800 rounded-b-full border-b border-emerald-950 shadow-sm -mt-1" />
            {/* Marigold Flowers */}
            <div className="w-5 h-5 rounded-full bg-gradient-to-br from-amber-300 via-amber-500 to-orange-600 shadow-md border border-amber-200/50 -mt-1 flex items-center justify-center">
              <div className="w-2 h-2 rounded-full bg-orange-700/40" />
            </div>
            <div className="w-5 h-5 rounded-full bg-gradient-to-br from-yellow-300 via-yellow-500 to-amber-600 shadow-md border border-yellow-200/50 -mt-1 flex items-center justify-center">
              <div className="w-2 h-2 rounded-full bg-amber-800/40" />
            </div>
            {isLong && (
              <>
                <div className="w-5 h-5 rounded-full bg-gradient-to-br from-amber-300 via-orange-500 to-red-600 shadow-md border border-amber-200/50 -mt-1" />
                <div className="w-3 h-3 rounded-full bg-red-700 shadow-sm -mt-0.5" />
              </>
            )}
          </div>
        );
      })}
    </div>
  );
};

/**
 * Custom Animated SVG Bengali Groom (Bor) Avatar
 * Features: Shola Topor, Chandan Kolka on forehead, Cream & Red Silk Punjabi, Marigold Mala
 */
const BengaliGroomAvatar = ({ isBlessed }) => (
  <div className="relative flex flex-col items-center select-none">
    {/* Soft Golden Halo */}
    <div
      className={`absolute inset-0 rounded-full bg-gradient-to-tr from-amber-400/30 via-yellow-200/40 to-red-500/20 blur-xl transition-transform duration-700 ${
        isBlessed ? "scale-125 opacity-100" : "scale-100 opacity-80"
      }`}
    />
    <svg
      viewBox="0 0 260 320"
      className="w-52 h-64 sm:w-64 sm:h-80 relative z-10 drop-shadow-xl animate-float-slow"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="groomSkin" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#F5C396" />
          <stop offset="100%" stopColor="#E2A472" />
        </linearGradient>
        <linearGradient id="punjabiSilk" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFFDF7" />
          <stop offset="60%" stopColor="#FDECC8" />
          <stop offset="100%" stopColor="#F5D393" />
        </linearGradient>
        <linearGradient id="maroonShawl" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#991B1B" />
          <stop offset="100%" stopColor="#5C0606" />
        </linearGradient>
      </defs>

      {/* Ornamental Arch Frame Behind Groom */}
      <path
        d="M35 295 L35 130 Q35 45 130 35 Q225 45 225 130 L225 295 Z"
        fill="#FFF8E7"
        stroke="#D97706"
        strokeWidth="3"
      />
      <path
        d="M43 295 L43 132 Q43 54 130 45 Q217 54 217 132 L217 295 Z"
        fill="none"
        stroke="#B71C1C"
        strokeWidth="1.5"
        strokeDasharray="4 3"
      />

      {/* Torso / Silk Punjabi */}
      <path
        d="M52 295 C52 235, 80 212, 130 212 C180 212, 208 235, 208 295 Z"
        fill="url(#punjabiSilk)"
        stroke="#D97706"
        strokeWidth="2"
      />
      {/* Traditional Embroidered Placket */}
      <rect x="122" y="215" width="16" height="75" rx="4" fill="#B71C1C" />
      <circle cx="130" cy="232" r="2.5" fill="#FBBF24" />
      <circle cx="130" cy="248" r="2.5" fill="#FBBF24" />
      <circle cx="130" cy="264" r="2.5" fill="#FBBF24" />

      {/* Maroon & Gold Silk Jor / Uttoriyo Shawl */}
      <path
        d="M72 222 Q95 265 75 295 L54 295 Q68 255 62 228 Z"
        fill="url(#maroonShawl)"
        stroke="#F59E0B"
        strokeWidth="1.5"
      />
      <path
        d="M188 222 Q165 265 185 295 L206 295 Q192 255 198 228 Z"
        fill="url(#maroonShawl)"
        stroke="#F59E0B"
        strokeWidth="1.5"
      />

      {/* Marigold & Jasmine Garland (Mala) */}
      <path
        d="M88 216 Q130 288 172 216"
        fill="none"
        stroke="#F59E0B"
        strokeWidth="11"
        strokeLinecap="round"
      />
      <path
        d="M88 216 Q130 288 172 216"
        fill="none"
        stroke="#FFFBEB"
        strokeWidth="5"
        strokeDasharray="5 7"
        strokeLinecap="round"
      />

      {/* Neck */}
      <rect
        x="115"
        y="182"
        width="30"
        height="36"
        rx="10"
        fill="url(#groomSkin)"
      />

      {/* Ears */}
      <ellipse cx="83" cy="148" rx="7" ry="12" fill="#E2A472" />
      <ellipse cx="177" cy="148" rx="7" ry="12" fill="#E2A472" />

      {/* Face */}
      <path
        d="M85 125 C85 95, 175 95, 175 125 C175 168, 156 194, 130 194 C104 194, 85 168, 85 125 Z"
        fill="url(#groomSkin)"
      />

      {/* Hair */}
      <path
        d="M84 128 C82 95, 108 86, 130 86 C152 86, 178 95, 176 128 C170 112, 155 106, 130 106 C105 106, 90 112, 84 128 Z"
        fill="#1F1614"
      />

      {/* Traditional Bengali Topor (White Shola Pith Conical Crown) */}
      <g className="origin-bottom">
        {/* Topor Spire */}
        <path
          d="M114 55 L130 14 L146 55 Z"
          fill="#FFFFFF"
          stroke="#D97706"
          strokeWidth="1.5"
        />
        <circle cx="130" cy="13" r="4" fill="#F59E0B" />
        {/* Topor Middle Tier */}
        <path
          d="M96 84 L110 52 L150 52 L164 84 Z"
          fill="#FFFDF9"
          stroke="#D97706"
          strokeWidth="1.5"
        />
        {/* Topor Base Band */}
        <rect
          x="84"
          y="80"
          width="92"
          height="16"
          rx="6"
          fill="#FFFFFF"
          stroke="#B71C1C"
          strokeWidth="1.8"
        />
        {/* Zari & Red Kalka Decorations on Topor */}
        <path
          d="M92 88 H168"
          stroke="#F59E0B"
          strokeWidth="2"
          strokeDasharray="4 3"
        />
        <circle cx="130" cy="68" r="5" fill="#B71C1C" />
        <circle cx="130" cy="68" r="2" fill="#FBBF24" />
        {/* Hanging Shola Tassels (Jhumko) on Sides of Topor */}
        <line
          x1="86"
          y1="95"
          x2="82"
          y2="122"
          stroke="#FFFFFF"
          strokeWidth="2.5"
        />
        <circle cx="82" cy="124" r="3" fill="#B71C1C" />
        <line
          x1="174"
          y1="95"
          x2="178"
          y2="122"
          stroke="#FFFFFF"
          strokeWidth="2.5"
        />
        <circle cx="178" cy="124" r="3" fill="#B71C1C" />
      </g>

      {/* Chandan Kolka (Sandalwood Forehead Dots) */}
      <circle cx="130" cy="116" r="3" fill="#B71C1C" />
      <circle cx="130" cy="109" r="1.8" fill="#FFFBEB" />
      <circle cx="121" cy="117" r="1.5" fill="#FFFBEB" />
      <circle cx="113" cy="120" r="1.5" fill="#FFFBEB" />
      <circle cx="139" cy="117" r="1.5" fill="#FFFBEB" />
      <circle cx="147" cy="120" r="1.5" fill="#FFFBEB" />

      {/* Eyebrows */}
      <path
        d="M101 131 Q111 126 121 131"
        stroke="#1F1614"
        strokeWidth="2.8"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M139 131 Q149 126 159 131"
        stroke="#1F1614"
        strokeWidth="2.8"
        strokeLinecap="round"
        fill="none"
      />

      {/* Expressive Eyes with Blinking Animation */}
      <g className="animate-blink" style={{ transformOrigin: "130px 141px" }}>
        <ellipse cx="111" cy="141" rx="6" ry="4.5" fill="#FFFFFF" />
        <circle cx="111" cy="141" r="3.2" fill="#1C1917" />
        <circle cx="112" cy="140" r="1" fill="#FFFFFF" />

        <ellipse cx="149" cy="141" rx="6" ry="4.5" fill="#FFFFFF" />
        <circle cx="149" cy="141" r="3.2" fill="#1C1917" />
        <circle cx="150" cy="140" r="1" fill="#FFFFFF" />
      </g>

      {/* Nose */}
      <path
        d="M130 142 L127 156 L133 157"
        stroke="#C68652"
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
      />

      {/* Warm Rosy Cheeks */}
      <ellipse cx="101" cy="156" rx="7" ry="4" fill="#E11D48" opacity="0.22" />
      <ellipse cx="159" cy="156" rx="7" ry="4" fill="#E11D48" opacity="0.22" />

      {/* Gentle Smile */}
      <path
        d="M118 168 Q130 179 142 168"
        stroke="#7F1D1D"
        strokeWidth="2.5"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
    <div className="mt-2 text-center">
      <span className="inline-block px-3 py-0.5 rounded-full bg-amber-100 border border-amber-300 text-amber-900 text-xs font-semibold tracking-wider uppercase">
        বর • The Groom
      </span>
      <h3 className="font-bengali text-2xl sm:text-3xl font-bold text-red-900 mt-1">
        রিতম চ্যাটার্জী
      </h3>
      <p className="font-serif text-base sm:text-lg font-semibold text-amber-800">
        Ritam Chatterjee
      </p>
    </div>
  </div>
);

/**
 * Custom Animated SVG Bengali Bride (Kone) Avatar
 * Features: Red Banarasi Saree, Bridal Mukut, Sindoor, Chandan Kolka, Nath (Nose Ring), Kohl Eyes, Jhumka
 */
const BengaliBrideAvatar = ({ isBlessed, coverWithPaan = false }) => (
  <div className="relative flex flex-col items-center select-none">
    {/* Soft Crimson & Gold Halo */}
    <div
      className={`absolute inset-0 rounded-full bg-gradient-to-tr from-red-500/30 via-amber-300/40 to-rose-400/20 blur-xl transition-transform duration-700 ${
        isBlessed ? "scale-125 opacity-100" : "scale-100 opacity-80"
      }`}
    />
    <svg
      viewBox="0 0 260 320"
      className="w-52 h-64 sm:w-64 sm:h-80 relative z-10 drop-shadow-xl animate-float-slow-delayed"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="brideSkin" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FAD0A9" />
          <stop offset="100%" stopColor="#E8AD7E" />
        </linearGradient>
        <linearGradient id="banarasiRed" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#DC2626" />
          <stop offset="55%" stopColor="#991B1B" />
          <stop offset="100%" stopColor="#650808" />
        </linearGradient>
        <linearGradient id="paanLeafGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#15803D" />
          <stop offset="100%" stopColor="#064E3B" />
        </linearGradient>
      </defs>

      {/* Ornamental Arch Frame Behind Bride */}
      <path
        d="M35 295 L35 130 Q35 45 130 35 Q225 45 225 130 L225 295 Z"
        fill="#FFF8E7"
        stroke="#B71C1C"
        strokeWidth="3"
      />
      <path
        d="M43 295 L43 132 Q43 54 130 45 Q217 54 217 132 L217 295 Z"
        fill="none"
        stroke="#D97706"
        strokeWidth="1.5"
        strokeDasharray="4 3"
      />

      {/* Red Silk Veil / Oorna Behind Head */}
      <path
        d="M62 115 Q52 210 48 295 L212 295 Q208 210 198 115 Q130 62 62 115 Z"
        fill="url(#banarasiRed)"
        stroke="#F59E0B"
        strokeWidth="2"
      />
      {/* Gold Zari Buti Dots on Veil */}
      <circle cx="72" cy="175" r="2" fill="#FBBF24" />
      <circle cx="188" cy="175" r="2" fill="#FBBF24" />
      <circle cx="66" cy="215" r="2" fill="#FBBF24" />
      <circle cx="194" cy="215" r="2" fill="#FBBF24" />

      {/* Torso / Red & Gold Banarasi Saree */}
      <path
        d="M54 295 C54 235, 82 214, 130 214 C178 214, 206 235, 206 295 Z"
        fill="url(#banarasiRed)"
        stroke="#F59E0B"
        strokeWidth="2"
      />
      {/* Banarasi Gold Border Drape (Aanchal) */}
      <path
        d="M78 220 L172 295 L196 295 L102 216 Z"
        fill="#F59E0B"
        opacity="0.85"
      />
      <path
        d="M84 220 L178 295"
        stroke="#7F1D1D"
        strokeWidth="2"
        strokeDasharray="4 3"
      />

      {/* Gold Bridal Necklace (Choker & Sita Haar) */}
      <path
        d="M106 206 Q130 222 154 206"
        fill="none"
        stroke="#FBBF24"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <path
        d="M94 218 Q130 264 166 218"
        fill="none"
        stroke="#F59E0B"
        strokeWidth="3.5"
        strokeDasharray="3 2"
      />
      <circle
        cx="130"
        cy="242"
        r="5"
        fill="#B71C1C"
        stroke="#FBBF24"
        strokeWidth="1.5"
      />

      {/* Neck */}
      <rect
        x="116"
        y="182"
        width="28"
        height="34"
        rx="10"
        fill="url(#brideSkin)"
      />

      {/* Traditional Gold Jhumka Earrings */}
      <g>
        <circle cx="83" cy="152" r="4" fill="#FBBF24" />
        <path d="M77 164 L83 155 L89 164 Z" fill="#F59E0B" />
        <circle cx="83" cy="167" r="2" fill="#DC2626" />

        <circle cx="177" cy="152" r="4" fill="#FBBF24" />
        <path d="M171 164 L177 155 L183 164 Z" fill="#F59E0B" />
        <circle cx="177" cy="167" r="2" fill="#DC2626" />
      </g>

      {/* Face */}
      <path
        d="M87 125 C87 96, 173 96, 173 125 C173 166, 155 192, 130 192 C105 192, 87 166, 87 125 Z"
        fill="url(#brideSkin)"
      />

      {/* Dark Hair Parting with Sindoor */}
      <path
        d="M85 132 C84 94, 110 85, 130 85 C150 85, 176 94, 175 132 C166 112, 148 106, 130 108 C112 106, 94 112, 85 132 Z"
        fill="#181211"
      />
      {/* Vermilion Sindoor in Hair Parting */}
      <path
        d="M130 86 L130 106"
        stroke="#DC2626"
        strokeWidth="4"
        strokeLinecap="round"
      />

      {/* Bengali Bridal Mukut (White Shola Tiara Crown) */}
      <g>
        <path
          d="M86 102 Q130 62 174 102 Q130 88 86 102 Z"
          fill="#FFFFFF"
          stroke="#D97706"
          strokeWidth="1.5"
        />
        <path
          d="M122 76 L130 56 L138 76 Z"
          fill="#FFFFFF"
          stroke="#D97706"
          strokeWidth="1.2"
        />
        <circle cx="130" cy="54" r="3.5" fill="#DC2626" />
        {/* Maang Tikka */}
        <line
          x1="130"
          y1="88"
          x2="130"
          y2="107"
          stroke="#FBBF24"
          strokeWidth="2"
        />
        <circle
          cx="130"
          cy="108"
          r="4"
          fill="#DC2626"
          stroke="#FBBF24"
          strokeWidth="1.2"
        />
      </g>

      {/* Large Red Bindi & White/Red Chandan Kolka Above Eyebrows */}
      <circle cx="130" cy="121" r="5" fill="#DC2626" />
      <circle cx="130" cy="121" r="1.5" fill="#FBBF24" />
      {/* Intricate Chandan Dots */}
      <circle cx="120" cy="117" r="1.6" fill="#FFFFFF" />
      <circle cx="112" cy="119" r="1.6" fill="#DC2626" />
      <circle cx="104" cy="122" r="1.6" fill="#FFFFFF" />
      <circle cx="97" cy="126" r="1.6" fill="#DC2626" />

      <circle cx="140" cy="117" r="1.6" fill="#FFFFFF" />
      <circle cx="148" cy="119" r="1.6" fill="#DC2626" />
      <circle cx="156" cy="122" r="1.6" fill="#FFFFFF" />
      <circle cx="163" cy="126" r="1.6" fill="#DC2626" />

      {/* Graceful Arched Eyebrows */}
      <path
        d="M101 132 Q111 126 121 132"
        stroke="#181211"
        strokeWidth="2.5"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M139 132 Q149 126 159 132"
        stroke="#181211"
        strokeWidth="2.5"
        strokeLinecap="round"
        fill="none"
      />

      {/* Bold Bengali Kohl-Rimmed Eyes (Kajal) */}
      <g className="animate-blink" style={{ transformOrigin: "130px 142px" }}>
        <path
          d="M103 142 Q111 135 119 142 Q111 148 103 142 Z"
          fill="#FFFFFF"
          stroke="#181211"
          strokeWidth="1.8"
        />
        <circle cx="111" cy="142" r="3.4" fill="#181211" />
        <circle cx="112" cy="141" r="1.1" fill="#FFFFFF" />

        <path
          d="M141 142 Q149 135 157 142 Q149 148 141 142 Z"
          fill="#FFFFFF"
          stroke="#181211"
          strokeWidth="1.8"
        />
        <circle cx="149" cy="142" r="3.4" fill="#181211" />
        <circle cx="150" cy="141" r="1.1" fill="#FFFFFF" />
      </g>

      {/* Nose & Traditional Bengali Gold Nath (Nose Ring) */}
      <path
        d="M130 143 L128 156 L132 157"
        stroke="#C68652"
        strokeWidth="1.8"
        strokeLinecap="round"
        fill="none"
      />
      <circle
        cx="123"
        cy="157"
        r="6"
        fill="none"
        stroke="#FBBF24"
        strokeWidth="1.6"
      />
      <circle cx="117" cy="157" r="1.8" fill="#DC2626" />

      {/* Bridal Blush */}
      <ellipse cx="101" cy="156" rx="7" ry="4" fill="#E11D48" opacity="0.28" />
      <ellipse cx="159" cy="156" rx="7" ry="4" fill="#E11D48" opacity="0.28" />

      {/* Crimson Bridal Smile */}
      <path
        d="M119 168 Q130 178 141 168"
        stroke="#B91C1C"
        strokeWidth="2.8"
        strokeLinecap="round"
        fill="none"
      />

      {/* Interactive Paan Pata (Betel Leaves) Overlay for Shubho Drishti Mode */}
      <g
        style={{
          transition: "all 0.9s cubic-bezier(0.22, 1, 0.36, 1)",
          transform: coverWithPaan
            ? "translateY(0px) scale(1)"
            : "translateY(135px) scale(0.85)",
          opacity: coverWithPaan ? 1 : 0,
          pointerEvents: "none",
        }}
      >
        {/* Left Betel Leaf */}
        <path
          d="M128 185 C85 175, 72 135, 102 112 C122 98, 130 120, 128 185 Z"
          fill="url(#paanLeafGrad)"
          stroke="#A3E635"
          strokeWidth="1.5"
        />
        <path
          d="M126 180 Q108 148 104 118"
          stroke="#86EFAC"
          strokeWidth="1.2"
          fill="none"
        />
        {/* Right Betel Leaf */}
        <path
          d="M132 185 C175 175, 188 135, 158 112 C138 98, 130 120, 132 185 Z"
          fill="url(#paanLeafGrad)"
          stroke="#A3E635"
          strokeWidth="1.5"
        />
        <path
          d="M134 180 Q152 148 156 118"
          stroke="#86EFAC"
          strokeWidth="1.2"
          fill="none"
        />
        {/* Alta-painted Hands holding Paan Pata */}
        <ellipse
          cx="95"
          cy="176"
          rx="11"
          ry="15"
          transform="rotate(-20 95 176)"
          fill="url(#brideSkin)"
          stroke="#DC2626"
          strokeWidth="2.5"
        />
        <ellipse
          cx="165"
          cy="176"
          rx="11"
          ry="15"
          transform="rotate(20 165 176)"
          fill="url(#brideSkin)"
          stroke="#DC2626"
          strokeWidth="2.5"
        />
        {/* Shakha & Pola Bangles */}
        <path
          d="M84 186 L104 192"
          stroke="#FFFFFF"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
        <path
          d="M83 190 L103 196"
          stroke="#DC2626"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
        <path
          d="M176 186 L156 192"
          stroke="#FFFFFF"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
        <path
          d="M177 190 L157 196"
          stroke="#DC2626"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
      </g>
    </svg>
    <div className="mt-2 text-center">
      <span className="inline-block px-3 py-0.5 rounded-full bg-red-100 border border-red-300 text-red-900 text-xs font-semibold tracking-wider uppercase">
        কনে • The Bride
      </span>
      <h3 className="font-bengali text-2xl sm:text-3xl font-bold text-red-900 mt-1">
        অনুষ্কা সেন
      </h3>
      <p className="font-serif text-base sm:text-lg font-semibold text-amber-800">
        Anushka Sen
      </p>
    </div>
  </div>
);

// ============================================================================
// REUSABLE SCROLL REVEAL WRAPPER
// ============================================================================
const RevealSection = ({ children, className = "" }) => {
  const [visible, setVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 },
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`transition-all duration-1000 ease-out ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
      } ${className}`}
    >
      {children}
    </div>
  );
};

// ============================================================================
// MAIN APPLICATION COMPONENT
export { AlpanaCorner, AlpanaDivider, MarigoldGarland, BengaliGroomAvatar, BengaliBrideAvatar, RevealSection };
