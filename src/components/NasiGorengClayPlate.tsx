import React from "react";
import { useCurrentFrame } from "remotion";

export const NasiGorengClayPlate: React.FC = () => {
  const frame = useCurrentFrame();
  const step = Math.floor(frame / 3);
  const steamOffset = (step % 6) * 5;
  const starTilt = Math.sin(step * 1.4) * 10;

  return (
    <div
      className="relative flex h-full w-full items-center justify-center overflow-hidden"
      style={{
        background: "linear-gradient(180deg, #E6FCF5 0%, #D8F3DC 55%, #FFE8DF 100%)",
      }}
    >
      {/* Subtle pastel gingham tablecloth pattern */}
      <div
        className="absolute inset-0 opacity-35"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(99, 230, 190, 0.35) 28px, transparent 28px), linear-gradient(to bottom, rgba(99, 230, 190, 0.35) 28px, transparent 28px)",
          backgroundSize: "56px 56px",
        }}
      />

      {/* Handcrafted Claymorphic Nasi Goreng Plate SVG */}
      <svg
        viewBox="0 0 800 840"
        className="relative h-[86%] w-[86%] drop-shadow-[0_24px_30px_rgba(74,52,40,0.22)]"
      >
        <defs>
          <radialGradient id="plateGrad" cx="35%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#FFF5EB" />
            <stop offset="65%" stopColor="#FFD8BE" />
            <stop offset="100%" stopColor="#F4B694" />
          </radialGradient>
          <radialGradient id="riceGrad" cx="40%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#E6A15C" />
            <stop offset="60%" stopColor="#C87A38" />
            <stop offset="100%" stopColor="#9C5621" />
          </radialGradient>
          <radialGradient id="yolkGrad" cx="35%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#FFE066" />
            <stop offset="70%" stopColor="#FFA928" />
            <stop offset="100%" stopColor="#E67E00" />
          </radialGradient>
        </defs>

        {/* Floating Clay Steam Curls */}
        <g
          opacity="0.78"
          transform={`translate(0, ${-steamOffset})`}
          stroke="#FFFDF8"
          strokeWidth="16"
          strokeLinecap="round"
          fill="none"
        >
          <path d="M 300 180 Q 275 140 305 105" />
          <path d="M 400 155 Q 430 115 395 75" />
          <path d="M 505 180 Q 480 140 510 105" />
        </g>

        {/* Outer Peach Ceramic Clay Plate */}
        <circle cx="400" cy="465" r="320" fill="url(#plateGrad)" stroke="#FFFDF8" strokeWidth="14" />
        <circle cx="400" cy="465" r="262" fill="#FFE8D6" stroke="#F4B694" strokeWidth="6" />

        {/* Fresh Cucumber Slices */}
        <g transform="translate(195, 515)">
          <circle cx="0" cy="0" r="56" fill="#52B788" />
          <circle cx="0" cy="0" r="44" fill="#D8F3DC" />
          <circle cx="-12" cy="-8" r="6" fill="#74C69D" />
          <circle cx="14" cy="-6" r="6" fill="#74C69D" />
          <circle cx="0" cy="14" r="6" fill="#74C69D" />
        </g>
        <g transform="translate(245, 585)">
          <circle cx="0" cy="0" r="52" fill="#40916C" />
          <circle cx="0" cy="0" r="40" fill="#D8F3DC" />
          <circle cx="-10" cy="-6" r="5" fill="#74C69D" />
          <circle cx="12" cy="8" r="5" fill="#74C69D" />
        </g>

        {/* Coral Tomato Wedges */}
        <g transform="translate(590, 535) rotate(22)">
          <ellipse cx="0" cy="0" rx="58" ry="38" fill="#FF6B6B" />
          <ellipse cx="0" cy="0" rx="42" ry="24" fill="#FFA8A8" />
          <circle cx="-14" cy="0" r="4" fill="#FFE066" />
          <circle cx="14" cy="0" r="4" fill="#FFE066" />
        </g>

        {/* Puffy Pink-White Clay Kerupuk */}
        <g transform="translate(575, 345) rotate(14)">
          <rect x="-78" y="-52" width="156" height="104" rx="48" fill="#FFFDF8" stroke="#FFCCD5" strokeWidth="10" />
          <path d="M -52 -16 Q -18 -40 12 -10 T 56 -14" stroke="#FF8FA3" strokeWidth="10" strokeLinecap="round" fill="none" />
          <path d="M -46 18 Q -10 -4 20 22 T 52 14" stroke="#FF8FA3" strokeWidth="10" strokeLinecap="round" fill="none" />
        </g>

        {/* Main Golden-Brown Spiced Clay Nasi Goreng Mound */}
        <ellipse cx="395" cy="468" rx="205" ry="168" fill="url(#riceGrad)" />
        {/* Cute sculpted rice grains, scallions & chili bits */}
        <g fill="#F4C98E" opacity="0.85">
          <ellipse cx="290" cy="445" rx="18" ry="10" transform="rotate(-18 290 445)" />
          <ellipse cx="330" cy="545" rx="20" ry="11" transform="rotate(14 330 545)" />
          <ellipse cx="470" cy="555" rx="19" ry="10" transform="rotate(-12 470 555)" />
          <ellipse cx="515" cy="475" rx="18" ry="10" transform="rotate(24 515 475)" />
          <ellipse cx="315" cy="365" rx="17" ry="9" transform="rotate(10 315 365)" />
          <ellipse cx="465" cy="375" rx="18" ry="10" transform="rotate(-22 465 375)" />
        </g>
        <g fill="#52B788">
          <circle cx="275" cy="485" r="10" />
          <circle cx="495" cy="525" r="11" />
          <circle cx="385" cy="585" r="10" />
          <circle cx="445" cy="350" r="9" />
        </g>
        <g fill="#FF6B6B">
          <circle cx="335" cy="505" r="9" />
          <circle cx="525" cy="445" r="9" />
          <circle cx="295" cy="405" r="8" />
        </g>

        {/* Glossy Sunny-Side-Up Clay Fried Egg (Telur Ceplok) */}
        <g transform="translate(385, 435)">
          <path
            d="M -112 -20 C -125 -82 -45 -118 22 -96 C 95 -114 142 -48 112 18 C 128 76 62 114 -8 98 C -78 114 -132 54 -112 -20 Z"
            fill="#FFFDF8"
            stroke="#F6E6D2"
            strokeWidth="8"
          />
          <circle cx="4" cy="-2" r="56" fill="url(#yolkGrad)" />
          <ellipse cx="-16" cy="-20" rx="18" ry="10" fill="#FFFDF8" opacity="0.75" transform="rotate(-25 -16 -20)" />
        </g>

        {/* Floating Golden Clay Stars */}
        <g transform={`translate(145, 225) rotate(${starTilt})`}>
          <polygon
            points="0,-34 10,-10 36,-10 15,6 22,32 0,16 -22,32 -15,6 -36,-10 -10,-10"
            fill="#FFE066"
            stroke="#FFFDF8"
            strokeWidth="6"
            strokeLinejoin="round"
          />
        </g>
        <g transform={`translate(665, 210) rotate(${-starTilt})`}>
          <polygon
            points="0,-28 8,-8 30,-8 12,5 18,26 0,14 -18,26 -12,5 -30,-8 -8,-8"
            fill="#FFE066"
            stroke="#FFFDF8"
            strokeWidth="5"
            strokeLinejoin="round"
          />
        </g>
      </svg>
    </div>
  );
};
