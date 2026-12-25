import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";

export const RamayanaThumbnail: React.FC = () => {
  return (
    <AbsoluteFill
      className="overflow-hidden bg-[#090402]"
      style={{ fontFamily: "'Montserrat', 'Arial Black', 'Impact', sans-serif" }}
    >
      {/* LEFT HALF: RAVANA (YASH) — exact FFmpeg crop 620x720 */}
      <div
        className="absolute inset-y-0 left-0 w-[55%] overflow-hidden"
        style={{
          clipPath: "polygon(0 0, 100% 0, 86% 100%, 0% 100%)",
        }}
      >
        <Img
          src={staticFile("ramayana-review/thumb_left_ravana.jpg")}
          className="h-full w-full object-cover"
          style={{
            objectPosition: "50% 10%",
            filter: "contrast(1.16) saturate(1.14) brightness(1.06)",
          }}
        />
        {/* Fiery amber/crimson rim tint on Ravana side */}
        <AbsoluteFill
          style={{
            background:
              "linear-gradient(120deg, rgba(220,38,38,0.18) 0%, rgba(12,4,2,0.04) 55%, rgba(245,158,11,0.30) 100%)",
          }}
        />
      </div>

      {/* RIGHT HALF: RAMA — exact FFmpeg crop 640x720 */}
      <div
        className="absolute inset-y-0 right-0 w-[55%] overflow-hidden"
        style={{
          clipPath: "polygon(14% 0, 100% 0, 100% 100%, 0% 100%)",
        }}
      >
        <Img
          src={staticFile("ramayana-review/thumb_right_rama.jpg")}
          className="h-full w-full object-cover"
          style={{
            objectPosition: "50% 10%",
            filter: "contrast(1.12) saturate(1.2) brightness(1.02)",
          }}
        />
        {/* Golden sunlit divine tint on Rama side */}
        <AbsoluteFill
          style={{
            background:
              "linear-gradient(240deg, rgba(250,204,21,0.16) 0%, rgba(12,6,2,0.02) 55%, rgba(245,158,11,0.28) 100%)",
          }}
        />
      </div>

      {/* Diagonal glowing golden split lightning line */}
      <svg
        width={1280}
        height={720}
        viewBox="0 0 1280 720"
        className="pointer-events-none absolute inset-0"
      >
        <defs>
          <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="8" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        <line
          x1={704}
          y1={-10}
          x2={576}
          y2={730}
          stroke="#F59E0B"
          strokeWidth={14}
          strokeOpacity={0.78}
          filter="url(#glow)"
        />
        <line
          x1={704}
          y1={-10}
          x2={576}
          y2={730}
          stroke="#FEF08A"
          strokeWidth={4}
        />
      </svg>

      {/* Dark vignette + bottom gradient for ultra-readable YouTube text */}
      <AbsoluteFill
        className="pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at 50% 42%, rgba(0,0,0,0) 38%, rgba(6,3,1,0.72) 100%)",
        }}
      />
      <AbsoluteFill
        className="pointer-events-none"
        style={{
          background:
            "linear-gradient(180deg, rgba(8,4,1,0.45) 0%, rgba(8,4,1,0) 26%, rgba(8,4,1,0.18) 56%, rgba(6,3,1,0.94) 100%)",
        }}
      />

      {/* TOP LEFT BADGE: REVIEW & ALUR CERITA */}
      <div className="absolute top-[30px] left-[36px] flex items-center gap-3">
        <div
          className="rounded-lg border-[2.5px] border-[#FACC15] bg-[#160A03]/92 px-5 py-2"
          style={{
            boxShadow: "0 0 22px rgba(250,204,21,0.5), 0 8px 20px rgba(0,0,0,0.85)",
          }}
        >
          <span className="font-mono text-[22px] font-black tracking-[0.14em] text-[#FEF08A] uppercase">
            REVIEW &amp; ALUR CERITA
          </span>
        </div>
      </div>

      {/* TOP RIGHT BADGE: 8.5/10 */}
      <div
        className="absolute top-[28px] right-[36px] flex items-center gap-2 rounded-xl border-[2.5px] border-[#F59E0B] bg-[#1C0C03]/94 px-5 py-2"
        style={{
          boxShadow: "0 0 26px rgba(245,158,11,0.6), 0 8px 22px rgba(0,0,0,0.85)",
        }}
      >
        <span className="text-[32px] leading-none text-[#FACC15]">★</span>
        <span className="font-mono text-[34px] font-black leading-none text-[#FFFBEB]">
          8.5
        </span>
        <span className="font-mono text-[20px] font-bold text-[#FCD34D]">/10</span>
      </div>

      {/* CHARACTER MICRO LABELS */}
      <div className="absolute top-[110px] left-[42px]">
        <span
          className="font-mono text-[20px] font-black tracking-[0.18em] text-[#FCA5A5] uppercase"
          style={{ textShadow: "0 3px 10px #000000" }}
        >
          RAVANA
        </span>
      </div>
      <div className="absolute top-[110px] right-[42px]">
        <span
          className="font-mono text-[20px] font-black tracking-[0.18em] text-[#FDE047] uppercase"
          style={{ textShadow: "0 3px 10px #000000" }}
        >
          RAMA
        </span>
      </div>

      {/* MAIN BOTTOM HIGH-CTR HEADLINE */}
      <div className="absolute inset-x-0 bottom-[28px] flex flex-col items-center text-center">
        <div
          style={{
            fontSize: 78,
            fontWeight: 900,
            lineHeight: 0.96,
            letterSpacing: "0.015em",
            color: "#FFFFFF",
            WebkitTextStroke: "10px #090401",
            paintOrder: "stroke fill",
            textShadow: "0 8px 0 #090401, 0 0 28px rgba(245,158,11,0.65)",
          }}
        >
          RAMAYANA <span style={{ color: "#FACC15" }}>2026</span>
        </div>

        <div
          className="mt-2 rounded-full border-[3px] border-[#F59E0B] bg-[#DC2626] px-8 py-1.5"
          style={{
            boxShadow:
              "0 0 28px rgba(220,38,38,0.75), 0 8px 20px rgba(0,0,0,0.9)",
          }}
        >
          <span
            className="text-[34px] font-black tracking-[0.06em] text-[#FFFBEB] uppercase"
            style={{ textShadow: "0 3px 6px rgba(0,0,0,0.75)" }}
          >
            PENJAHATNYA MENCURI PERHATIAN!
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};
