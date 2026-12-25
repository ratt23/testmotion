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
  INGG_EROPA_CLAY,
  type ContinuousClayConfig,
  type ContinuousGifScene,
} from "./data/inggrisEropaClay";

const STOP_MOTION_STEP = 2;

const GifSceneBackdrop: React.FC<{
  scene: ContinuousGifScene;
  durationInFrames: number;
  withEntryFlash: boolean;
}> = ({ scene, durationInFrames, withEntryFlash }) => {
  const frame = useCurrentFrame();
  const stepIdx = Math.floor(frame / STOP_MOTION_STEP);

  const bgScale =
    interpolate(frame, [0, Math.max(1, durationInFrames)], [1.02, 1.09], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }) +
    Math.sin(stepIdx * 0.25) * 0.006;
  const bgRotate = Math.sin(stepIdx * 0.35) * 0.35;

  const enterFlash = withEntryFlash
    ? interpolate(frame, [0, 8], [0.75, 0], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.out(Easing.quad),
      })
    : 0;

  return (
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
      {enterFlash > 0 ? (
        <AbsoluteFill
          className="pointer-events-none"
          style={{ backgroundColor: "#FFFBEB", opacity: enterFlash }}
        />
      ) : null}
    </AbsoluteFill>
  );
};

const EnlargedStickerLayer: React.FC<{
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
        const scale =
          interpolate(popIn, [0, 1], [0.25, 1]) * (0.7 + 0.3 * popOut);
        const wiggle = Math.sin(stepIdx * 0.65 + st.rotateDeg) * 2.1;

        const posStyle: React.CSSProperties =
          st.position === "top-right"
            ? { position: "absolute", right: 44, top: 435 }
            : st.position === "left"
              ? { position: "absolute", left: 44, top: 545 }
              : st.position === "right"
                ? { position: "absolute", right: 44, top: 565 }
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
              <span className="shrink-0 text-[60px] leading-none">
                {st.emoji}
              </span>
              <div className="flex flex-col text-left">
                <span
                  className="font-mono text-[33px] leading-[1.12] font-black tracking-tight whitespace-nowrap uppercase"
                  style={{ color: st.textColor }}
                >
                  {st.title}
                </span>
                {st.subtitle ? (
                  <span
                    className="mt-1 font-mono text-[23px] leading-tight font-extrabold whitespace-nowrap opacity-95"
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

export const ContinuousClayGifVideo: React.FC<{
  config: ContinuousClayConfig;
}> = ({ config }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const currentSec = frame / fps;

  // Determine active scene
  let activeSceneIdx = 0;
  for (let i = 0; i < config.scenes.length; i++) {
    if (currentSec >= config.scenes[i].startSec) {
      activeSceneIdx = i;
    } else {
      break;
    }
  }
  const activeScene = config.scenes[activeSceneIdx];
  const sceneStartFrame = Math.round(activeScene.startSec * fps);
  const sceneLocalFrame = Math.max(0, frame - sceneStartFrame);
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

  // Active word tracking
  let activeWordIndex = 0;
  for (let i = 0; i < config.words.length; i++) {
    if (currentSec >= config.words[i].startSec) {
      activeWordIndex = i;
    } else {
      break;
    }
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
    <AbsoluteFill className="bg-[#0A0E17] font-sans antialiased">
      {/* Continuous seamless VO */}
      <Audio
        src={staticFile(config.audioFile)}
        from={4}
        volume={1}
        name="VO Master"
      />

      {/* 7 Sequential Looping Clay GIF Backdrops */}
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
            name={`GIF ${idx + 1}: ${sc.headerTitle}`}
          >
            <GifSceneBackdrop
              scene={sc}
              durationInFrames={durF}
              withEntryFlash={idx > 0}
            />
          </Sequence>
        );
      })}

      {/* Top 7-Segment Story Progress Bar */}
      <div className="pointer-events-none absolute inset-x-10 top-12 z-40 flex gap-2">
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
      <EnlargedStickerLayer stickers={config.stickers} />

      {/* Foreground Editorial Header & Exact-Synced Spring-Pop Subtitles */}
      <div className="relative z-20 flex h-full w-full flex-col justify-between px-12 pt-24 pb-[230px]">
        {/* TOP Compact Clay Editorial Card */}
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

            <h2 className="text-[40px] leading-[1.16] font-black tracking-tight text-white">
              {activeScene.headerTitle}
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
                  key={`${config.id}-${globalIdx}-${word.text}`}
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
    </AbsoluteFill>
  );
};

export const InggrisEropa7SceneClay: React.FC = () => (
  <ContinuousClayGifVideo config={INGG_EROPA_CLAY} />
);
