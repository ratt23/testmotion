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
import { ANTMAN_SPONGE_CAKE_DATA } from "./data/antmanSpongeCake";
import type { DirectedComicWord } from "./data/bpNamorDoomedParts";
import type { Komik2WithFooterConfig } from "./data/secretWarsBattleworldParts";

// ============================================================================
// CRAWLING VECTOR ANT ICON (ANIMATED LEGS + ANTENNAE)
// ============================================================================
const CrawlingAnt: React.FC<{
  x: number;
  y: number;
  angle: number;
  scale: number;
  legPhase: number;
  color: string;
}> = ({ x, y, angle, scale, legPhase, color }) => {
  const wiggle = Math.sin(legPhase) * 3.5;
  return (
    <g
      transform={`translate(${x.toFixed(1)}, ${y.toFixed(1)}) rotate(${angle.toFixed(1)}) scale(${scale})`}
    >
      {/* 6 animated legs */}
      <g stroke={color} strokeWidth={2.2} strokeLinecap="round" fill="none">
        <path d={`M -6 -2 L ${(-11 + wiggle).toFixed(1)} -10`} />
        <path d={`M 0 -2 L ${(-1 - wiggle).toFixed(1)} -11`} />
        <path d={`M 6 -2 L ${(11 + wiggle).toFixed(1)} -10`} />
        <path d={`M -6 2 L ${(-11 - wiggle).toFixed(1)} 10`} />
        <path d={`M 0 2 L ${(-1 + wiggle).toFixed(1)} 11`} />
        <path d={`M 6 2 L ${(11 - wiggle).toFixed(1)} 10`} />
        {/* 2 bobbing antennae */}
        <path d={`M 11 -1.5 Q 16 -6 ${(19 + wiggle * 0.4).toFixed(1)} -4`} />
        <path d={`M 11 1.5 Q 16 6 ${(19 - wiggle * 0.4).toFixed(1)} 4`} />
      </g>
      {/* Abdomen, Thorax, Head */}
      <ellipse cx={-9} cy={0} rx={6.2} ry={4.2} fill={color} />
      <ellipse cx={0.5} cy={0} rx={4.2} ry={3.0} fill={color} />
      <circle cx={8.2} cy={0} r={3.6} fill={color} />
    </g>
  );
};

// ============================================================================
// ANT-MARCH KINETIC CAPTION (PYM SHRINK->GROW POP + CRAWLING ANTS AROUND TEXT)
// ============================================================================
const ANT_TRACKS = [
  { row: -58, dir: 1, speed: 9.5, phase: 0.0, scale: 1.05, color: "#111827" },
  { row: -52, dir: -1, speed: 7.8, phase: 1.7, scale: 0.9, color: "#DC2626" },
  { row: 56, dir: 1, speed: 8.6, phase: 3.1, scale: 0.95, color: "#DC2626" },
  { row: 62, dir: -1, speed: 10.2, phase: 4.5, scale: 1.05, color: "#111827" },
  { row: -32, dir: 1, speed: 11.4, phase: 2.2, scale: 0.78, color: "#111827" },
  { row: 34, dir: -1, speed: 11.0, phase: 5.3, scale: 0.8, color: "#111827" },
];

export const AntMarchCaption: React.FC<{
  words: readonly DirectedComicWord[];
}> = ({ words }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  let activeIndex = -1;
  for (let i = 0; i < words.length; i++) {
    const w = words[i];
    const nextStart =
      i + 1 < words.length ? words[i + 1].startSec : w.endSec + 0.14;
    const effectiveEnd = Math.min(w.endSec + 0.08, nextStart);
    if (t >= w.startSec && t <= effectiveEnd) {
      activeIndex = i;
      break;
    }
  }
  if (activeIndex === -1) return null;

  const active = words[activeIndex];
  const localF = Math.max(0, frame - Math.round(active.startSec * fps));

  // Pym Particle Shrink -> Grow spring snap!
  const pymPop = spring({
    frame: localF,
    fps,
    config: { damping: 11, stiffness: 280, mass: 0.45 },
  });

  const cleanWord = active.text.toUpperCase();
  const isCodeAccent =
    /TELUR|EMPAT|PYM|KRIM|KOSTUM|BERI|BUAH|QUANTUM|REALM|TEMAN|KATE|KAMALA|KULKAS|MAKAN|SEKARANG|DOOM|SECRET|WARS|SCOTT|CASSIE|KODE|RAHASIA|BOLU|CAKE|SPONGE/.test(
      cleanWord,
    );
  const isRedAccent =
    !isCodeAccent &&
    (activeIndex % 5 === 0 ||
      /ANT|MAN|MERIAM|HANCUR|TERAKHIR|BERKORBAN|MENGECIL|GILA|LIAR/.test(
        cleanWord,
      ));

  const fontSize = cleanWord.length >= 12 ? 70 : cleanWord.length >= 9 ? 80 : 90;
  const fillColor = isCodeAccent
    ? "#FACC15"
    : isRedAccent
      ? "#EF4444"
      : "#FFFFFF";
  const glowColor = isCodeAccent
    ? "rgba(250, 204, 21, 0.72)"
    : isRedAccent
      ? "rgba(239, 68, 68, 0.8)"
      : "rgba(255, 255, 255, 0.45)";

  // Marching ant trail positions smoothly animated relative to word life
  const halfSpan = Math.max(170, cleanWord.length * 24);

  return (
    <div
      className="pointer-events-none absolute inset-x-0 z-30 flex items-center justify-center px-6"
      style={{ top: "50%", transform: "translateY(-50%)" }}
    >
      <div
        className="relative flex items-center justify-center"
        style={{
          transform: `scale(${interpolate(pymPop, [0, 1], [0.22, 1])})`,
        }}
      >
        {/* CRISP SOLID COMIC WORD (NO background-clip:text BUG) */}
        <span
          style={{
            position: "relative",
            zIndex: 2,
            fontFamily: "'Montserrat', 'Arial Black', 'Impact', sans-serif",
            fontSize,
            fontWeight: 900,
            lineHeight: 1.05,
            letterSpacing: "0.025em",
            textTransform: "uppercase",
            color: fillColor,
            WebkitTextStroke: "9px #000000",
            paintOrder: "stroke fill",
            textShadow: `0 7px 0 #000000, 0 0 22px ${glowColor}`,
            whiteSpace: "nowrap",
          }}
        >
          {cleanWord}
        </span>

        {/* CRAWLING SVG ANTS MARCHING OVER & AROUND THE WORD */}
        <svg
          width={680}
          height={200}
          viewBox="-340 -100 680 200"
          style={{
            position: "absolute",
            zIndex: 4,
            overflow: "visible",
            filter:
              "drop-shadow(0 0 4px rgba(255,255,255,0.75)) drop-shadow(0 2px 3px rgba(0,0,0,0.9))",
          }}
        >
          {ANT_TRACKS.map((tr, idx) => {
            const rawPos =
              ((frame * tr.speed + tr.phase * 95 + activeIndex * 40) %
                (halfSpan * 2.2)) -
              halfSpan * 1.1;
            const x = tr.dir > 0 ? rawPos : -rawPos;
            const y = tr.row + Math.sin(frame * 0.25 + tr.phase) * 4.5;
            const angle =
              (tr.dir > 0 ? 0 : 180) +
              Math.cos(frame * 0.25 + tr.phase) * 10;
            return (
              <CrawlingAnt
                key={idx}
                x={x}
                y={y}
                angle={angle}
                scale={tr.scale}
                legPhase={frame * 0.85 + tr.phase * 3}
                color={tr.color}
              />
            );
          })}
        </svg>
      </div>
    </div>
  );
};

// ============================================================================
// TOP DECODER PILLS FOR EACH SECRET CODE BEAT
// ============================================================================
const SCENE_DECODER_BADGES = [
  "🐜 TEORI: RESEP BOLU BERI = KODE RAHASIA?",
  "❤️ MAKNA #1: PESAN PERPISAHAN AYAH",
  "🥚 KODE #1: 4 TELUR = 4 PYM PARTICLES",
  "🧴 KODE #2–#4: KOSTUM • BERI • TIM",
  "⏱️ KODE #5: MASUK QUANTUM REALM SEGERA!",
];

const AntDecoderPill: React.FC<{ label: string }> = ({ label }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 210 },
  });

  return (
    <div
      className="pointer-events-none absolute inset-x-0 top-[140px] z-30 flex justify-center px-6"
      style={{
        opacity: enter,
        transform: `translateY(${interpolate(enter, [0, 1], [-22, 0])}px) scale(${interpolate(enter, [0, 1], [0.92, 1])})`,
      }}
    >
      <div
        className="rounded-full border-[2px] bg-[#140707]/88 px-6 py-2.5 backdrop-blur-md"
        style={{
          borderColor: "rgba(250, 204, 21, 0.85)",
          boxShadow:
            "0 0 24px rgba(239, 68, 68, 0.55), 0 8px 22px rgba(0,0,0,0.85)",
        }}
      >
        <span
          className="font-mono text-[22px] font-black tracking-wider uppercase"
          style={{
            color: "#FACC15",
            textShadow: "0 2px 6px rgba(0,0,0,0.9)",
          }}
        >
          {label}
        </span>
      </div>
    </div>
  );
};

// ============================================================================
// ANT-MAN CRIMSON & GOLD FOOTER BAR
// ============================================================================
const AntManFooterBar: React.FC<{ config: Komik2WithFooterConfig }> = ({
  config,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const currentSec = frame / fps;
  const isSpeaking =
    currentSec >= 0.05 && currentSec <= config.audioDurationSec + 0.1;

  const progressPct = interpolate(
    frame,
    [0, Math.max(1, config.totalFrames)],
    [0, 100],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  const ctaStartFrame = Math.max(0, config.totalFrames - 5 * fps);
  const isCtaActive = frame >= ctaStartFrame;
  const ctaSpring = spring({
    frame: Math.max(0, frame - ctaStartFrame),
    fps,
    config: { damping: 13, stiffness: 200 },
  });

  return (
    <>
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 z-20"
        style={{
          height: "27%",
          background:
            "linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(16,4,4,0.58) 55%, rgba(16,4,4,0.92) 100%)",
        }}
      />
      <div className="pointer-events-none absolute inset-x-8 bottom-[240px] z-30 flex justify-center">
        <div
          className="relative w-full max-w-[960px] overflow-hidden rounded-full border-[2px] bg-[#120606]/86 px-7 py-4 backdrop-blur-md"
          style={{
            borderColor: isCtaActive
              ? "rgba(250, 204, 21, 0.95)"
              : "rgba(239, 68, 68, 0.72)",
            boxShadow: isCtaActive
              ? "0 0 32px rgba(250, 204, 21, 0.6), 0 14px 32px rgba(0,0,0,0.85)"
              : "0 0 24px rgba(239, 68, 68, 0.35), 0 12px 28px rgba(0,0,0,0.8)",
          }}
        >
          <div
            className="flex items-center justify-between gap-4"
            style={{
              opacity: isCtaActive ? 1 - ctaSpring : 1,
              transform: `translateY(${isCtaActive ? -ctaSpring * 26 : 0}px)`,
            }}
          >
            <div className="flex min-w-0 items-center gap-3">
              <span className="text-[24px]">🐜</span>
              <span className="truncate font-mono text-[21px] font-black tracking-wider text-white uppercase">
                {config.footerTitle}
              </span>
            </div>
            <div className="flex shrink-0 items-center gap-4">
              <span
                className="rounded-full px-3.5 py-1 font-mono text-[18px] font-black tracking-wider text-black uppercase"
                style={{
                  background:
                    "linear-gradient(90deg, #FACC15 0%, #EF4444 100%)",
                }}
              >
                {config.partLabel}
              </span>
              <div className="flex h-6 items-end gap-1">
                {[0, 1, 2, 3, 4].map((bar) => (
                  <div
                    key={bar}
                    style={{
                      width: 5,
                      height: isSpeaking
                        ? 7 + Math.abs(Math.sin(frame * 0.26 + bar * 1.4)) * 18
                        : 5,
                      borderRadius: 99,
                      background:
                        "linear-gradient(180deg, #FACC15 0%, #EF4444 100%)",
                      opacity: isSpeaking ? 0.95 : 0.35,
                    }}
                  />
                ))}
              </div>
            </div>
          </div>

          {isCtaActive ? (
            <div
              className="absolute inset-0 flex items-center justify-center px-6"
              style={{
                opacity: ctaSpring,
                transform: `translateY(${interpolate(ctaSpring, [0, 1], [28, 0])}px)`,
              }}
            >
              <span
                className="font-mono text-[24px] font-black tracking-widest uppercase"
                style={{
                  color: "#FACC15",
                  textShadow:
                    "0 0 14px rgba(239,68,68,0.9), 0 3px 8px rgba(0,0,0,0.9)",
                }}
              >
                {config.endCta}
              </span>
            </div>
          ) : null}

          <div className="absolute inset-x-0 bottom-0 h-[4px] bg-white/15">
            <div
              className="h-full"
              style={{
                width: `${progressPct}%`,
                background:
                  "linear-gradient(90deg, #FACC15 0%, #EF4444 65%, #991B1B 100%)",
              }}
            />
          </div>
        </div>
      </div>
    </>
  );
};

// ============================================================================
// MAIN COMPOSITION (PREVIEW IN REMOTION STUDIO — NOT RENDERED)
// ============================================================================
export const AntManSpongeCakeTheory: React.FC = () => {
  const frame = useCurrentFrame();
  const config = ANTMAN_SPONGE_CAKE_DATA;
  const fadeOut = interpolate(
    frame,
    [config.totalFrames - 18, config.totalFrames],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  return (
    <AbsoluteFill className="bg-black">
      {config.scenes.map((shot, idx) => (
        <Sequence
          key={`${config.id}-shot-${idx}`}
          from={shot.from}
          durationInFrames={shot.duration}
        >
          <DirectedComicCamera shot={shot} />
          <AntDecoderPill label={SCENE_DECODER_BADGES[idx] ?? ""} />
        </Sequence>
      ))}

      <div
        className="pointer-events-none absolute inset-0 z-10"
        style={{
          background:
            "radial-gradient(circle at 50% 50%, rgba(0,0,0,0.32) 0%, rgba(0,0,0,0.06) 44%, rgba(18,4,4,0.52) 100%)",
        }}
      />

      <AntMarchCaption words={config.words} />
      <AntManFooterBar config={config} />

      <Audio
        src={staticFile(config.audioFile)}
        volume={(f) =>
          interpolate(
            f,
            [config.totalFrames - 30, config.totalFrames],
            [1, 0],
            { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
          )
        }
        name={`${config.id} VO`}
      />

      {fadeOut > 0.005 ? (
        <AbsoluteFill
          className="pointer-events-none z-50 bg-black"
          style={{ opacity: fadeOut }}
        />
      ) : null}
    </AbsoluteFill>
  );
};
