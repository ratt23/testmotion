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
import { THOR_ODINFORCE_DATA } from "./data/thorOdinforce";
import type { DirectedComicWord } from "./data/bpNamorDoomedParts";
import type { Komik2WithFooterConfig } from "./data/secretWarsBattleworldParts";

// ============================================================================
// DETERMINISTIC JAGGED YELLOW LIGHTNING BOLT GENERATOR
// ============================================================================
function makeBoltPath(
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  seed: number,
  segments = 6,
  jitter = 22,
): string {
  let d = `M ${x1.toFixed(1)} ${y1.toFixed(1)}`;
  for (let i = 1; i < segments; i++) {
    const p = i / segments;
    const baseX = x1 + (x2 - x1) * p;
    const baseY = y1 + (y2 - y1) * p;
    const rand = Math.sin(seed * 12.9898 + i * 78.233) * 43758.5453;
    const n = (rand - Math.floor(rand)) * 2 - 1;
    const rand2 = Math.sin(seed * 39.3468 + i * 11.135) * 24634.6345;
    const n2 = (rand2 - Math.floor(rand2)) * 2 - 1;
    d += ` L ${(baseX + n * jitter * 0.65).toFixed(1)} ${(baseY + n2 * jitter).toFixed(1)}`;
  }
  d += ` L ${x2.toFixed(1)} ${y2.toFixed(1)}`;
  return d;
}

// ============================================================================
// THOR YELLOW LIGHTNING KINETIC CAPTION ("LISTRIK KUNING")
// ============================================================================
export const ThorLightningCaption: React.FC<{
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
    config: { damping: 12, stiffness: 320, mass: 0.44 },
  });

  // Electric jitter & ignition flash on frames 0..8 @ 60fps
  const jitterAmt = interpolate(localF, [0, 8], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const jx = Math.sin(frame * 3.7 + activeIndex) * 7 * jitterAmt;
  const jy = Math.cos(frame * 4.3 + activeIndex) * 5 * jitterAmt;
  const flashBright = interpolate(localF, [0, 2, 9], [1.75, 1.35, 1.0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Flicker lightning bolt shapes every 2 frames for live electric crackle
  const boltTick = Math.floor(frame / 2) + activeIndex * 17;
  const cleanWord = active.text.toUpperCase();
  const isGoldAccent =
    activeIndex % 4 === 0 ||
    /THOR|ODINFORCE|THORFORCE|ODIN|VALHALLA|YGGDRASIL|STORMBREAKER|MJOLNIR|URU|RUNE|KING|DOOM|TONY|STARK|ODINSLEEP|SURTUR|MATI|BANGKIT|SIHIR|PETIR|LISTRIK|DEWA/.test(
      cleanWord,
    );

  const fontSize = cleanWord.length >= 12 ? 68 : cleanWord.length >= 9 ? 78 : 90;
  const halfW = Math.max(180, cleanWord.length * 26);

  const bolts = [
    makeBoltPath(-halfW - 75, -52, halfW + 70, -34, boltTick + 1, 7, 26),
    makeBoltPath(-halfW - 60, 48, halfW + 65, 36, boltTick + 2, 7, 24),
    makeBoltPath(-halfW - 40, -10, -halfW + 45, 58, boltTick + 3, 5, 22),
    makeBoltPath(halfW - 35, -62, halfW + 55, 20, boltTick + 4, 5, 22),
    makeBoltPath(-40, -95, 25, 0, boltTick + 5, 5, 20),
  ];

  const boltOpacity = interpolate(localF, [0, 2, 16], [1, 0.95, 0.72], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      className="pointer-events-none absolute inset-x-0 z-30 flex items-center justify-center px-6"
      style={{ top: "50%", transform: "translateY(-50%)" }}
    >
      <div
        className="relative flex items-center justify-center"
        style={{
          transform: `translate(${jx.toFixed(1)}px, ${jy.toFixed(1)}px) scale(${interpolate(pop, [0, 1], [1.18, 1])})`,
          filter: `brightness(${flashBright})`,
        }}
      >
        {/* LIVE CRACKLING YELLOW LIGHTNING BOLTS */}
        <svg
          width={760}
          height={240}
          viewBox="-380 -120 760 240"
          style={{
            position: "absolute",
            overflow: "visible",
            opacity: boltOpacity,
          }}
        >
          {/* Outer Yellow Glow Pass */}
          {bolts.map((d, idx) => (
            <path
              key={`g-${idx}`}
              d={d}
              fill="none"
              stroke="#FACC15"
              strokeWidth={idx < 2 ? 10 : 7}
              strokeLinecap="round"
              strokeLinejoin="round"
              opacity={0.48}
              style={{ filter: "blur(5px)" }}
            />
          ))}
          {/* Mid Bright Gold Pass */}
          {bolts.map((d, idx) => (
            <path
              key={`m-${idx}`}
              d={d}
              fill="none"
              stroke="#FEF08A"
              strokeWidth={idx < 2 ? 4.5 : 3.2}
              strokeLinecap="round"
              strokeLinejoin="round"
              opacity={0.95}
            />
          ))}
          {/* Crisp White Hot Core */}
          {bolts.slice(0, 3).map((d, idx) => (
            <path
              key={`c-${idx}`}
              d={d}
              fill="none"
              stroke="#FFFFFF"
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          ))}
        </svg>

        {/* CRISP SOLID ELECTRIC TEXT (NO background-clip:text BUG!) */}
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
            color: isGoldAccent ? "#FACC15" : "#FEF9C3",
            WebkitTextStroke: "10px #000000",
            paintOrder: "stroke fill",
            textShadow: isGoldAccent
              ? "0 7px 0 #000000, 0 0 18px #FEF08A, 0 0 38px #EAB308, 0 0 62px #CA8A04"
              : "0 7px 0 #000000, 0 0 14px #FACC15, 0 0 30px #EAB308",
            whiteSpace: "nowrap",
          }}
        >
          {cleanWord}
        </span>
      </div>
    </div>
  );
};

// ============================================================================
// TOP ODINFORCE FACT PILLS
// ============================================================================
const THOR_FACT_BADGES = [
  "⚡ ODINFORCE • 4 FAKTA KOMIK VS FILM",
  "👑 #1: ENERGI ODIN, VILI & VE → THORFORCE",
  "🌳 #2: PENGORBANAN NYAWA DI YGGDRASIL",
  "🔥 #3: BANGKIT DARI VALHALLA (RUNE KING)",
  "⚠️ #4: KELEMAHAN ODINSLEEP & SIHIR GELAP",
];

const ThorFactPill: React.FC<{ label: string }> = ({ label }) => {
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
        className="rounded-full border-[2px] bg-[#120E02]/88 px-6 py-2.5 backdrop-blur-md"
        style={{
          borderColor: "rgba(250, 204, 21, 0.9)",
          boxShadow:
            "0 0 26px rgba(250, 204, 21, 0.52), 0 8px 22px rgba(0,0,0,0.85)",
        }}
      >
        <span
          className="font-mono text-[22px] font-black tracking-wider uppercase"
          style={{
            color: "#FEF08A",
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
// ASGARDIAN YELLOW LIGHTNING FOOTER BAR
// ============================================================================
const ThorFooterBar: React.FC<{ config: Komik2WithFooterConfig }> = ({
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
            "linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(14,10,2,0.58) 55%, rgba(14,10,2,0.92) 100%)",
        }}
      />
      <div className="pointer-events-none absolute inset-x-8 bottom-[240px] z-30 flex justify-center">
        <div
          className="relative w-full max-w-[960px] overflow-hidden rounded-full border-[2px] bg-[#100C02]/88 px-7 py-4 backdrop-blur-md"
          style={{
            borderColor: isCtaActive
              ? "rgba(254, 240, 138, 0.96)"
              : "rgba(250, 204, 21, 0.78)",
            boxShadow: isCtaActive
              ? "0 0 36px rgba(250, 204, 21, 0.72), 0 14px 32px rgba(0,0,0,0.85)"
              : "0 0 24px rgba(250, 204, 21, 0.38), 0 12px 28px rgba(0,0,0,0.8)",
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
              <span className="text-[24px]">⚡</span>
              <span className="truncate font-mono text-[21px] font-black tracking-wider text-white uppercase">
                {config.footerTitle}
              </span>
            </div>
            <div className="flex shrink-0 items-center gap-4">
              <span
                className="rounded-full px-3.5 py-1 font-mono text-[18px] font-black tracking-wider text-black uppercase"
                style={{
                  background:
                    "linear-gradient(90deg, #FEF08A 0%, #EAB308 100%)",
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
                        ? 7 + Math.abs(Math.sin(frame * 0.28 + bar * 1.4)) * 18
                        : 5,
                      borderRadius: 99,
                      background:
                        "linear-gradient(180deg, #FEF08A 0%, #EAB308 100%)",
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
                  color: "#FEF08A",
                  textShadow:
                    "0 0 16px rgba(250,204,21,0.95), 0 3px 8px rgba(0,0,0,0.9)",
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
                  "linear-gradient(90deg, #FEF9C3 0%, #FACC15 55%, #CA8A04 100%)",
              }}
            />
          </div>
        </div>
      </div>
    </>
  );
};

// ============================================================================
// MAIN COMPOSITION
// ============================================================================
export const ThorOdinforceDoomsday: React.FC = () => {
  const frame = useCurrentFrame();
  const config = THOR_ODINFORCE_DATA;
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
          <ThorFactPill label={THOR_FACT_BADGES[idx] ?? ""} />
        </Sequence>
      ))}

      <div
        className="pointer-events-none absolute inset-0 z-10"
        style={{
          background:
            "radial-gradient(circle at 50% 50%, rgba(0,0,0,0.34) 0%, rgba(0,0,0,0.06) 44%, rgba(16,12,2,0.52) 100%)",
        }}
      />

      <ThorLightningCaption words={config.words} />
      <ThorFooterBar config={config} />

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
