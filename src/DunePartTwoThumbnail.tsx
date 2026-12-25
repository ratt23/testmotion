import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";

export const DunePartTwoThumbnail: React.FC = () => {
  return (
    <AbsoluteFill
      className="overflow-hidden bg-[#040608]"
      style={{ fontFamily: "'Montserrat', 'Arial Black', 'Impact', sans-serif" }}
    >
      {/* LEFT HALF: PAUL ATREIDES */}
      <div
        className="absolute inset-y-0 left-0 w-[55%] overflow-hidden"
        style={{ clipPath: "polygon(0 0, 100% 0, 86% 100%, 0% 100%)" }}
      >
        <Img
          src={staticFile("dune2-review/pol_paul.jpg")}
          className="h-full w-full object-cover"
          style={{ objectPosition: "50% 20%", filter: "contrast(1.22) saturate(1.18) brightness(1.62)" }}
        />
        <AbsoluteFill style={{ background: "linear-gradient(120deg, rgba(245,158,11,0.22) 0%, rgba(0,0,0,0.08) 55%, rgba(56,189,248,0.34) 100%)" }} />
      </div>

      {/* RIGHT HALF: FEYD-RAUTHA */}
      <div
        className="absolute inset-y-0 right-0 w-[55%] overflow-hidden"
        style={{ clipPath: "polygon(14% 0, 100% 0, 100% 100%, 0% 100%)" }}
      >
        <Img
          src={staticFile("dune2-review/pol_feyd.jpg")}
          className="h-full w-full object-cover"
          style={{ objectPosition: "50% 16%", filter: "grayscale(100%) contrast(1.28) brightness(0.96)" }}
        />
        <AbsoluteFill style={{ background: "linear-gradient(240deg, rgba(56,189,248,0.18) 0%, rgba(0,0,0,0.12) 55%, rgba(239,68,68,0.24) 100%)" }} />
      </div>

      {/* Diagonal glowing spice-blue split line */}
      <svg width={1280} height={720} viewBox="0 0 1280 720" className="pointer-events-none absolute inset-0">
        <defs>
          <filter id="glowBlue" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="8" result="blur" />
            <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
        </defs>
        <line x1={704} y1={-10} x2={576} y2={730} stroke="#38BDF8" strokeWidth={14} strokeOpacity={0.78} filter="url(#glowBlue)" />
        <line x1={704} y1={-10} x2={576} y2={730} stroke="#E0F2FE" strokeWidth={4} />
      </svg>

      <AbsoluteFill className="pointer-events-none" style={{ background: "linear-gradient(180deg, rgba(4,6,8,0.45) 0%, rgba(4,6,8,0) 28%, rgba(4,6,8,0.18) 58%, rgba(4,6,8,0.94) 100%)" }} />

      {/* TOP BADGES */}
      <div className="absolute top-[30px] left-[36px] rounded-lg border-[2.5px] border-[#38BDF8] bg-[#06131C]/92 px-5 py-2" style={{ boxShadow: "0 0 22px rgba(56,189,248,0.5)" }}>
        <span className="font-mono text-[22px] font-black tracking-[0.14em] text-[#BAE6FD] uppercase">REVIEW &amp; ALUR CERITA</span>
      </div>
      <div className="absolute top-[28px] right-[36px] flex items-center gap-2 rounded-xl border-[2.5px] border-[#FACC15] bg-[#1C1404]/94 px-5 py-2" style={{ boxShadow: "0 0 26px rgba(250,204,21,0.55)" }}>
        <span className="text-[32px] leading-none text-[#FACC15]">★</span>
        <span className="font-mono text-[34px] font-black leading-none text-[#FFFBEB]">9.5</span>
        <span className="font-mono text-[20px] font-bold text-[#FCD34D]">/10</span>
      </div>

      {/* MAIN HEADLINE */}
      <div className="absolute inset-x-0 bottom-[28px] flex flex-col items-center text-center">
        <div
          style={{
            fontSize: 78, fontWeight: 900, lineHeight: 0.96, color: "#FFFFFF",
            WebkitTextStroke: "10px #040608", paintOrder: "stroke fill",
            textShadow: "0 8px 0 #040608, 0 0 28px rgba(56,189,248,0.65)",
          }}
        >
          DUNE <span style={{ color: "#38BDF8" }}>PART TWO</span>
        </div>
        <div className="mt-2 rounded-full border-[3px] border-[#FACC15] bg-[#DC2626] px-8 py-1.5" style={{ boxShadow: "0 0 28px rgba(220,38,38,0.75)" }}>
          <span className="text-[34px] font-black tracking-[0.06em] text-[#FFFBEB] uppercase">
            BUKAN PAHLAWAN BIASA!
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};
