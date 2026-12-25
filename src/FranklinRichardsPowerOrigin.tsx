import React from "react";
import {
  AbsoluteFill,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { Audio } from "@remotion/media";
import { DirectedComicCamera } from "./BlackPantherNamorDoomedKomik2";
import type { DirectedComicWord } from "./data/bpNamorDoomedParts";
import { FRANKLIN_RICHARDS_DATA } from "./data/franklinRichardsPowerOrigin";

// ============================================================================
// SCENE 1: <PowerBadge text="REALITY WARPER • OMEGA"/> (COMIC CRAFT)
// ============================================================================
const PowerBadge: React.FC<{ text: string }> = ({ text }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame, fps, config: { damping: 12, stiffness: 210 } });

  return (
    <div
      className="pointer-events-none absolute inset-x-0 top-[145px] z-30 flex justify-center px-6"
      style={{
        opacity: enter,
        transform: `translateY(${interpolate(enter, [0, 1], [-28, 0])}px) scale(${interpolate(enter, [0, 1], [0.88, 1])}) rotate(-1.5deg)`,
      }}
    >
      <div
        className="border-[5px] border-[#09090B] bg-[#FACC15] px-8 py-3"
        style={{
          boxShadow: "10px 10px 0px #09090B, -5px -5px 0px #38BDF8",
        }}
      >
        <span className="font-mono text-[26px] font-black tracking-[0.14em] text-[#09090B] uppercase">
          ✦ {text}
        </span>
      </div>
    </div>
  );
};

// ============================================================================
// SCENE 2: <OriginSplitCard left="REED + SUE" right="MUTASI KOSMIK"/>
// ============================================================================
const OriginSplitCard: React.FC<{ left: string; right: string }> = ({ left, right }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame, fps, config: { damping: 13, stiffness: 195 } });
  const fade = interpolate(frame, [0, 10], [0, 1], { extrapolateRight: "clamp" });

  return (
    <div
      className="pointer-events-none absolute inset-x-7 top-[140px] z-30 flex items-center justify-center gap-3"
      style={{
        opacity: fade,
        transform: `translateY(${interpolate(enter, [0, 1], [-24, 0])}px) scale(${interpolate(enter, [0, 1], [0.92, 1])})`,
      }}
    >
      <div
        className="flex-1 border-[5px] border-[#09090B] bg-[#38BDF8] px-4 py-4 text-center"
        style={{ transform: "rotate(-1.5deg)", boxShadow: "8px 8px 0px #09090B" }}
      >
        <div className="font-mono text-[14px] font-black tracking-[0.18em] text-[#09090B]/80 uppercase">
          ORANG TUA
        </div>
        <div className="mt-0.5 font-mono text-[26px] font-black text-[#09090B] uppercase">
          {left}
        </div>
      </div>

      <div
        className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border-[5px] border-[#09090B] bg-[#FACC15] font-mono text-[26px] font-black text-[#09090B]"
        style={{ boxShadow: "5px 5px 0px #09090B" }}
      >
        →
      </div>

      <div
        className="flex-1 border-[5px] border-[#09090B] bg-[#FDE047] px-4 py-4 text-center"
        style={{ transform: "rotate(1.5deg)", boxShadow: "8px 8px 0px #09090B" }}
      >
        <div className="font-mono text-[14px] font-black tracking-[0.18em] text-[#7C2D12] uppercase">
          EVOLUSI DNA
        </div>
        <div className="mt-0.5 font-mono text-[26px] font-black text-[#09090B] uppercase">
          {right}
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// SCENE 3: LEFT-TO-RIGHT WIPE + <ComicTieCard/>
// ============================================================================
const CosmicWipe: React.FC = () => {
  const frame = useCurrentFrame();
  if (frame > 13) return null;
  const p = interpolate(frame, [0, 13], [0, 1], { extrapolateRight: "clamp" });
  const op = interpolate(frame, [0, 4, 13], [0.9, 0.55, 0], { extrapolateRight: "clamp" });
  return (
    <AbsoluteFill
      className="pointer-events-none z-30"
      style={{
        opacity: op,
        background:
          "linear-gradient(90deg, rgba(56,189,248,0) 0%, #38BDF8 45%, #FDE047 60%, rgba(253,224,71,0) 100%)",
        transform: `translateX(${interpolate(p, [0, 1], [-110, 110])}%)`,
      }}
    />
  );
};

const ComicTieCard: React.FC<{ issue: string; label: string }> = ({ issue, label }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame, fps, config: { damping: 12, stiffness: 210 } });

  return (
    <div
      className="pointer-events-none absolute inset-x-0 top-[140px] z-30 flex justify-center px-6"
      style={{
        opacity: enter,
        transform: `translateX(${interpolate(enter, [0, 1], [-48, 0])}px) rotate(1.2deg)`,
      }}
    >
      <div
        className="flex flex-col items-center border-[5px] border-[#09090B] bg-[#FFFDF5] px-8 py-3.5 text-center"
        style={{ boxShadow: "10px 10px 0px #09090B, -5px -5px 0px #38BDF8" }}
      >
        <div className="bg-[#0284C7] px-4 py-0.5 font-mono text-[18px] font-black tracking-[0.18em] text-white uppercase">
          {issue}
        </div>
        <div className="mt-1.5 font-sans text-[28px] font-black tracking-tight text-[#09090B] uppercase">
          {label}
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// SCENE 4: <DebateSplitBanner left="PENYELAMAT" right="DIMANFAATKAN"/>
// ============================================================================
const DebateSplitBanner: React.FC<{ left: string; right: string }> = ({ left, right }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame: Math.max(0, frame - 6), fps, config: { damping: 12, stiffness: 195 } });

  return (
    <div
      className="pointer-events-none absolute inset-x-7 bottom-[260px] z-30 flex items-center justify-center gap-3"
      style={{
        opacity: enter,
        transform: `translateY(${interpolate(enter, [0, 1], [36, 0])}px) scale(${interpolate(enter, [0, 1], [0.9, 1])})`,
      }}
    >
      <div
        className="flex-1 border-[5px] border-[#09090B] bg-[#0284C7] px-4 py-4 text-center"
        style={{ transform: "rotate(-1.8deg)", boxShadow: "8px 8px 0px #09090B" }}
      >
        <div className="font-mono text-[14px] font-black tracking-[0.18em] text-[#BAE6FD] uppercase">
          TIM A
        </div>
        <div className="mt-0.5 font-mono text-[26px] font-black text-white uppercase">
          {left}
        </div>
      </div>

      <div
        className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border-[5px] border-[#09090B] bg-[#FACC15] font-mono text-[20px] font-black text-[#09090B]"
        style={{ boxShadow: "5px 5px 0px #09090B" }}
      >
        VS
      </div>

      <div
        className="flex-1 border-[5px] border-[#09090B] bg-[#DC2626] px-4 py-4 text-center"
        style={{ transform: "rotate(1.8deg)", boxShadow: "8px 8px 0px #09090B" }}
      >
        <div className="font-mono text-[14px] font-black tracking-[0.18em] text-[#FECACA] uppercase">
          TIM B
        </div>
        <div className="mt-0.5 font-mono text-[26px] font-black text-white uppercase">
          {right}
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// COSMIC REALITY-WARP KINETIC CAPTION (SOLID COLOR + STROKE, ZERO BG-CLIP BUG)
// ============================================================================
const COSMIC_SPARKS = Array.from({ length: 8 }, (_, i) => ({
  angle: (i / 8) * Math.PI * 2 + 0.3,
  dist: 130 + (i % 3) * 42,
  size: 7 + (i % 3) * 3,
  color: i % 2 === 0 ? "#38BDF8" : "#FDE047",
}));

const CosmicRealityCaption: React.FC<{ words: readonly DirectedComicWord[] }> = ({ words }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  let activeIndex = -1;
  for (let i = 0; i < words.length; i++) {
    const w = words[i];
    const nextStart = i + 1 < words.length ? words[i + 1].startSec : w.endSec + 0.14;
    if (t >= w.startSec && t <= Math.min(w.endSec + 0.08, nextStart)) {
      activeIndex = i;
      break;
    }
  }
  if (activeIndex === -1) return null;

  const active = words[activeIndex];
  const localF = Math.max(0, frame - Math.round(active.startSec * fps));
  const pop = spring({ frame: localF, fps, config: { damping: 12, stiffness: 300, mass: 0.45 } });
  const cleanWord = active.text.toUpperCase();

  const isGoldAccent =
    /FRANKLIN|RICHARDS|REALITY|WARPING|MULTIVERSE|ARSITEK|DEWA|OMEGA|DOOM|DOOMSDAY|SECRET|WARS|PENYELAMAT|KOSMIK/.test(cleanWord);
  const isCyanAccent =
    !isGoldAccent && (activeIndex % 4 === 0 || /REED|SUE|DNA|MOLECULE|INCURSION|REALITAS|ENERGI/.test(cleanWord));

  const color = isGoldAccent ? "#FDE047" : isCyanAccent ? "#38BDF8" : "#FFFFFF";
  const glow = isGoldAccent
    ? "0 6px 0 #09090B, 0 0 18px #FACC15, 0 0 38px rgba(250,204,21,0.7)"
    : isCyanAccent
      ? "0 6px 0 #09090B, 0 0 18px #38BDF8, 0 0 38px rgba(56,189,248,0.75)"
      : "0 6px 0 #09090B, 0 0 16px rgba(56,189,248,0.45)";

  const fontSize = cleanWord.length >= 12 ? 70 : cleanWord.length >= 9 ? 80 : 90;
  const sparkProgress = interpolate(localF, [0, 12], [0, 1], { extrapolateRight: "clamp" });
  const sparkOp = interpolate(localF, [0, 3, 12], [0, 1, 0], { extrapolateRight: "clamp" });

  return (
    <div
      className="pointer-events-none absolute inset-x-0 z-30 flex items-center justify-center px-6"
      style={{ top: "50%", transform: "translateY(-50%)" }}
    >
      <div
        className="relative flex items-center justify-center"
        style={{ transform: `scale(${interpolate(pop, [0, 1], [1.18, 1])})` }}
      >
        {/* Cosmic burst sparks */}
        {sparkOp > 0.01 && (
          <svg width={520} height={240} viewBox="-260 -120 520 240" style={{ position: "absolute", overflow: "visible", opacity: sparkOp }}>
            {COSMIC_SPARKS.map((sp, idx) => {
              const x = Math.cos(sp.angle) * sp.dist * sparkProgress;
              const y = Math.sin(sp.angle) * (sp.dist * 0.55) * sparkProgress;
              return (
                <circle key={idx} cx={x} cy={y} r={sp.size * (1 - sparkProgress * 0.4)} fill={sp.color} />
              );
            })}
          </svg>
        )}
        <span
          style={{
            fontFamily: "'Montserrat', 'Arial Black', 'Impact', sans-serif",
            fontSize,
            fontWeight: 900,
            lineHeight: 1.05,
            letterSpacing: "0.025em",
            textTransform: "uppercase",
            whiteSpace: "nowrap",
            color,
            WebkitTextStroke: "9px #09090B",
            paintOrder: "stroke fill",
            textShadow: glow,
          }}
        >
          {cleanWord}
        </span>
      </div>
    </div>
  );
};

// ============================================================================
// COSMIC FOOTER BAR
// ============================================================================
const CosmicFooterBar: React.FC<{ title: string; label: string; totalFrames: number }> = ({
  title,
  label,
  totalFrames,
}) => {
  const frame = useCurrentFrame();
  const pct = Math.min(100, Math.max(0, (frame / Math.max(1, totalFrames - 1)) * 100));
  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-0 z-40">
      <div className="h-[5px] w-full bg-white/15">
        <div
          className="h-full"
          style={{
            width: `${pct.toFixed(2)}%`,
            background: "linear-gradient(90deg, #38BDF8 0%, #FACC15 100%)",
            boxShadow: "0 0 14px #38BDF8",
          }}
        />
      </div>
      <div className="flex items-center justify-between bg-[#050912]/90 px-8 py-4 backdrop-blur-md">
        <span className="font-mono text-[19px] font-black tracking-[0.14em] text-white uppercase">{title}</span>
        <span className="border-2 border-[#38BDF8] bg-[#082032] px-3 py-0.5 font-mono text-[15px] font-black tracking-[0.16em] text-[#FDE047] uppercase">
          {label}
        </span>
      </div>
    </div>
  );
};

// ============================================================================
// MAIN COMPOSITION (1080 x 1920 | 30 fps)
// ============================================================================
export const FranklinRichardsPowerOrigin: React.FC = () => {
  const { scenes, words, audioFile, totalFrames, footerTitle, partLabel } = FRANKLIN_RICHARDS_DATA;

  return (
    <AbsoluteFill className="overflow-hidden bg-[#04070E]">
      <Audio src={staticFile(audioFile)} volume={1} />

      {/* Scene 1: Hook */}
      <Sequence from={scenes[0].from} durationInFrames={scenes[0].duration}>
        <DirectedComicCamera shot={scenes[0]} />
        <AbsoluteFill className="pointer-events-none" style={{ background: "linear-gradient(180deg, rgba(4,7,14,0.62) 0%, rgba(4,7,14,0.18) 48%, rgba(4,7,14,0.78) 100%)" }} />
        <PowerBadge text="REALITY WARPER • OMEGA" />
      </Sequence>

      {/* Scene 2: Cosmic Genetics */}
      <Sequence from={scenes[1].from} durationInFrames={scenes[1].duration}>
        <DirectedComicCamera shot={scenes[1]} />
        <AbsoluteFill className="pointer-events-none" style={{ background: "linear-gradient(180deg, rgba(4,10,22,0.74) 0%, rgba(4,10,22,0.28) 48%, rgba(4,10,22,0.82) 100%)" }} />
        <OriginSplitCard left="REED + SUE" right="MUTASI KOSMIK" />
      </Sequence>

      {/* Scene 3: Secret Wars #9 */}
      <Sequence from={scenes[2].from} durationInFrames={scenes[2].duration}>
        <DirectedComicCamera shot={scenes[2]} />
        <AbsoluteFill className="pointer-events-none" style={{ background: "linear-gradient(180deg, rgba(4,10,22,0.58) 0%, rgba(4,10,22,0.14) 48%, rgba(4,10,22,0.76) 100%)" }} />
        <CosmicWipe />
        <ComicTieCard issue="SECRET WARS #9 (2015)" label="PEMBANGUN MULTIVERSE" />
      </Sequence>

      {/* Scene 4: Sisi Gelap & Batasan */}
      <Sequence from={scenes[3].from} durationInFrames={scenes[3].duration}>
        <DirectedComicCamera shot={scenes[3]} />
        <AbsoluteFill className="pointer-events-none" style={{ background: "linear-gradient(180deg, rgba(4,7,14,0.52) 0%, rgba(4,7,14,0.18) 46%, rgba(4,7,14,0.86) 100%)" }} />
        <DebateSplitBanner left="PENYELAMAT" right="DIMANFAATKAN" />
      </Sequence>

      <CosmicRealityCaption words={words} />
      <CosmicFooterBar title={footerTitle} label={partLabel} totalFrames={totalFrames} />
    </AbsoluteFill>
  );
};
