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
import { MIDNIGHT_SPIDERMAN_I1_PARTS } from "./data/midnightSpiderManI1";
import type { Komik2WithFooterConfig } from "./data/secretWarsBattleworldParts";
import type { DirectedComicWord } from "./data/bpNamorDoomedParts";

// ============================================================================
// SPIDER-WEB KINETIC CAPTION (SHOOTING SILK STRAND + SCALLOPED RADIAL WEB SVG)
// ============================================================================
const SPOKE_COUNT = 10;
const RADIAL_ANGLES = Array.from(
  { length: SPOKE_COUNT },
  (_, i) => (i / SPOKE_COUNT) * Math.PI * 2 + 0.14,
);

function buildScallopedRingPath(rx: number, ry: number): string {
  const pts = RADIAL_ANGLES.map((a) => ({
    x: Math.cos(a) * rx,
    y: Math.sin(a) * ry,
  }));
  let d = `M ${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)}`;
  for (let i = 0; i < pts.length; i++) {
    const p1 = pts[i];
    const p2 = pts[(i + 1) % pts.length];
    // Pull control point slightly inward toward origin for authentic spiderweb sag
    const cx = ((p1.x + p2.x) * 0.5) * 0.8;
    const cy = ((p1.y + p2.y) * 0.5) * 0.8;
    d += ` Q ${cx.toFixed(1)} ${cy.toFixed(1)} ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}`;
  }
  return d + " Z";
}

const WEB_RING_1 = buildScallopedRingPath(95, 52);
const WEB_RING_2 = buildScallopedRingPath(175, 86);
const WEB_RING_3 = buildScallopedRingPath(250, 118);

export const SpiderWebCaption: React.FC<{
  words: readonly DirectedComicWord[];
  topPercent?: number;
}> = ({ words, topPercent = 50 }) => {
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

  // Elastic web-snap spring for the word
  const pop = spring({
    frame: localF,
    fps,
    config: { damping: 12, stiffness: 300, mass: 0.48 },
  });

  // Radial spider-web burst expands behind the word and holds crisply
  const webScale = interpolate(pop, [0, 1], [0.32, 1.04]);
  const webOpacity = interpolate(localF, [0, 3, 12, 26], [0, 0.92, 0.72, 0.62], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Shooting spider-silk strand whips in from alternating top corners on frames 0..11
  const fromLeft = activeIndex % 2 === 0;
  const shootProgress = interpolate(localF, [0, 6], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const shootFade = interpolate(localF, [0, 2, 9, 14], [0, 1, 0.85, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const cleanWord = active.text.toUpperCase();
  const isCrimsonAccent =
    /SPIDER|MIDNIGHT|MONSTER|LABA|DARAH|HOROR|MUTASI|MELEDAK|TEWAS|SEKARAT|TRAGEDI|MERINDING|SADIS|9\.5|SEMBILAN/.test(
      cleanWord,
    );
  const isCyanAccent =
    !isCrimsonAccent &&
    (activeIndex % 5 === 0 ||
      /JARING|OSCORP|FELICIA|PETER|PAMAN|BEN|SAGAN|KONTRAK|PYM|CONNORS|MALAM/.test(
        cleanWord,
      ));

  const fontSize = cleanWord.length >= 12 ? 72 : cleanWord.length >= 9 ? 82 : 92;
  const textColor = isCrimsonAccent
    ? "#FF2E2E"
    : isCyanAccent
      ? "#38BDF8"
      : "#FFFFFF";
  const glowColor = isCrimsonAccent
    ? "rgba(255, 36, 36, 0.85)"
    : isCyanAccent
      ? "rgba(56, 189, 248, 0.85)"
      : "rgba(255, 255, 255, 0.55)";

  // Origin of the shooting silk line in SVG coordinates (-540..540, -280..280)
  const shootStartX = fromLeft ? -540 : 540;
  const shootStartY = -280;
  const shootCurX = interpolate(shootProgress, [0, 1], [shootStartX, 0]);
  const shootCurY = interpolate(shootProgress, [0, 1], [shootStartY, 0]);

  return (
    <div
      className="pointer-events-none absolute inset-x-0 z-30 flex items-center justify-center px-6"
      style={{ top: `${topPercent}%`, transform: "translateY(-50%)" }}
    >
      <div className="relative flex items-center justify-center">
        {/* SHOOTING SPIDER SILK STRAND (WHIPS IN ON WORD ENTRY) */}
        {shootFade > 0.01 ? (
          <svg
            width={1080}
            height={560}
            viewBox="-540 -280 1080 560"
            style={{
              position: "absolute",
              overflow: "visible",
              opacity: shootFade,
            }}
          >
            <line
              x1={shootStartX}
              y1={shootStartY}
              x2={shootCurX}
              y2={shootCurY}
              stroke="#FFFFFF"
              strokeWidth={6}
              strokeLinecap="round"
              style={{
                filter: `drop-shadow(0 0 12px ${glowColor}) drop-shadow(0 0 4px #FFFFFF)`,
              }}
            />
            <circle
              cx={shootCurX}
              cy={shootCurY}
              r={9}
              fill="#FFFFFF"
              style={{ filter: `drop-shadow(0 0 14px ${glowColor})` }}
            />
          </svg>
        ) : null}

        {/* RADIAL SCALLOPED SPIDER-WEB BURST BEHIND THE WORD */}
        <svg
          width={620}
          height={310}
          viewBox="-310 -155 620 310"
          style={{
            position: "absolute",
            overflow: "visible",
            opacity: webOpacity,
            transform: `scale(${webScale}) rotate(${fromLeft ? -3 : 3}deg)`,
            filter: `drop-shadow(0 0 10px ${glowColor}) drop-shadow(0 3px 6px rgba(0,0,0,0.95))`,
          }}
        >
          {/* Radial Web Spokes */}
          {RADIAL_ANGLES.map((a, idx) => (
            <line
              key={idx}
              x1={0}
              y1={0}
              x2={(Math.cos(a) * 290).toFixed(1)}
              y2={(Math.sin(a) * 140).toFixed(1)}
              stroke="rgba(255,255,255,0.88)"
              strokeWidth={2.4}
              strokeLinecap="round"
            />
          ))}

          {/* 3 Authentic Scalloped Concentric Web Rings */}
          <path
            d={WEB_RING_1}
            fill="none"
            stroke="rgba(255,255,255,0.92)"
            strokeWidth={2.4}
          />
          <path
            d={WEB_RING_2}
            fill="none"
            stroke="rgba(255,255,255,0.82)"
            strokeWidth={2.2}
          />
          <path
            d={WEB_RING_3}
            fill="none"
            stroke="rgba(255,255,255,0.65)"
            strokeWidth={1.8}
          />

          {/* Glistening Web Intersection Nodes */}
          {RADIAL_ANGLES.filter((_, i) => i % 2 === 0).map((a, idx) => (
            <circle
              key={idx}
              cx={(Math.cos(a) * 175).toFixed(1)}
              cy={(Math.sin(a) * 86).toFixed(1)}
              r={3.5}
              fill="#FFFFFF"
            />
          ))}
        </svg>

        {/* CRISP COMIC WORD WITH WEB-TETHERED SPRING BOUNCE */}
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
            color: textColor,
            WebkitTextStroke: "8px #000000",
            paintOrder: "stroke fill",
            textShadow: `0 7px 0 #000000, 0 0 24px ${glowColor}`,
            whiteSpace: "nowrap",
            transform: `scale(${interpolate(pop, [0, 1], [0.76, 1])}) translateY(${interpolate(pop, [0, 1], [-14, 0])}px)`,
          }}
        >
          {cleanWord}
        </span>
      </div>
    </div>
  );
};

// ============================================================================
// MIDNIGHT SPIDER-MAN KOMIK2 BASE COMPOSITION
// ============================================================================
const MidnightSpiderManBase: React.FC<{
  config: Komik2WithFooterConfig;
  includeBgm?: boolean;
}> = ({ config, includeBgm = false }) => {
  const frame = useCurrentFrame();
  const fadeOut = interpolate(
    frame,
    [config.totalFrames - 18, config.totalFrames],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  return (
    <AbsoluteFill className="bg-black">
      {/* FULL-BLEED DIRECTED COMIC CAMERA */}
      {config.scenes.map((shot, idx) => (
        <Sequence
          key={`${config.id}-shot-${idx}`}
          from={shot.from}
          durationInFrames={shot.duration}
        >
          <DirectedComicCamera shot={shot} />
        </Sequence>
      ))}

      {/* SUBTLE MIDNIGHT VIGNETTE FOR SPIDER-WEB CAPTION POP */}
      <div
        className="pointer-events-none absolute inset-0 z-10"
        style={{
          background:
            "radial-gradient(circle at 50% 50%, rgba(0,0,0,0.36) 0%, rgba(0,0,0,0.08) 44%, rgba(0,0,0,0.52) 100%)",
        }}
      />

      {/* SPIDER-WEB KINETIC CAPTION */}
      <SpiderWebCaption words={config.words} />

      {/* KOMIK2 FOOTER BAR (NOW READING + EQUALIZER + PROGRESS + 5s END-CTA) */}
      <Komik2FooterBar config={config} />

      {/* AUDIO: ENERGETIC YOUNG REVIEWER VO + 100% ROYALTY-FREE DRAMATIC BGM */}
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
      {includeBgm ? (
        <Audio
          src={staticFile("bgm-dramatic-midnight.mp3")}
          loop
          volume={(f) =>
            interpolate(
              f,
              [0, 30, config.totalFrames - 45, config.totalFrames],
              [0, 0.18, 0.18, 0],
              { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
            )
          }
          name={`${config.id} Dramatic BGM`}
        />
      ) : null}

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

export const MidnightSpiderManI1Part1: React.FC = () => (
  <MidnightSpiderManBase config={MIDNIGHT_SPIDERMAN_I1_PARTS.part1} includeBgm />
);

export const MidnightSpiderManI1Part2: React.FC = () => (
  <MidnightSpiderManBase config={MIDNIGHT_SPIDERMAN_I1_PARTS.part2} />
);

export const MidnightSpiderManI1Part3: React.FC = () => (
  <MidnightSpiderManBase config={MIDNIGHT_SPIDERMAN_I1_PARTS.part3} />
);
