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
import { Komik2FooterBar } from "./SecretWarsBattleworldKomik2";
import { DEADPOOL_2026_I1_PARTS } from "./data/deadpool2026I1";
import { DEADPOOL_2026_I2_PARTS } from "./data/deadpool2026I2";
import type { Komik2WithFooterConfig } from "./data/secretWarsBattleworldParts";
import type { DirectedComicWord } from "./data/bpNamorDoomedParts";

// ============================================================================
// SWORD-SLICE KINETIC CAPTION (KATANA DIAGONAL SPLIT-CUT + SLASH BEAM + SPARKS)
// ============================================================================
const SLASH_SPARKS = [
  { x: -165, y: 26, angle: -15, len: 34, color: "#FFFFFF" },
  { x: -85, y: 12, angle: -18, len: 28, color: "#FFE600" },
  { x: -10, y: -2, angle: -11, len: 42, color: "#FF2A2A" },
  { x: 70, y: -14, angle: -14, len: 30, color: "#FFFFFF" },
  { x: 145, y: -24, angle: -10, len: 36, color: "#FFE600" },
  { x: 205, y: -32, angle: -16, len: 24, color: "#FF2A2A" },
];

export const SwordSliceCaption: React.FC<{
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

  // Crisp snap-in spring (at 60fps: snappy in ~8-10 frames)
  const pop = spring({
    frame: localF,
    fps,
    config: { damping: 14, stiffness: 320, mass: 0.45 },
  });

  // Diagonal katana split-cut shear: top half & bottom half offset then snap together
  const shear = interpolate(localF, [0, 3, 10], [1, 0.72, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const topOffsetX = -18 * shear;
  const topOffsetY = -5 * shear;
  const botOffsetX = 18 * shear;
  const botOffsetY = 5 * shear;

  // Katana slash beam sweeps diagonally across the word on frames 0..11
  const beamProgress = interpolate(localF, [0, 9], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const beamOpacity = interpolate(localF, [0, 2, 7, 12], [0, 1, 0.85, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const beamTranslateX = interpolate(beamProgress, [0, 1], [-260, 260]);
  const beamScaleX = interpolate(localF, [0, 3, 10], [0.25, 1.25, 0.4], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Metallic slash sparks burst along the cut angle
  const sparkOpacity = interpolate(localF, [0, 2, 11], [0, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const sparkSpread = interpolate(localF, [0, 11], [0.35, 1.65], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const cleanWord = active.text.toUpperCase();
  const isAccent =
    activeIndex % 5 === 0 ||
    /DEADPOOL|WADE|PEDANG|KATANA|LEDAKAN|DARAH|TERORIS|BRUTAL|KEJAM|SINTING|PERCY|SHAW|9\/10|REVIEW|GILA/.test(
      cleanWord,
    );
  const fontSize = cleanWord.length >= 11 ? 76 : cleanWord.length >= 9 ? 84 : 94;

  const baseTextStyle: React.CSSProperties = {
    fontFamily: "'Montserrat', 'Arial Black', 'Impact', sans-serif",
    fontSize,
    fontWeight: 900,
    lineHeight: 1.05,
    letterSpacing: "0.02em",
    textTransform: "uppercase",
    color: isAccent ? "#FFE600" : "#FFFFFF",
    WebkitTextStroke: "8px #000000",
    paintOrder: "stroke fill",
    textShadow: isAccent
      ? "0 6px 0 #000000, 0 0 22px rgba(239,68,68,0.85)"
      : "0 6px 0 #000000, 0 0 18px rgba(0,0,0,0.9)",
    whiteSpace: "nowrap",
  };

  return (
    <div
      className="pointer-events-none absolute inset-x-0 z-30 flex items-center justify-center px-6"
      style={{ top: "50%", transform: "translateY(-50%)" }}
    >
      <div
        className="relative flex items-center justify-center"
        style={{
          transform: `scale(${interpolate(pop, [0, 1], [1.14, 1])})`,
        }}
      >
        {/* Invisible sizer so both clipped halves align pixel-perfectly */}
        <span style={{ ...baseTextStyle, opacity: 0 }}>{cleanWord}</span>

        {/* UPPER HALF OF SLICED WORD */}
        <span
          style={{
            ...baseTextStyle,
            position: "absolute",
            inset: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            clipPath: "polygon(0 0, 100% 0, 100% 41%, 0 59%)",
            transform: `translate(${topOffsetX}px, ${topOffsetY}px)`,
          }}
        >
          {cleanWord}
        </span>

        {/* LOWER HALF OF SLICED WORD */}
        <span
          style={{
            ...baseTextStyle,
            position: "absolute",
            inset: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            clipPath: "polygon(0 59%, 100% 41%, 100% 100%, 0 100%)",
            transform: `translate(${botOffsetX}px, ${botOffsetY}px)`,
          }}
        >
          {cleanWord}
        </span>

        {/* BLAZING DIAGONAL KATANA SLASH BEAM */}
        {beamOpacity > 0.01 ? (
          <div
            style={{
              position: "absolute",
              width: "145%",
              minWidth: 520,
              height: 6,
              borderRadius: 99,
              opacity: beamOpacity,
              background:
                "linear-gradient(90deg, rgba(255,30,30,0) 0%, #FF2A2A 20%, #FFFFFF 50%, #FFE600 80%, rgba(255,30,30,0) 100%)",
              boxShadow:
                "0 0 16px #FFFFFF, 0 0 30px #FF1E1E, 0 0 48px rgba(255,230,0,0.8)",
              transform: `translateX(${beamTranslateX}px) rotate(-11deg) scaleX(${beamScaleX})`,
            }}
          />
        ) : null}

        {/* METALLIC SLASH SPARKS */}
        {sparkOpacity > 0.01
          ? SLASH_SPARKS.map((sp, idx) => (
              <div
                key={idx}
                style={{
                  position: "absolute",
                  width: sp.len,
                  height: 4,
                  borderRadius: 99,
                  backgroundColor: sp.color,
                  opacity: sparkOpacity,
                  boxShadow: `0 0 10px ${sp.color}, 0 0 18px #FF1E1E`,
                  transform: `translate(${sp.x * sparkSpread}px, ${sp.y * sparkSpread}px) rotate(${sp.angle}deg)`,
                }}
              />
            ))
          : null}
      </div>
    </div>
  );
};

// ============================================================================
// DEADPOOL 2026 KOMIK2 BASE COMPOSITION (WITH SWORD-SLICE CAPTION + FOOTER)
// ============================================================================
const Deadpool2026Base: React.FC<{ config: Komik2WithFooterConfig }> = ({
  config,
}) => {
  const frame = useCurrentFrame();
  const fadeOut = interpolate(
    frame,
    [config.totalFrames - 18, config.totalFrames],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  return (
    <AbsoluteFill className="bg-black">
      {/* FULL-BLEED DIRECTED COMIC CAMERA WITH ACTION-MATCHED TRANSITIONS */}
      {config.scenes.map((shot, idx) => (
        <Sequence
          key={`${config.id}-shot-${idx}`}
          from={shot.from}
          durationInFrames={shot.duration}
        >
          <DirectedComicCamera shot={shot} />
        </Sequence>
      ))}

      {/* SUBTLE CENTER VIGNETTE FOR SWORD-SLICE CAPTION LEGIBILITY */}
      <div
        className="pointer-events-none absolute inset-0 z-10"
        style={{
          background:
            "radial-gradient(circle at 50% 50%, rgba(0,0,0,0.34) 0%, rgba(0,0,0,0.06) 44%, rgba(0,0,0,0.48) 100%)",
        }}
      />

      {/* SWORD-SLICE KATANA CAPTION */}
      <SwordSliceCaption words={config.words} />

      {/* KOMIK2 FOOTER BAR (NOW READING + EQUALIZER + PROGRESS + 5s END-CTA) */}
      <Komik2FooterBar config={config} />

      {/* AUDIO: ENERGETIC YOUNG REVIEWER VO WITH CLEAN FADE-OUT */}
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

      {/* CLEAN FADE-OUT */}
      {fadeOut > 0.005 ? (
        <AbsoluteFill
          className="pointer-events-none z-50 bg-black"
          style={{ opacity: fadeOut }}
        />
      ) : null}
    </AbsoluteFill>
  );
};

export const Deadpool2026I1Part1: React.FC = () => (
  <Deadpool2026Base config={DEADPOOL_2026_I1_PARTS.part1} />
);

export const Deadpool2026I1Part2: React.FC = () => (
  <Deadpool2026Base config={DEADPOOL_2026_I1_PARTS.part2} />
);

export const Deadpool2026I2Part1: React.FC = () => (
  <Deadpool2026Base config={DEADPOOL_2026_I2_PARTS.part1} />
);

export const Deadpool2026I2Part2: React.FC = () => (
  <Deadpool2026Base config={DEADPOOL_2026_I2_PARTS.part2} />
);
