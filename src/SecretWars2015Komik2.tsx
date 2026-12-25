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
import type { Komik2WithFooterConfig } from "./data/secretWarsBattleworldParts";
import type { DirectedComicWord } from "./data/bpNamorDoomedParts";
import { SECRET_WARS_2015_PARTS } from "./data/secretWars2015Parts";

// ============================================================================
// DOOM GREEN FIRE KINETIC CAPTION (MYSTICAL EMERALD FLAME + SVG TONGUES + WISPS)
// ============================================================================
const EMERALD_WISPS = Array.from({ length: 10 }, (_, i) => ({
  seed: i * 1.73 + 0.5,
  xSpread: -195 + i * 43,
  riseDist: 58 + (i % 4) * 26,
  size: 7 + (i % 3) * 4,
  color:
    i % 4 === 0
      ? "#ECFDF5"
      : i % 4 === 1
        ? "#BEF264"
        : i % 4 === 2
          ? "#4ADE80"
          : "#16A34A",
  delay: (i % 5) * 2,
}));

export const DoomGreenFireCaption: React.FC<{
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

  const pop = spring({
    frame: localF,
    fps,
    config: { damping: 13, stiffness: 300, mass: 0.48 },
  });

  // Karaoke flame sweep (left -> right across 0..7 frames)
  const sweepPct = interpolate(localF, [0, 7], [0, 100], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  // Mystical ignition flash (frames 0..10)
  const flashBright = interpolate(localF, [0, 2, 10], [1.65, 1.32, 1.0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const flamePulse = 0.88 + 0.12 * Math.sin(frame * 0.45 + activeIndex);

  const cleanWord = active.text.toUpperCase();
  const isAccent =
    activeIndex % 5 === 0 ||
    /DOOM|DOOMSDAY|GOD|DEWA|THANOS|REED|BATTLEWORLD|BEYONDER|BEYONDERS|INFINITY|GAUNTLET|STRANGE|MULTIVERSE|VICTOR|KIAMAT|HANCUR|MATI|TAMAT|MOLECULE|PANTHER|VALERIA|CABAL|INCURSION|9\.5|10\/10|GILA|MERINDING/.test(
      cleanWord,
    );

  const fontSize = cleanWord.length >= 12 ? 70 : cleanWord.length >= 9 ? 80 : 90;

  const baseStyle: React.CSSProperties = {
    fontFamily: "'Montserrat', 'Arial Black', 'Impact', sans-serif",
    fontSize,
    fontWeight: 900,
    lineHeight: 1.05,
    letterSpacing: "0.025em",
    textTransform: "uppercase",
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
          filter: `brightness(${flashBright})`,
        }}
      >
        {/* MYSTICAL GREEN FLAME TONGUES BEHIND TEXT */}
        <svg
          width={620}
          height={230}
          viewBox="-310 -140 620 230"
          style={{
            position: "absolute",
            overflow: "visible",
            opacity: interpolate(localF, [0, 3, 24], [0, 0.96, 0.82], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
            transform: `translateY(-10px) scaleY(${flamePulse})`,
            filter: "blur(3px)",
          }}
        >
          <path
            d={`M -235 42 Q -195 ${-78 - Math.sin(frame * 0.35) * 18} -140 16 Q -95 ${-108 + Math.cos(frame * 0.42) * 18} -45 10 Q 0 ${-128 - Math.sin(frame * 0.5) * 20} 48 12 Q 100 ${-104 + Math.sin(frame * 0.38) * 18} 150 18 Q 200 ${-76 - Math.cos(frame * 0.4) * 16} 238 42 Z`}
            fill="#16A34A"
            opacity={0.9}
          />
          <path
            d={`M -185 40 Q -135 ${-52 - Math.cos(frame * 0.48) * 14} -85 18 Q -30 ${-82 + Math.sin(frame * 0.52) * 16} 18 14 Q 72 ${-74 - Math.sin(frame * 0.44) * 14} 125 20 Q 160 ${-48 + Math.cos(frame * 0.46) * 12} 190 40 Z`}
            fill="#4ADE80"
            opacity={0.92}
          />
          <ellipse cx={0} cy={22} rx={185} ry={30} fill="#BEF264" opacity={0.55} />
        </svg>

        {/* RISING EMERALD WISPS / SPARKS */}
        {EMERALD_WISPS.map((sp, idx) => {
          const lf = Math.max(0, localF - sp.delay);
          const p = Math.min(1, lf / 22);
          const op = interpolate(p, [0, 0.2, 0.75, 1], [0, 1, 0.7, 0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });
          const sway = Math.sin(p * Math.PI * 2 + sp.seed + activeIndex) * 16;
          return op > 0.02 ? (
            <div
              key={idx}
              style={{
                position: "absolute",
                width: sp.size,
                height: sp.size * 1.45,
                borderRadius: "50% 50% 50% 50% / 65% 65% 35% 35%",
                backgroundColor: sp.color,
                opacity: op,
                boxShadow: `0 0 12px ${sp.color}, 0 0 22px #22C55E`,
                transform: `translate(${sp.xSpread + sway}px, ${24 - p * sp.riseDist}px) scale(${1 - p * 0.55})`,
              }}
            />
          ) : null;
        })}

        {/* BACK LAYER: HEAVY BLACK OUTLINE + LAYERED DOOM GREEN GLOW */}
        <span
          style={{
            ...baseStyle,
            color: "#ECFDF5",
            WebkitTextStroke: "10px #000000",
            paintOrder: "stroke fill",
            textShadow: isAccent
              ? "0 7px 0 #000000, 0 0 18px #BEF264, 0 0 36px #22C55E, 0 0 60px #15803D"
              : "0 7px 0 #000000, 0 0 16px #4ADE80, 0 0 32px #16A34A, 0 0 54px #14532D",
          }}
        >
          {cleanWord}
        </span>

        {/* FRONT LAYER: SAFE SOLID-COLOR KARAOKE GREEN-FIRE SWEEP (RAZOR BLACK STROKE, NO background-clip:text!) */}
        <span
          aria-hidden="true"
          style={{
            ...baseStyle,
            position: "absolute",
            inset: 0,
            color: isAccent ? "#BEF264" : "#4ADE80",
            WebkitTextStroke: "10px #000000",
            paintOrder: "stroke fill",
            clipPath: `inset(0 ${100 - sweepPct}% 0 0)`,
            pointerEvents: "none",
          }}
        >
          {cleanWord}
        </span>
      </div>
    </div>
  );
};

// ============================================================================
// DOOM EMERALD FOOTER BAR (NOW READING + EQUALIZER + PROGRESS + 5s END-CTA)
// ============================================================================
export const DoomFooterBar: React.FC<{ config: Komik2WithFooterConfig }> = ({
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

  const pillEnter = spring({
    frame: Math.max(0, frame - 6),
    fps,
    config: { damping: 14, stiffness: 180 },
  });

  return (
    <>
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 z-20"
        style={{
          height: "27%",
          background:
            "linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(2,10,6,0.58) 55%, rgba(2,10,6,0.92) 100%)",
        }}
      />

      <div
        className="pointer-events-none absolute inset-x-8 bottom-[240px] z-30 flex justify-center"
        style={{
          opacity: pillEnter,
          transform: `translateY(${interpolate(pillEnter, [0, 1], [24, 0])}px)`,
        }}
      >
        <div
          className="relative w-full max-w-[960px] overflow-hidden rounded-full border-[2px] bg-[#040D08]/86 px-7 py-4 backdrop-blur-md"
          style={{
            borderColor: isCtaActive
              ? "rgba(190, 242, 100, 0.92)"
              : "rgba(74, 222, 128, 0.62)",
            boxShadow: isCtaActive
              ? "0 0 34px rgba(34, 197, 94, 0.7), 0 14px 32px rgba(0,0,0,0.85)"
              : "0 0 24px rgba(34, 197, 94, 0.34), 0 12px 28px rgba(0,0,0,0.8)",
          }}
        >
          {/* Default State */}
          <div
            className="flex items-center justify-between gap-4"
            style={{
              opacity: isCtaActive ? 1 - ctaSpring : 1,
              transform: `translateY(${isCtaActive ? -ctaSpring * 26 : 0}px)`,
            }}
          >
            <div className="flex min-w-0 items-center gap-3">
              <span className="text-[24px]">📖</span>
              <span className="truncate font-mono text-[22px] font-black tracking-wider text-white uppercase">
                {config.footerTitle}
              </span>
            </div>

            <div className="flex shrink-0 items-center gap-4">
              <span
                className="rounded-full px-3.5 py-1 font-mono text-[19px] font-black tracking-wider text-[#041109] uppercase"
                style={{
                  background:
                    "linear-gradient(90deg, #BEF264 0%, #22C55E 100%)",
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
                        ? 7 + Math.abs(Math.sin(frame * 0.24 + bar * 1.4)) * 18
                        : 5,
                      borderRadius: 99,
                      background:
                        "linear-gradient(180deg, #BEF264 0%, #22C55E 55%, #15803D 100%)",
                      opacity: isSpeaking ? 0.95 : 0.35,
                    }}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Final 5 Seconds: Dynamic Doom Green End-CTA */}
          {isCtaActive ? (
            <div
              className="absolute inset-0 flex items-center justify-center px-6"
              style={{
                opacity: ctaSpring,
                transform: `translateY(${interpolate(ctaSpring, [0, 1], [28, 0])}px)`,
              }}
            >
              <span
                className="font-mono text-[25px] font-black tracking-widest uppercase"
                style={{
                  color: "#BEF264",
                  textShadow:
                    "0 0 14px rgba(34,197,94,0.95), 0 3px 8px rgba(0,0,0,0.9)",
                }}
              >
                {config.endCta}
              </span>
            </div>
          ) : null}

          {/* Progress Bar */}
          <div className="absolute inset-x-0 bottom-0 h-[4px] bg-white/15">
            <div
              className="h-full"
              style={{
                width: `${progressPct}%`,
                background:
                  "linear-gradient(90deg, #D9F99D 0%, #22C55E 60%, #047857 100%)",
              }}
            />
          </div>
        </div>
      </div>
    </>
  );
};

// ============================================================================
// SECRET WARS 2015 BASE COMPOSITION (NO BGM — PURE VO + DOOM GREEN FIRE)
// ============================================================================
const SecretWars2015Base: React.FC<{ config: Komik2WithFooterConfig }> = ({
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
      {/* FULL-BLEED DIRECTED COMIC CAMERA (ZOOMED TIGHT — NO WHITE PDF BORDERS) */}
      {config.scenes.map((shot, idx) => (
        <Sequence
          key={`${config.id}-shot-${idx}`}
          from={shot.from}
          durationInFrames={shot.duration}
        >
          <DirectedComicCamera shot={shot} />
        </Sequence>
      ))}

      {/* SUBTLE EMERALD-DARK VIGNETTE */}
      <div
        className="pointer-events-none absolute inset-0 z-10"
        style={{
          background:
            "radial-gradient(circle at 50% 50%, rgba(0,0,0,0.34) 0%, rgba(0,0,0,0.06) 44%, rgba(2,12,6,0.52) 100%)",
        }}
      />

      {/* DOOM GREEN FIRE CAPTION */}
      <DoomGreenFireCaption words={config.words} />

      {/* DOOM EMERALD FOOTER BAR */}
      <DoomFooterBar config={config} />

      {/* AUDIO: PURE VO (NO BGM PER USER REQUEST) */}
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

export const SecretWars2015Part1: React.FC = () => (
  <SecretWars2015Base config={SECRET_WARS_2015_PARTS.part1} />
);
export const SecretWars2015Part2: React.FC = () => (
  <SecretWars2015Base config={SECRET_WARS_2015_PARTS.part2} />
);
export const SecretWars2015Part3: React.FC = () => (
  <SecretWars2015Base config={SECRET_WARS_2015_PARTS.part3} />
);
export const SecretWars2015Part4: React.FC = () => (
  <SecretWars2015Base config={SECRET_WARS_2015_PARTS.part4} />
);
export const SecretWars2015Part5: React.FC = () => (
  <SecretWars2015Base config={SECRET_WARS_2015_PARTS.part5} />
);
export const SecretWars2015Part6: React.FC = () => (
  <SecretWars2015Base config={SECRET_WARS_2015_PARTS.part6} />
);
