import React from "react";
import { Audio } from "@remotion/media";
import {
  AbsoluteFill,
  AnimatedImage,
  Easing,
  interpolate,
  Sequence,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import type { ClaySticker } from "./components/EplClayGifVideo";
import {
  WOLVERINE_ARC3_CLAY,
  type Wolverine3Scene,
  type Wolverine3VfxType,
} from "./data/wolverineArc3Clay";

const STOP_MOTION_STEP = 2;

// ============================================================================
// 1. 8 BESPOKE 16:9 LANDSCAPE VFX OVERLAYS
// ============================================================================
const LandscapeVfxOverlay: React.FC<{
  vfxType: Wolverine3VfxType;
  frame: number;
  fps: number;
  durationInFrames: number;
}> = ({ vfxType, frame, fps, durationInFrames }) => {
  const t = frame / fps;
  const progress = Math.min(1, frame / Math.max(1, durationInFrames));

  if (vfxType === "ghost-mist") {
    const x1 = interpolate(progress, [0, 1], [-180, 180]);
    const x2 = interpolate(progress, [0, 1], [160, -160]);
    return (
      <AbsoluteFill className="pointer-events-none overflow-hidden">
        <div
          style={{
            position: "absolute",
            inset: "-10%",
            translate: `${x1}px 0px`,
            background:
              "radial-gradient(ellipse at 35% 75%, rgba(186,230,253,0.22) 0%, rgba(0,0,0,0) 58%)",
            filter: "blur(32px)",
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: "-10%",
            translate: `${x2}px 0px`,
            background:
              "radial-gradient(ellipse at 70% 62%, rgba(226,232,240,0.16) 0%, rgba(0,0,0,0) 55%)",
            filter: "blur(36px)",
          }}
        />
      </AbsoluteFill>
    );
  }

  if (vfxType === "forest-leaves") {
    return (
      <AbsoluteFill className="pointer-events-none overflow-hidden">
        {Array.from({ length: 16 }).map((_, i) => {
          const x = ((i * 131 + frame * 3.5) % 2040) - 60;
          const y = ((i * 97 + frame * (2.2 + (i % 3))) % 1180) - 50;
          const rot = frame * 2 + i * 40;
          return (
            <div
              key={i}
              style={{
                position: "absolute",
                left: x,
                top: y,
                width: 14 + (i % 3) * 5,
                height: 8 + (i % 2) * 4,
                borderRadius: "60% 0 60% 0",
                backgroundColor: i % 2 === 0 ? "#F59E0B" : "#D97706",
                opacity: 0.72,
                rotate: `${rot}deg`,
              }}
            />
          );
        })}
      </AbsoluteFill>
    );
  }

  if (vfxType === "heart-pulse") {
    const beat = Math.pow(Math.max(0, Math.sin(t * 5.2)), 4);
    const ringS = 0.5 + ((t * 0.9) % 1) * 1.4;
    const ringO = (1 - ((t * 0.9) % 1)) * 0.55;
    return (
      <AbsoluteFill className="pointer-events-none overflow-hidden">
        <div
          className="absolute inset-0"
          style={{
            background: `radial-gradient(circle at 35% 52%, rgba(239,68,68,${(0.16 + beat * 0.28).toFixed(3)}) 0%, rgba(153,27,27,0.12) 45%, rgba(0,0,0,0) 75%)`,
            mixBlendMode: "screen",
          }}
        />
        <div
          style={{
            position: "absolute",
            left: "32%",
            top: "52%",
            width: 340,
            height: 340,
            translate: "-50% -50%",
            borderRadius: 999,
            border: "6px solid rgba(248,113,113,0.8)",
            scale: `${ringS}`,
            opacity: ringO,
            filter: "blur(3px)",
          }}
        />
      </AbsoluteFill>
    );
  }

  if (vfxType === "blue-sparks") {
    return (
      <AbsoluteFill className="pointer-events-none overflow-hidden">
        {Array.from({ length: 18 }).map((_, i) => {
          const x = 180 + ((i * 107 + Math.sin(t * 3 + i) * 60) % 1560);
          const y = 160 + ((i * 73 + Math.cos(t * 2.5 + i) * 50) % 740);
          const op = 0.25 + Math.max(0, Math.sin(t * 9 + i * 2.1)) * 0.75;
          const isBlue = i % 2 === 0;
          return (
            <div
              key={i}
              style={{
                position: "absolute",
                left: x,
                top: y,
                width: 10,
                height: 10,
                borderRadius: 999,
                backgroundColor: isBlue ? "#38BDF8" : "#FEF08A",
                boxShadow: `0 0 18px 5px ${isBlue ? "rgba(56,189,248,0.8)" : "rgba(250,204,21,0.75)"}`,
                opacity: op,
              }}
            />
          );
        })}
      </AbsoluteFill>
    );
  }

  if (vfxType === "toxic-cave") {
    const pulse = 0.22 + Math.sin(t * 3.5) * 0.08;
    return (
      <AbsoluteFill className="pointer-events-none overflow-hidden">
        <div
          className="absolute inset-0"
          style={{
            background: `radial-gradient(circle at 68% 58%, rgba(16,185,129,${pulse.toFixed(3)}) 0%, rgba(6,182,212,0.14) 38%, rgba(2,6,23,0.48) 85%)`,
            mixBlendMode: "screen",
          }}
        />
        {Array.from({ length: 14 }).map((_, i) => {
          const x = 200 + ((i * 127) % 1520) + Math.sin(t * 2 + i) * 30;
          const y = 1080 - (((frame * (28 + (i % 4) * 10)) / 30 + i * 90) % 1180);
          return (
            <div
              key={i}
              style={{
                position: "absolute",
                left: x,
                top: y,
                width: 9,
                height: 9,
                borderRadius: 999,
                backgroundColor: "#34D399",
                boxShadow: "0 0 16px #10B981",
                opacity: 0.7,
              }}
            />
          );
        })}
      </AbsoluteFill>
    );
  }

  if (vfxType === "gold-glints") {
    const glint = 0.18 + Math.sin(t * 4.2) * 0.1;
    return (
      <AbsoluteFill className="pointer-events-none overflow-hidden">
        <div
          className="absolute inset-0"
          style={{
            background: `radial-gradient(circle at 74% 44%, rgba(250,204,21,${glint.toFixed(3)}) 0%, rgba(217,119,6,0.1) 36%, rgba(0,0,0,0) 70%)`,
            mixBlendMode: "screen",
          }}
        />
      </AbsoluteFill>
    );
  }

  if (vfxType === "gold-storm") {
    const flash = Math.sin(t * 7.3) > 0.92 ? 0.35 : 0;
    return (
      <AbsoluteFill className="pointer-events-none overflow-hidden">
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 60% 45%, rgba(250,204,21,0.28) 0%, rgba(0,0,0,0) 58%)",
            mixBlendMode: "screen",
          }}
        />
        {Array.from({ length: 28 }).map((_, i) => {
          const x = ((i * 79 + frame * 8) % 2080) - 80;
          const y = ((i * 97 + frame * 44) % 1200) - 80;
          return (
            <div
              key={i}
              style={{
                position: "absolute",
                left: x,
                top: y,
                width: 2.5,
                height: 55 + (i % 3) * 20,
                rotate: "15deg",
                background:
                  "linear-gradient(180deg, rgba(255,255,255,0) 0%, rgba(254,240,138,0.5) 100%)",
              }}
            />
          );
        })}
        <div
          className="absolute inset-0 bg-amber-100"
          style={{ opacity: flash, mixBlendMode: "screen" }}
        />
      </AbsoluteFill>
    );
  }

  // athena-beam (Scene 8)
  const beamPulse = 0.42 + Math.sin(t * 4.5) * 0.12;
  return (
    <AbsoluteFill className="pointer-events-none overflow-hidden">
      {/* Heavenly Blue Athena Energy Pillar Descending from Sky */}
      <div
        style={{
          position: "absolute",
          top: -60,
          left: "50%",
          width: 720,
          height: 1200,
          translate: "-50% 0px",
          background: `linear-gradient(180deg, rgba(96,165,250,${beamPulse.toFixed(3)}) 0%, rgba(56,189,248,0.28) 55%, rgba(37,99,235,0.08) 100%)`,
          clipPath: "polygon(36% 0%, 64% 0%, 100% 100%, 0% 100%)",
          mixBlendMode: "screen",
          filter: "blur(18px)",
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 30%, rgba(147,197,253,0.34) 0%, rgba(0,0,0,0) 68%)",
          mixBlendMode: "screen",
        }}
      />
    </AbsoluteFill>
  );
};

// ============================================================================
// 2. 16:9 LANDSCAPE PARALLAX GIF SCENE BACKDROP
// ============================================================================
const LandscapeGifScene: React.FC<{
  scene: Wolverine3Scene;
  durationInFrames: number;
  withEntryFlash: boolean;
}> = ({ scene, durationInFrames, withEntryFlash }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const stepIdx = Math.floor(frame / STOP_MOTION_STEP);
  const progress = Math.min(1, frame / Math.max(1, durationInFrames));

  const dir = scene.sceneNumber % 2 === 0 ? 1 : -1;
  const scale =
    interpolate(progress, [0, 1], [1.03, 1.1]) +
    Math.sin(stepIdx * 0.28) * 0.004;
  const panX = interpolate(progress, [0, 1], [-18 * dir, 18 * dir]);
  const rot = Math.sin(stepIdx * 0.32) * 0.3;

  const enterFlash = withEntryFlash
    ? interpolate(frame, [0, 8], [0.7, 0], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.out(Easing.quad),
      })
    : 0;

  const sceneFilter =
    scene.vfxType === "toxic-cave"
      ? "brightness(0.84) contrast(1.12) hue-rotate(14deg) saturate(1.18)"
      : scene.vfxType === "gold-glints"
        ? "brightness(0.82) contrast(1.15) sepia(0.24) saturate(1.2)"
        : "contrast(1.04) saturate(1.05)";

  return (
    <AbsoluteFill className="overflow-hidden bg-[#060911]">
      <AnimatedImage
        src={staticFile(scene.gifFile)}
        loopBehavior="loop"
        fit="cover"
        style={{
          width: "100%",
          height: "100%",
          transform: `scale(${scale}) translateX(${panX}px) rotate(${rot}deg)`,
          filter: sceneFilter,
        }}
      />

      <LandscapeVfxOverlay
        vfxType={scene.vfxType}
        frame={frame}
        fps={fps}
        durationInFrames={durationInFrames}
      />

      {/* Widescreen Cinematic Vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(6,9,17,0.68) 0%, rgba(6,9,17,0.06) 26%, rgba(6,9,17,0.08) 68%, rgba(6,9,17,0.88) 100%)",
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
// 3. 16:9 ENLARGED POP-UP CLAY STICKERS (TOP-RIGHT SAFE ZONE)
// ============================================================================
const LandscapeClayStickers: React.FC<{ stickers: readonly ClaySticker[] }> = ({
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
        const wiggle = Math.sin(stepIdx * 0.65 + st.rotateDeg) * 1.8;

        return (
          <div
            key={st.id}
            style={{
              position: "absolute",
              right: 56,
              top: 72,
              opacity: popIn * popOut,
              scale: `${scale}`,
              rotate: `${st.rotateDeg + wiggle}deg`,
              maxWidth: "820px",
            }}
          >
            <div
              className="flex items-center gap-4 rounded-[30px] border-[6px] border-white px-7 py-4"
              style={{
                backgroundColor: st.bg,
                boxShadow:
                  "0 12px 0 rgba(10,14,23,0.48), 0 22px 46px rgba(0,0,0,0.72)",
              }}
            >
              <span className="shrink-0 text-[52px] leading-none">
                {st.emoji}
              </span>
              <div className="flex flex-col text-left">
                <span
                  className="font-mono text-[28px] leading-[1.12] font-black tracking-tight whitespace-nowrap uppercase"
                  style={{ color: st.textColor }}
                >
                  {st.title}
                </span>
                {st.subtitle ? (
                  <span
                    className="mt-1 font-mono text-[20px] leading-tight font-extrabold whitespace-nowrap opacity-95"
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
// 4. FULL 16:9 LANDSCAPE 8-SCENE WOLVERINE ARC 3 COMPOSITION
// ============================================================================
export const WolverineArc3LandscapeClay: React.FC = () => {
  const config = WOLVERINE_ARC3_CLAY;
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

  const WORDS_PER_PAGE = 4;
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
        name="Wolverine Arc 3 VO"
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
            <LandscapeGifScene
              scene={sc}
              durationInFrames={durF}
              withEntryFlash={idx > 0}
            />
          </Sequence>
        );
      })}

      {/* Top 8-Segment Widescreen Progress Bar */}
      <div className="pointer-events-none absolute inset-x-14 top-7 z-40 flex gap-2">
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
              className="h-2 flex-1 overflow-hidden rounded-full bg-white/25 backdrop-blur-sm"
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

      {/* Top-Right Enlarged Pop-Up Clay Stickers */}
      <LandscapeClayStickers stickers={config.stickers} />

      {/* Top-Left Compact Editorial Header Card */}
      <div
        className="pointer-events-none absolute top-[66px] left-14 z-20 max-w-[780px]"
        style={{
          translate: `0px ${interpolate(cardSpring, [0, 1], [-28, 0])}px`,
          opacity: interpolate(cardSpring, [0, 1], [0.4, 1]),
        }}
      >
        <div className="rounded-[26px] border-2 border-white/25 bg-[#0F172A]/82 px-7 py-4 shadow-[0_16px_40px_rgba(0,0,0,0.5)] backdrop-blur-md">
          <div className="mb-1.5 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span
                className="rounded-full px-4 py-1 font-mono text-base font-black tracking-wider text-[#0A0E17] uppercase"
                style={{ backgroundColor: activeScene.accentColor }}
              >
                {activeScene.headerBadge}
              </span>
              <span className="font-mono text-sm font-bold text-slate-300">
                {activeScene.headerSubLabel}
              </span>
            </div>

            <div className="flex h-6 items-end gap-1">
              {[0, 1, 2, 3, 4].map((bar) => (
                <div
                  key={bar}
                  style={{
                    width: 4,
                    height: isSpeaking
                      ? 6 + Math.abs(Math.sin(frame * 0.45 + bar * 1.3)) * 16
                      : 5,
                    borderRadius: 99,
                    backgroundColor: "#FFD700",
                    opacity: isSpeaking ? 0.95 : 0.35,
                  }}
                />
              ))}
            </div>
          </div>

          <h2 className="text-[32px] leading-[1.15] font-black tracking-tight text-white">
            {activeScene.headerTitle}
          </h2>
        </div>
      </div>

      {/* Bottom-Center Widescreen 4-Word Spring-Pop Subtitles */}
      <div className="pointer-events-none absolute inset-x-16 bottom-12 z-20 flex min-h-[110px] items-center justify-center text-center">
        <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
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
            const s = isActive ? interpolate(pop, [0, 1], [0.88, 1.13]) : 1;
            const y = isActive ? interpolate(pop, [0, 1], [8, -4]) : 0;

            return (
              <span
                key={`${config.id}-${globalIdx}-${word.text}`}
                className="inline-block text-[58px] leading-[1.12] font-black tracking-tight uppercase"
                style={{
                  color: isYellow ? "#FFD700" : "#FFFFFF",
                  scale: `${s}`,
                  translate: `0px ${y}px`,
                  WebkitTextStroke: "2.8px #0A0E17",
                  textShadow:
                    "0 5px 0 #0A0E17, 0 10px 24px rgba(0, 0, 0, 0.88)",
                }}
              >
                {word.text}
              </span>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};
