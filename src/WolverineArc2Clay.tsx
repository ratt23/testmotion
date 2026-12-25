import React from "react";
import { Audio } from "@remotion/media";
import {
  AbsoluteFill,
  Easing,
  Img,
  interpolate,
  Sequence,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import type { ClaySticker } from "./components/EplClayGifVideo";
import {
  WOLVERINE_ARC2_CLAY,
  type WolverineScene,
  type WolverineVfxType,
} from "./data/wolverineArc2Clay";

const STOP_MOTION_STEP = 2;

// ============================================================================
// 1. BESPOKE PER-SCENE ATMOSPHERIC VFX & FOREGROUND PARALLAX LAYER
// ============================================================================
const SceneVfxOverlay: React.FC<{
  vfxType: WolverineVfxType;
  frame: number;
  fps: number;
  durationInFrames: number;
}> = ({ vfxType, frame, fps, durationInFrames }) => {
  const t = frame / fps;
  const progress = Math.min(1, frame / Math.max(1, durationInFrames));

  if (vfxType === "oil-lamp") {
    const flicker = 0.24 + Math.sin(t * 7.5) * 0.06 + Math.sin(t * 17.3) * 0.03;
    const envY = Math.sin(t * 1.8) * 10;
    const envRot = -4 + Math.sin(t * 1.2) * 2.5;
    return (
      <AbsoluteFill className="pointer-events-none overflow-hidden">
        {/* Pulsing warm oil lamp glow */}
        <div
          className="absolute inset-0"
          style={{
            background: `radial-gradient(circle at 65% 26%, rgba(251,191,36,${flicker.toFixed(3)}) 0%, rgba(217,119,6,0.12) 38%, rgba(0,0,0,0) 72%)`,
            mixBlendMode: "screen",
          }}
        />
        {/* Floating Vintage Wax-Sealed Letter (Elizabeth Howlett) */}
        <div
          style={{
            position: "absolute",
            left: "50%",
            top: "54%",
            translate: `-50% ${envY}px`,
            rotate: `${envRot}deg`,
          }}
        >
          <div className="relative h-[220px] w-[360px] rounded-[18px] border-4 border-[#92400E]/60 bg-gradient-to-br from-[#FEF3C7] via-[#FDE68A] to-[#D97706]/80 shadow-[0_28px_60px_rgba(0,0,0,0.8)]">
            <svg viewBox="0 0 360 220" className="h-full w-full">
              <path
                d="M 8 10 L 180 122 L 352 10"
                fill="none"
                stroke="#92400E"
                strokeWidth="4"
                strokeOpacity="0.45"
              />
              <path
                d="M 8 210 L 135 102 M 352 210 L 225 102"
                fill="none"
                stroke="#92400E"
                strokeWidth="3"
                strokeOpacity="0.3"
              />
              {/* Crimson Wax Seal */}
              <circle cx="180" cy="118" r="28" fill="#991B1B" stroke="#7F1D1D" strokeWidth="4" />
              <circle cx="180" cy="118" r="20" fill="#B91C1C" />
              <text
                x="180"
                y="126"
                textAnchor="middle"
                fill="#FEF3C7"
                fontSize="24"
                fontWeight="900"
                fontFamily="serif"
              >
                E
              </text>
            </svg>
          </div>
        </div>
      </AbsoluteFill>
    );
  }

  if (vfxType === "mist") {
    const mistX1 = interpolate(progress, [0, 1], [-120, 120]);
    const mistX2 = interpolate(progress, [0, 1], [140, -140]);
    return (
      <AbsoluteFill className="pointer-events-none overflow-hidden">
        <div
          style={{
            position: "absolute",
            inset: "-10%",
            translate: `${mistX1}px 0px`,
            background:
              "radial-gradient(ellipse at 30% 65%, rgba(186,230,253,0.22) 0%, rgba(15,23,42,0) 60%)",
            filter: "blur(28px)",
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: "-10%",
            translate: `${mistX2}px 20px`,
            background:
              "radial-gradient(ellipse at 72% 48%, rgba(226,232,240,0.18) 0%, rgba(15,23,42,0) 58%)",
            filter: "blur(34px)",
          }}
        />
      </AbsoluteFill>
    );
  }

  if (vfxType === "candle-flicker") {
    // Occasional eerie lamp-out flicker dip
    const dip = Math.sin(t * 2.1) > 0.94 ? 0.55 : 0;
    const warm = 0.2 + Math.sin(t * 9.5) * 0.06;
    return (
      <AbsoluteFill className="pointer-events-none overflow-hidden">
        <div
          className="absolute inset-0"
          style={{
            background: `radial-gradient(circle at 46% 62%, rgba(251,146,60,${warm.toFixed(3)}) 0%, rgba(0,0,0,0) 65%)`,
            mixBlendMode: "screen",
          }}
        />
        <div
          className="absolute inset-0 bg-black"
          style={{ opacity: dip }}
        />
      </AbsoluteFill>
    );
  }

  if (vfxType === "purple-aura") {
    const pulse = 0.24 + Math.sin(t * 4.2) * 0.1;
    const ringS = 0.75 + ((t * 0.45) % 1) * 1.1;
    const ringO = (1 - ((t * 0.45) % 1)) * 0.45;
    return (
      <AbsoluteFill className="pointer-events-none overflow-hidden">
        <div
          className="absolute inset-0"
          style={{
            background: `radial-gradient(circle at 52% 48%, rgba(168,85,247,${pulse.toFixed(3)}) 0%, rgba(250,204,21,0.12) 40%, rgba(0,0,0,0) 75%)`,
            mixBlendMode: "screen",
          }}
        />
        <div
          className="absolute top-1/2 left-1/2 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full border-[6px] border-purple-400/70"
          style={{ scale: `${ringS}`, opacity: ringO, filter: "blur(3px)" }}
        />
      </AbsoluteFill>
    );
  }

  if (vfxType === "purple-cracks") {
    const glow = 0.65 + Math.sin(t * 6.5) * 0.3;
    return (
      <AbsoluteFill className="pointer-events-none overflow-hidden">
        <svg
          viewBox="0 0 1080 1920"
          className="h-full w-full"
          style={{ opacity: glow, filter: "drop-shadow(0 0 16px #C084FC)" }}
        >
          <path
            d="M 540 0 L 495 280 L 580 510 L 450 760 L 610 1020 L 480 1350 L 560 1920"
            fill="none"
            stroke="#E879F9"
            strokeWidth="6"
            strokeOpacity="0.65"
          />
          <path
            d="M 580 510 L 820 430 L 1080 520 M 450 760 L 180 680 L 0 790 M 610 1020 L 900 1120 L 1080 1050"
            fill="none"
            stroke="#A855F7"
            strokeWidth="4"
            strokeOpacity="0.55"
          />
        </svg>
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 50% 50%, rgba(192,132,252,0.18) 0%, rgba(0,0,0,0) 70%)",
            mixBlendMode: "screen",
          }}
        />
      </AbsoluteFill>
    );
  }

  if (vfxType === "green-spores") {
    return (
      <AbsoluteFill className="pointer-events-none overflow-hidden">
        {Array.from({ length: 18 }).map((_, i) => {
          const x = ((i * 67 + 45) % 980) + 50;
          const speed = 36 + (i % 5) * 14;
          const y = 1920 - (((frame * speed) / 30 + i * 130) % 2100);
          const sway = Math.sin(t * 1.8 + i) * 26;
          const sz = 8 + (i % 4) * 5;
          return (
            <div
              key={i}
              style={{
                position: "absolute",
                left: x + sway,
                top: y,
                width: sz,
                height: sz,
                borderRadius: 999,
                backgroundColor: i % 3 === 0 ? "#FEF08A" : "#34D399",
                boxShadow: `0 0 ${sz * 2}px ${i % 3 === 0 ? "#FACC15" : "#10B981"}`,
                opacity: 0.65 + Math.sin(t * 3 + i) * 0.25,
              }}
            />
          );
        })}
      </AbsoluteFill>
    );
  }

  if (vfxType === "fireflies") {
    return (
      <AbsoluteFill className="pointer-events-none overflow-hidden">
        {Array.from({ length: 16 }).map((_, i) => {
          const bx = ((i * 83 + 70) % 940) + 70;
          const by = 450 + ((i * 113) % 1050);
          const dx = Math.sin(t * (0.9 + (i % 4) * 0.25) + i) * 45;
          const dy = Math.cos(t * (1.1 + (i % 3) * 0.3) + i * 1.7) * 35;
          const op = 0.25 + Math.max(0, Math.sin(t * 2.8 + i * 1.9)) * 0.75;
          return (
            <div
              key={i}
              style={{
                position: "absolute",
                left: bx + dx,
                top: by + dy,
                width: 11,
                height: 11,
                borderRadius: 999,
                backgroundColor: "#FEF08A",
                boxShadow: "0 0 20px 6px rgba(250,204,21,0.75)",
                opacity: op,
              }}
            />
          );
        })}
      </AbsoluteFill>
    );
  }

  if (vfxType === "noir-rain") {
    return (
      <AbsoluteFill className="pointer-events-none overflow-hidden">
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 22% 24%, rgba(251,146,60,0.22) 0%, rgba(0,0,0,0) 55%)",
            mixBlendMode: "screen",
          }}
        />
        {Array.from({ length: 24 }).map((_, i) => {
          const x = ((i * 53 + frame * 5) % 1200) - 60;
          const y = ((i * 137 + frame * 38) % 2100) - 100;
          return (
            <div
              key={i}
              style={{
                position: "absolute",
                left: x,
                top: y,
                width: 2.5,
                height: 65 + (i % 3) * 25,
                rotate: "14deg",
                background:
                  "linear-gradient(180deg, rgba(255,255,255,0) 0%, rgba(226,232,240,0.42) 100%)",
              }}
            />
          );
        })}
      </AbsoluteFill>
    );
  }

  if (vfxType === "spotlight") {
    const beamPulse = 0.28 + Math.sin(t * 5.2) * 0.08;
    return (
      <AbsoluteFill className="pointer-events-none overflow-hidden">
        <div
          style={{
            position: "absolute",
            top: -100,
            left: "50%",
            width: 680,
            height: 1800,
            translate: "-50% 0px",
            background: `linear-gradient(180deg, rgba(254,240,138,${beamPulse.toFixed(3)}) 0%, rgba(239,68,68,0.12) 60%, rgba(0,0,0,0) 100%)`,
            clipPath: "polygon(35% 0%, 65% 0%, 100% 100%, 0% 100%)",
            mixBlendMode: "screen",
            filter: "blur(16px)",
          }}
        />
      </AbsoluteFill>
    );
  }

  // twilight-split (Scene 10)
  const drift = Math.sin(t * 1.4) * 30;
  return (
    <AbsoluteFill className="pointer-events-none overflow-hidden">
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(90deg, rgba(168,85,247,0.22) 0%, rgba(0,0,0,0) 48%, rgba(245,158,11,0.24) 100%)",
          mixBlendMode: "screen",
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: "-5%",
          translate: `${drift}px 0px`,
          background:
            "radial-gradient(ellipse at 50% 72%, rgba(254,243,199,0.16) 0%, rgba(0,0,0,0) 60%)",
          filter: "blur(24px)",
        }}
      />
    </AbsoluteFill>
  );
};

// ============================================================================
// 2. MULTI-LAYER 3D PARALLAX CLAY DIORAMA BACKDROP
// ============================================================================
const ParallaxClayScene: React.FC<{
  scene: WolverineScene;
  durationInFrames: number;
  withEntryFlash: boolean;
}> = ({ scene, durationInFrames, withEntryFlash }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const stepIdx = Math.floor(frame / STOP_MOTION_STEP);
  const progress = Math.min(1, frame / Math.max(1, durationInFrames));

  const imgFile = scene.gifFile.replace(/\.gif$/i, ".jpg");
  const isScene1 = scene.sceneNumber === 1;

  // Multi-speed parallax pan + subtle zoom + tactile stop-motion 12fps boil
  const dir = scene.sceneNumber % 2 === 0 ? 1 : -1;
  const heroScale =
    interpolate(progress, [0, 1], [isScene1 ? 1.32 : 1.06, isScene1 ? 1.44 : 1.16]) +
    Math.sin(stepIdx * 0.3) * 0.005;
  const heroX = interpolate(progress, [0, 1], [-18 * dir, 18 * dir]);
  const heroY =
    interpolate(progress, [0, 1], [isScene1 ? 120 : -12, isScene1 ? 85 : 14]) +
    Math.cos(stepIdx * 0.4) * 1.8;
  const heroRot = Math.sin(stepIdx * 0.35) * 0.4;

  const enterFlash = withEntryFlash
    ? interpolate(frame, [0, 8], [0.72, 0], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.out(Easing.quad),
      })
    : 0;

  return (
    <AbsoluteFill className="overflow-hidden bg-[#060911]">
      {/* Hero 3D Parallax Clay Layer */}
      <Img
        src={staticFile(imgFile)}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          transform: `scale(${heroScale}) translate(${heroX}px, ${heroY}px) rotate(${heroRot}deg)${isScene1 ? " scaleX(-1)" : ""}`,
          filter: isScene1
            ? "brightness(0.76) contrast(1.16) sepia(0.32) saturate(1.3)"
            : "contrast(1.05) saturate(1.06)",
        }}
      />

      {/* Bespoke Per-Scene Atmospheric VFX + Foreground Parallax */}
      <SceneVfxOverlay
        vfxType={scene.vfxType}
        frame={frame}
        fps={fps}
        durationInFrames={durationInFrames}
      />

      {/* Crisp Editorial Vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(6,9,17,0.82) 0%, rgba(6,9,17,0.08) 28%, rgba(6,9,17,0.12) 64%, rgba(6,9,17,0.92) 100%)",
        }}
      />

      {enterFlash > 0 ? (
        <AbsoluteFill
          className="pointer-events-none"
          style={{ backgroundColor: "#FFFBEB", opacity: enterFlash }}
        />
      ) : null}
    </AbsoluteFill>
  );
};

// ============================================================================
// 3. ENLARGED POP-UP CLAY STICKERS
// ============================================================================
const WolverineStickers: React.FC<{ stickers: readonly ClaySticker[] }> = ({
  stickers,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sec = frame / fps;
  const stepIdx = Math.floor(frame / STOP_MOTION_STEP);

  return (
    <AbsoluteFill className="pointer-events-none z-30">
      {stickers.map((st) => {
        if (sec < st.startSec - 0.05 || sec > st.endSec + 0.35) return null;

        const enterFrame = Math.max(0, frame - Math.round(st.startSec * fps));
        const popIn = spring({
          frame: enterFrame,
          fps,
          config: { damping: 9, stiffness: 230 },
        });
        const popOut = interpolate(
          sec,
          [st.endSec, st.endSec + 0.25],
          [1, 0],
          { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
        );
        const scale =
          interpolate(popIn, [0, 1], [0.25, 1]) * (0.7 + 0.3 * popOut);
        const wiggle = Math.sin(stepIdx * 0.65 + st.rotateDeg) * 2.1;

        const posStyle: React.CSSProperties =
          st.position === "top-right"
            ? { position: "absolute", right: 44, top: 435 }
            : st.position === "left"
              ? { position: "absolute", left: 44, top: 520 }
              : st.position === "right"
                ? { position: "absolute", right: 44, top: 540 }
                : {
                    position: "absolute",
                    left: "50%",
                    bottom: 465,
                    translate: "-50% 0px",
                  };

        return (
          <div
            key={st.id}
            style={{
              ...posStyle,
              opacity: popIn * popOut,
              scale: `${scale}`,
              rotate: `${st.rotateDeg + wiggle}deg`,
              maxWidth: "960px",
            }}
          >
            <div
              className="flex items-center gap-5 rounded-[36px] border-[7px] border-white px-8 py-5"
              style={{
                backgroundColor: st.bg,
                boxShadow:
                  "0 14px 0 rgba(10,14,23,0.48), 0 26px 52px rgba(0,0,0,0.72)",
              }}
            >
              <span className="shrink-0 text-[58px] leading-none">
                {st.emoji}
              </span>
              <div className="flex flex-col text-left">
                <span
                  className="font-mono text-[32px] leading-[1.12] font-black tracking-tight whitespace-nowrap uppercase"
                  style={{ color: st.textColor }}
                >
                  {st.title}
                </span>
                {st.subtitle ? (
                  <span
                    className="mt-1 font-mono text-[22px] leading-tight font-extrabold whitespace-nowrap opacity-95"
                    style={{ color: st.textColor }}
                  >
                    {st.subtitle}
                  </span>
                ) : null}
              </div>
            </div>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

// ============================================================================
// 4. FULL 10-SCENE WOLVERINE ARC 2 COMPOSITION
// ============================================================================
export const WolverineArc2Clay: React.FC = () => {
  const config = WOLVERINE_ARC2_CLAY;
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const currentSec = frame / fps;

  let activeSceneIdx = 0;
  for (let i = 0; i < config.scenes.length; i++) {
    if (currentSec >= config.scenes[i].startSec) activeSceneIdx = i;
    else break;
  }
  const activeScene = config.scenes[activeSceneIdx];
  const sceneLocalFrame = Math.max(
    0,
    frame - Math.round(activeScene.startSec * fps),
  );
  const sceneDurSec = Math.max(0.5, activeScene.endSec - activeScene.startSec);
  const sceneProgressPct = interpolate(
    currentSec - activeScene.startSec,
    [0, sceneDurSec],
    [0, 100],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  const cardSpring = spring({
    frame: sceneLocalFrame,
    fps,
    config: { damping: 12, stiffness: 210 },
  });

  let activeWordIndex = 0;
  for (let i = 0; i < config.words.length; i++) {
    if (currentSec >= config.words[i].startSec) activeWordIndex = i;
    else break;
  }

  const WORDS_PER_PAGE = 3;
  const pageIndex = Math.floor(activeWordIndex / WORDS_PER_PAGE);
  const visibleWords = config.words.slice(
    pageIndex * WORDS_PER_PAGE,
    pageIndex * WORDS_PER_PAGE + WORDS_PER_PAGE,
  );
  const isSpeaking =
    currentSec >= 0.13 && currentSec <= config.audioDurationSec + 0.15;

  return (
    <AbsoluteFill className="bg-[#060911] font-sans antialiased">
      <Audio
        src={staticFile(config.audioFile)}
        from={4}
        volume={1}
        name="Wolverine Arc 2 VO"
      />

      {config.scenes.map((sc, idx) => {
        const fromF = idx === 0 ? 0 : Math.round(sc.startSec * fps);
        const endF =
          idx === config.scenes.length - 1
            ? config.totalFrames
            : Math.round(config.scenes[idx + 1].startSec * fps);
        const durF = Math.max(1, endF - fromF);
        return (
          <Sequence
            key={sc.id}
            from={fromF}
            durationInFrames={durF}
            name={`Scene ${sc.sceneNumber}: ${sc.headerTitle}`}
          >
            <ParallaxClayScene
              scene={sc}
              durationInFrames={durF}
              withEntryFlash={idx > 0}
            />
          </Sequence>
        );
      })}

      {/* Top 10-Segment Story Progress Bar */}
      <div className="pointer-events-none absolute inset-x-10 top-12 z-40 flex gap-1.5">
        {config.scenes.map((sc, idx) => {
          const fillPct =
            idx < activeSceneIdx
              ? 100
              : idx === activeSceneIdx
                ? sceneProgressPct
                : 0;
          return (
            <div
              key={sc.id}
              className="h-2.5 flex-1 overflow-hidden rounded-full bg-white/25 backdrop-blur-sm"
            >
              <div
                className="h-full rounded-full"
                style={{
                  width: `${fillPct}%`,
                  background: `linear-gradient(90deg, ${activeScene.accentColor} 0%, #FFD700 100%)`,
                }}
              />
            </div>
          );
        })}
      </div>

      {/* Enlarged Pop-Up Clay Stickers */}
      <WolverineStickers stickers={config.stickers} />

      {/* Foreground Header & Exact-Synced Spring-Pop Subtitles */}
      <div className="relative z-20 flex h-full w-full flex-col justify-between px-12 pt-24 pb-[230px]">
        <div
          className="mx-auto w-full max-w-[940px]"
          style={{
            translate: `0px ${interpolate(cardSpring, [0, 1], [-32, 0])}px`,
            opacity: interpolate(cardSpring, [0, 1], [0.4, 1]),
          }}
        >
          <div className="rounded-[34px] border-2 border-white/25 bg-[#0F172A]/82 px-8 py-6 shadow-[0_18px_46px_rgba(0,0,0,0.5)] backdrop-blur-md">
            <div className="mb-2.5 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <span
                  className="rounded-full px-5 py-1.5 font-mono text-xl font-black tracking-wider text-[#0A0E17] uppercase"
                  style={{ backgroundColor: activeScene.accentColor }}
                >
                  {activeScene.headerBadge}
                </span>
                <span className="font-mono text-lg font-bold text-slate-300">
                  {activeScene.headerSubLabel}
                </span>
              </div>

              <div className="flex h-7 items-end gap-1">
                {[0, 1, 2, 3, 4].map((bar) => (
                  <div
                    key={bar}
                    style={{
                      width: 5,
                      height: isSpeaking
                        ? 8 + Math.abs(Math.sin(frame * 0.45 + bar * 1.3)) * 20
                        : 6,
                      borderRadius: 99,
                      backgroundColor: "#FFD700",
                      opacity: isSpeaking ? 0.95 : 0.35,
                    }}
                  />
                ))}
              </div>
            </div>

            <h2 className="text-[40px] leading-[1.16] font-black tracking-tight text-white">
              {activeScene.headerTitle}
            </h2>
          </div>
        </div>

        {/* Bottom Spring-Pop Subtitles */}
        <div className="mx-auto flex min-h-[195px] w-full max-w-[960px] items-center justify-center px-4 text-center">
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-3">
            {visibleWords.map((word, idx) => {
              const globalIdx = pageIndex * WORDS_PER_PAGE + idx;
              const isActive = globalIdx === activeWordIndex;
              const isYellow = isActive || word.isKeyword;
              const wordStartFrame = Math.round(word.startSec * fps);
              const pop = spring({
                frame: Math.max(0, frame - wordStartFrame),
                fps,
                config: { damping: 10, stiffness: 260 },
              });
              const s = isActive ? interpolate(pop, [0, 1], [0.88, 1.14]) : 1;
              const y = isActive ? interpolate(pop, [0, 1], [10, -4]) : 0;

              return (
                <span
                  key={`${config.id}-${globalIdx}-${word.text}`}
                  className="inline-block text-[64px] leading-[1.12] font-black tracking-tight uppercase"
                  style={{
                    color: isYellow ? "#FFD700" : "#FFFFFF",
                    scale: `${s}`,
                    translate: `0px ${y}px`,
                    WebkitTextStroke: "3px #0A0E17",
                    textShadow:
                      "0 6px 0 #0A0E17, 0 12px 28px rgba(0, 0, 0, 0.85)",
                  }}
                >
                  {word.text}
                </span>
              );
            })}
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ============================================================================
// 5. STANDALONE 3-SECOND LOOPING CLAY GIF GENERATOR COMP (FOR EXPORTING 10 GIFs)
// ============================================================================
export const WolverineGifClip: React.FC<{ sceneIndex: number }> = ({
  sceneIndex,
}) => {
  const scene = WOLVERINE_ARC2_CLAY.scenes[sceneIndex] ?? WOLVERINE_ARC2_CLAY.scenes[0];
  return (
    <ParallaxClayScene
      scene={scene}
      durationInFrames={30}
      withEntryFlash={false}
    />
  );
};
