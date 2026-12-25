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
  EPL_DESEMBER_GABUNGAN,
  type EplGabunganConfig,
  type EplGabunganScene,
} from "./data/eplDesemberGabungan";

const STOP_MOTION_STEP = 2;

// ============================================================================
// 1. FOOTBALL CLAY INTRO BUMPER (75 frames / 2.5s)
// ============================================================================
const GabunganFootballBumper: React.FC<{ config: EplGabunganConfig }> = ({
  config,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const ballSpring = spring({
    frame,
    fps,
    config: { damping: 9, stiffness: 190 },
  });
  const ballScale = interpolate(ballSpring, [0, 1], [0.15, 1]);
  const ballRotate = interpolate(frame, [0, 65], [-220, 28], {
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  const titleSpring = spring({
    frame: Math.max(0, frame - 10),
    fps,
    config: { damping: 11, stiffness: 200 },
  });
  const titleY = interpolate(titleSpring, [0, 1], [80, 0]);

  const badgeSpring = spring({
    frame: Math.max(0, frame - 5),
    fps,
    config: { damping: 11, stiffness: 220 },
  });

  const ringScale = interpolate(frame, [6, 28], [0.4, 2.6], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const ringOpacity = interpolate(frame, [6, 28], [0.85, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const exitFlash = interpolate(
    frame,
    [config.bumperFrames - 10, config.bumperFrames],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  const beamL = -22 + Math.sin(frame * 0.14) * 8;
  const beamR = 22 - Math.sin(frame * 0.14) * 8;

  return (
    <AbsoluteFill
      className="overflow-hidden font-sans antialiased"
      style={{
        background:
          "radial-gradient(circle at 50% 35%, #1E293B 0%, #0F172A 55%, #060A14 100%)",
      }}
    >
      {/* Stadium Floodlight Beams */}
      <div
        style={{
          position: "absolute",
          top: -120,
          left: 30,
          width: 340,
          height: 1200,
          background:
            "linear-gradient(180deg, rgba(254,240,138,0.34) 0%, rgba(254,240,138,0) 100%)",
          transformOrigin: "top center",
          rotate: `${beamL}deg`,
          filter: "blur(20px)",
        }}
      />
      <div
        style={{
          position: "absolute",
          top: -120,
          right: 30,
          width: 340,
          height: 1200,
          background: `linear-gradient(180deg, ${config.accentColor}55 0%, rgba(0,0,0,0) 100%)`,
          transformOrigin: "top center",
          rotate: `${beamR}deg`,
          filter: "blur(20px)",
        }}
      />

      {/* Clay Turf Pitch Band at Bottom */}
      <div
        className="absolute inset-x-0 bottom-0 h-[360px]"
        style={{
          background:
            "linear-gradient(180deg, #16A34A 0%, #15803D 45%, #14532D 100%)",
          borderTop: "10px solid #F8FAFC",
          boxShadow: "inset 0 24px 40px rgba(0,0,0,0.35)",
        }}
      >
        <div
          className="mx-auto mt-10 h-44 w-44 rounded-full border-8 border-white/60"
          style={{ opacity: 0.7 }}
        />
      </div>

      {/* Center Bumper Composition */}
      <div className="relative flex h-full w-full flex-col items-center justify-center px-12 pb-28 text-center">
        <div
          className="pointer-events-none absolute h-72 w-72 rounded-full border-8"
          style={{
            borderColor: config.accentColor,
            scale: `${ringScale}`,
            opacity: ringOpacity,
          }}
        />

        <div
          className="mb-8 inline-flex items-center gap-3 rounded-full border-4 border-white px-8 py-3 shadow-[0_14px_32px_rgba(0,0,0,0.55)]"
          style={{
            backgroundColor: config.accentColor,
            scale: `${interpolate(badgeSpring, [0, 1], [0.4, 1])}`,
            opacity: badgeSpring,
          }}
        >
          <span className="font-mono text-2xl font-black tracking-widest text-white uppercase">
            ⚽ {config.bumperKicker}
          </span>
        </div>

        {/* 3D Clay Football SVG Emblem */}
        <div
          className="mb-10 flex h-56 w-56 items-center justify-center rounded-full border-8 border-white bg-[#F8FAFC] shadow-[0_24px_60px_rgba(0,0,0,0.65)]"
          style={{
            scale: `${ballScale}`,
            rotate: `${ballRotate}deg`,
          }}
        >
          <svg viewBox="0 0 200 200" className="h-48 w-48">
            <defs>
              <radialGradient id="clayBallGabungan" cx="35%" cy="30%" r="70%">
                <stop offset="0%" stopColor="#FFFFFF" />
                <stop offset="72%" stopColor="#E2E8F0" />
                <stop offset="100%" stopColor="#94A3B8" />
              </radialGradient>
            </defs>
            <circle
              cx="100"
              cy="100"
              r="92"
              fill="url(#clayBallGabungan)"
              stroke="#0F172A"
              strokeWidth="8"
            />
            <polygon points="100,58 134,82 121,122 79,122 66,82" fill="#0F172A" />
            <polygon points="100,10 124,24 114,44 86,44 76,24" fill="#0F172A" />
            <polygon points="178,76 160,96 144,76 154,50 174,56" fill="#0F172A" />
            <polygon points="22,76 40,96 56,76 46,50 26,56" fill="#0F172A" />
            <polygon points="148,162 126,154 134,132 162,136 168,154" fill="#0F172A" />
            <polygon points="52,162 74,154 66,132 38,136 32,154" fill="#0F172A" />
            <path
              d="M100,58 L100,44 M134,82 L144,76 M66,82 L56,76 M121,122 L134,132 M79,122 L66,132"
              stroke="#0F172A"
              strokeWidth="6"
            />
          </svg>
        </div>

        {/* Main Title Card */}
        <div
          className="w-full max-w-[920px] rounded-[40px] border-4 border-white bg-[#0F172A]/92 px-10 py-8 shadow-[0_24px_60px_rgba(0,0,0,0.65)]"
          style={{
            translate: `0px ${titleY}px`,
            opacity: titleSpring,
          }}
        >
          <h1
            className="text-[64px] leading-[1.08] font-black tracking-tight text-white uppercase"
            style={{ textShadow: "0 6px 0 #0A0E17" }}
          >
            {config.bumperTitle}
          </h1>
          <p
            className="mt-4 font-mono text-3xl font-black tracking-wide uppercase"
            style={{ color: "#FFD700" }}
          >
            {config.bumperSubtitle}
          </p>
        </div>
      </div>

      {/* Flash Transition Out into Scene 1 */}
      <AbsoluteFill
        className="pointer-events-none"
        style={{ backgroundColor: "#FFFBEB", opacity: exitFlash }}
      />
    </AbsoluteFill>
  );
};

// ============================================================================
// 2. ENLARGED TACTILE CLAY POP-UP STICKER LAYER (+25% LARGER)
// ============================================================================
const LargeClayStickerOverlay: React.FC<{
  stickers: readonly ClaySticker[];
}> = ({ stickers }) => {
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
        const scale = interpolate(popIn, [0, 1], [0.25, 1]) * (0.7 + 0.3 * popOut);
        const wiggle = Math.sin(stepIdx * 0.65 + st.rotateDeg) * 2.1;

        const posStyle: React.CSSProperties =
          st.position === "top-right"
            ? { position: "absolute", right: 44, top: 435 }
            : st.position === "left"
              ? { position: "absolute", left: 44, top: 555 }
              : st.position === "right"
                ? { position: "absolute", right: 44, top: 575 }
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
              maxWidth: "940px",
            }}
          >
            {/* Enlarged thick white clay-cutout sticker */}
            <div
              className="flex items-center gap-5 rounded-[36px] border-[7px] border-white px-8 py-5"
              style={{
                backgroundColor: st.bg,
                boxShadow:
                  "0 14px 0 rgba(10,14,23,0.48), 0 26px 52px rgba(0,0,0,0.72)",
              }}
            >
              <span className="shrink-0 text-[62px] leading-none">
                {st.emoji}
              </span>
              <div className="flex flex-col text-left">
                <span
                  className="font-mono text-[35px] leading-[1.12] font-black tracking-tight whitespace-nowrap uppercase"
                  style={{ color: st.textColor }}
                >
                  {st.title}
                </span>
                {st.subtitle ? (
                  <span
                    className="mt-1 font-mono text-[24px] leading-tight font-extrabold whitespace-nowrap opacity-95"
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
// 3. SINGLE SCENE BODY (LOOPING GIF + LARGE STICKERS + SYNCED SUBTITLES)
// ============================================================================
const GabunganSceneBody: React.FC<{
  scene: EplGabunganScene;
  sceneIndex: number;
  totalScenes: number;
  withEntryFlash?: boolean;
}> = ({ scene, sceneIndex, totalScenes, withEntryFlash = true }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const stepIdx = Math.floor(frame / STOP_MOTION_STEP);

  // Entry flash transition from bumper or previous scene
  const enterFlash = withEntryFlash
    ? interpolate(frame, [0, 10], [0.85, 0], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.out(Easing.quad),
      })
    : 0;

  // Subtle stop-motion zoom + sway on looping 3D clay GIF
  const bgScale =
    interpolate(frame, [0, scene.durationFrames], [1.02, 1.09], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }) +
    Math.sin(stepIdx * 0.25) * 0.006;
  const bgRotate = Math.sin(stepIdx * 0.35) * 0.35;

  const cardSpring = spring({
    frame: Math.max(0, frame - 3),
    fps,
    config: { damping: 12, stiffness: 200 },
  });

  const sceneProgressPct = interpolate(
    frame,
    [0, scene.durationFrames],
    [0, 100],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );

  // Active word tracking (word.startSec already includes +4/30s Audio offset)
  const currentSec = frame / fps;
  let activeWordIndex = 0;
  for (let i = 0; i < scene.words.length; i++) {
    if (currentSec >= scene.words[i].startSec) {
      activeWordIndex = i;
    } else {
      break;
    }
  }

  const WORDS_PER_PAGE = 3;
  const pageIndex = Math.floor(activeWordIndex / WORDS_PER_PAGE);
  const visibleWords = scene.words.slice(
    pageIndex * WORDS_PER_PAGE,
    pageIndex * WORDS_PER_PAGE + WORDS_PER_PAGE,
  );
  const isSpeaking =
    currentSec >= 0.13 && currentSec <= scene.audioDurationSec + 0.15;

  return (
    <AbsoluteFill className="bg-[#0A0E17] font-sans antialiased">
      {/* Synced Charon VO for this scene */}
      <Audio
        src={staticFile(scene.audioFile)}
        from={4}
        volume={1}
        name={`VO Scene ${scene.sceneNumber}`}
      />

      {/* Full-bleed Looping 9:16 Clay GIF */}
      <AbsoluteFill className="overflow-hidden">
        <AnimatedImage
          src={staticFile(scene.gifFile)}
          loopBehavior="loop"
          fit="cover"
          style={{
            width: "100%",
            height: "100%",
            scale: `${bgScale}`,
            rotate: `${bgRotate}deg`,
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(10,14,23,0.78) 0%, rgba(10,14,23,0.10) 30%, rgba(10,14,23,0.14) 64%, rgba(10,14,23,0.92) 100%)",
          }}
        />
      </AbsoluteFill>

      {/* Top 3-Segment Story Progress Bar */}
      <div className="pointer-events-none absolute inset-x-10 top-12 z-40 flex gap-3">
        {Array.from({ length: totalScenes }).map((_, idx) => {
          const fillPct =
            idx < sceneIndex ? 100 : idx === sceneIndex ? sceneProgressPct : 0;
          return (
            <div
              key={idx}
              className="h-2.5 flex-1 overflow-hidden rounded-full bg-white/25 backdrop-blur-sm"
            >
              <div
                className="h-full rounded-full"
                style={{
                  width: `${fillPct}%`,
                  background: `linear-gradient(90deg, ${scene.accentColor} 0%, #FFD700 100%)`,
                }}
              />
            </div>
          );
        })}
      </div>

      {/* Enlarged Pop-Up Clay Stickers Layer */}
      <LargeClayStickerOverlay stickers={scene.stickers} />

      {/* Foreground Editorial Header & Spring-Pop Subtitles */}
      <div className="relative z-20 flex h-full w-full flex-col justify-between px-12 pt-24 pb-[230px]">
        {/* TOP Compact Clay Editorial Card */}
        <div
          className="mx-auto w-full max-w-[940px]"
          style={{
            translate: `0px ${interpolate(cardSpring, [0, 1], [-44, 0])}px`,
            opacity: cardSpring,
          }}
        >
          <div className="rounded-[34px] border-2 border-white/25 bg-[#0F172A]/82 px-8 py-6 shadow-[0_18px_46px_rgba(0,0,0,0.5)] backdrop-blur-md">
            <div className="mb-2.5 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <span
                  className="rounded-full px-5 py-1.5 font-mono text-xl font-black tracking-wider text-[#0A0E17] uppercase"
                  style={{ backgroundColor: scene.accentColor }}
                >
                  {scene.headerBadge}
                </span>
                <span className="font-mono text-lg font-bold text-slate-300">
                  {scene.headerSubLabel}
                </span>
              </div>

              {/* Mini Voice Waveform */}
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

            <h2 className="text-[42px] leading-[1.16] font-black tracking-tight text-white">
              {scene.headerTitle}
            </h2>
          </div>
        </div>

        {/* BOTTOM Exact-Synced Spring-Pop Subtitles */}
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
                  key={`${scene.id}-${globalIdx}-${word.text}`}
                  className="inline-block text-[66px] leading-[1.12] font-black tracking-tight uppercase"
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

      {/* Smooth Flash Entry */}
      <AbsoluteFill
        className="pointer-events-none z-50"
        style={{ backgroundColor: "#FFFBEB", opacity: enterFlash }}
      />
    </AbsoluteFill>
  );
};

// ============================================================================
// 4. COMBINED 3-SCENE COMPOSITION (BUMPER -> SCENE 1 -> SCENE 2 -> SCENE 3)
// ============================================================================
export const FootballClayGabunganVideo: React.FC<{
  config: EplGabunganConfig;
}> = ({ config }) => {
  let offset = config.bumperFrames;

  return (
    <AbsoluteFill className="bg-[#0A0E17]">
      {config.bumperFrames > 0 ? (
        <Sequence
          durationInFrames={config.bumperFrames}
          name="Football Clay Intro Bumper"
        >
          <GabunganFootballBumper config={config} />
        </Sequence>
      ) : null}

      {config.scenes.map((scene, idx) => {
        const fromFrame = offset;
        offset += scene.durationFrames;
        return (
          <Sequence
            key={scene.id}
            from={fromFrame}
            durationInFrames={scene.durationFrames}
            name={`Scene ${scene.sceneNumber} - ${scene.headerTitle}`}
          >
            <GabunganSceneBody
              scene={scene}
              sceneIndex={idx}
              totalScenes={config.scenes.length}
              withEntryFlash={idx > 0 || config.bumperFrames > 0}
            />
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};

export const EplDesemberGabunganClay: React.FC = () => (
  <FootballClayGabunganVideo config={EPL_DESEMBER_GABUNGAN} />
);
