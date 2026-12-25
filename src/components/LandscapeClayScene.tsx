import React from "react";
import { Audio } from "@remotion/media";
import {
  AbsoluteFill,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

export type LandscapeWordTiming = {
  readonly text: string;
  readonly startSec: number;
  readonly endSec: number;
  readonly isKeyword?: boolean;
};

export type LandscapeCardRow = {
  readonly label: string;
  readonly value: string;
};

export type LandscapeChapter = {
  readonly id: string;
  readonly chapterIndex: number;
  readonly totalChapters: number;
  readonly chapterLabel: string;
  readonly tag: string;
  readonly headline: string;
  readonly accentColor: string;
  readonly cards: readonly LandscapeCardRow[];
  readonly imageFile: string;
  readonly audioFile: string;
  readonly audioDurationSec: number;
  readonly durationInFrames: number;
  readonly words: readonly LandscapeWordTiming[];
};

type LandscapeClaySceneProps = {
  readonly chapter: LandscapeChapter;
};

// Stop-motion feel: 10fps stepped motion ("animated on threes" at 30fps)
const STOP_MOTION_STEP = 3;

export const LandscapeClayScene: React.FC<LandscapeClaySceneProps> = ({
  chapter,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const stepIndex = Math.floor(frame / STOP_MOTION_STEP);
  const steppedFrame = stepIndex * STOP_MOTION_STEP;

  // Smooth fade-in / fade-out between chapters
  const fadeInOpacity = interpolate(frame, [0, 12], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const fadeOutOpacity = interpolate(
    frame,
    [chapter.durationInFrames - 12, chapter.durationInFrames],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  const sceneOpacity = Math.min(fadeInOpacity, fadeOutOpacity);

  // Full-screen 16:9 claymation slow cinematic dolly-in + gentle alternating pan
  const panDir = chapter.chapterIndex % 2 === 1 ? 1 : -1;
  const bgScale = interpolate(
    steppedFrame,
    [0, chapter.durationInFrames],
    [1.02, 1.09],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  const bgTranslateX = interpolate(
    steppedFrame,
    [0, chapter.durationInFrames],
    [-12 * panDir, 12 * panDir],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  const bgRotate = Math.sin(stepIndex * 0.45) * 0.18;

  const progressPct = interpolate(
    frame,
    [0, chapter.durationInFrames],
    [0, 100],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  // Opening Chapter Headline Banner: visible during first 6.5s, then clears for full-screen visual
  const headlineEndFrame = Math.min(200, Math.floor(chapter.durationInFrames * 0.35));
  const headlineIn = spring({
    frame: steppedFrame,
    fps,
    config: { damping: 14, stiffness: 160 },
  });
  const headlineOut = interpolate(
    frame,
    [headlineEndFrame - 18, headlineEndFrame],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  const headlineOpacity =
    interpolate(headlineIn, [0, 1], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }) * headlineOut;
  const headlineX = interpolate(headlineIn, [0, 1], [-45, 0]);

  // After headline clears, cycle through compact editorial fact cards in upper-left safe zone
  const cardsStartFrame = headlineEndFrame + 6;
  const cardsWindow = Math.max(1, chapter.durationInFrames - cardsStartFrame - 24);
  const cardCount = Math.max(1, chapter.cards.length);
  const framesPerCard = Math.floor(cardsWindow / cardCount);
  const rawCardIdx = Math.floor((frame - cardsStartFrame) / Math.max(1, framesPerCard));
  const activeCardIdx = Math.min(Math.max(0, rawCardIdx), cardCount - 1);
  const activeCard = chapter.cards[activeCardIdx];
  const cardLocalFrame = frame - (cardsStartFrame + activeCardIdx * framesPerCard);

  const showCard = frame >= cardsStartFrame && frame < chapter.durationInFrames - 18;
  const cardSpring = spring({
    frame: Math.max(0, Math.floor(cardLocalFrame / STOP_MOTION_STEP) * STOP_MOTION_STEP),
    fps,
    config: { damping: 14, stiffness: 175 },
  });
  const cardFadeOut = interpolate(
    cardLocalFrame,
    [framesPerCard - 15, framesPerCard],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  const cardOpacity = showCard
    ? interpolate(cardSpring, [0, 1], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      }) * cardFadeOut
    : 0;
  const cardX = interpolate(cardSpring, [0, 1], [-36, 0]);

  // Flicker-free subtitle word sync across breath pauses
  const currentSec = frame / fps;
  let activeWordIndex = 0;
  for (let i = 0; i < chapter.words.length; i++) {
    if (currentSec >= chapter.words[i].startSec) {
      activeWordIndex = i;
    } else {
      break;
    }
  }

  // 8 words per line for crisp 16:9 YouTube readability
  const WORDS_PER_PAGE = 8;
  const pageIndex = Math.floor(activeWordIndex / WORDS_PER_PAGE);
  const visibleWords = chapter.words.slice(
    pageIndex * WORDS_PER_PAGE,
    pageIndex * WORDS_PER_PAGE + WORDS_PER_PAGE,
  );

  return (
    <AbsoluteFill
      className="bg-black font-sans text-white antialiased"
      style={{ opacity: sceneOpacity }}
    >
      {/* Natural Indonesian VO via @remotion/media */}
      <Audio
        src={staticFile(chapter.audioFile)}
        from={8}
        volume={1}
        name={`VO ${chapter.chapterLabel}`}
      />

      {/* FULL-SCREEN 16:9 3D CLAYMATION VISUAL */}
      <AbsoluteFill className="overflow-hidden">
        <Img
          src={staticFile(chapter.imageFile)}
          className="h-full w-full object-cover"
          style={{
            scale: `${bgScale}`,
            translate: `${bgTranslateX}px 0px`,
            rotate: `${bgRotate}deg`,
          }}
        />
        {/* Subtle top & bottom gradient scrims so text pops while center clay art stays 100% clear */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(7,10,18,0.62) 0%, rgba(7,10,18,0.06) 24%, rgba(7,10,18,0.0) 62%, rgba(7,10,18,0.82) 100%)",
          }}
        />
      </AbsoluteFill>

      {/* FLOATING TEXT OVERLAYS ON TOP OF FULL-SCREEN IMAGE */}
      <div className="relative flex h-full w-full flex-col justify-between px-12 pt-8 pb-9">
        {/* TOP ROW: Compact Chapter Badge + 6-Segment Progress Bar */}
        <div className="flex flex-col gap-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span
                className="rounded-full px-5 py-1.5 font-mono text-lg font-black tracking-wider text-white uppercase shadow-[0_6px_20px_rgba(0,0,0,0.45)]"
                style={{ backgroundColor: chapter.accentColor }}
              >
                {chapter.chapterLabel}
              </span>
              <span className="rounded-full border border-white/20 bg-[#0A0F1C]/72 px-5 py-1.5 font-mono text-base font-bold tracking-wider text-white uppercase backdrop-blur-md">
                {chapter.tag}
              </span>
            </div>

            <div className="flex items-center gap-2.5 rounded-full border border-white/15 bg-[#0A0F1C]/65 px-4 py-2 backdrop-blur-md">
              {Array.from({ length: chapter.totalChapters }).map((_, i) => {
                const isCurrent = i + 1 === chapter.chapterIndex;
                const isPast = i + 1 < chapter.chapterIndex;
                return (
                  <div
                    key={i}
                    className="h-2 overflow-hidden rounded-full bg-white/20"
                    style={{ width: isCurrent ? 84 : 28 }}
                  >
                    <div
                      className="h-full rounded-full"
                      style={{
                        width: isPast ? "100%" : isCurrent ? `${progressPct}%` : "0%",
                        backgroundColor: isCurrent ? "#FFD700" : chapter.accentColor,
                      }}
                    />
                  </div>
                );
              })}
            </div>
          </div>

          {/* UPPER-LEFT FLOATING CALLOUT AREA: Intro Headline first, then rotating compact fact card */}
          <div className="relative min-h-[120px]">
            {headlineOpacity > 0.01 && (
              <div
                className="absolute top-0 left-0 max-w-[760px] rounded-2xl border border-white/20 bg-[#0A0F1C]/76 px-7 py-5 shadow-[0_16px_40px_rgba(0,0,0,0.55)] backdrop-blur-md"
                style={{
                  opacity: headlineOpacity,
                  translate: `${headlineX}px 0px`,
                  borderLeftWidth: 8,
                  borderLeftColor: chapter.accentColor,
                }}
              >
                <h1 className="text-[36px] leading-[1.18] font-black tracking-tight text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)]">
                  {chapter.headline}
                </h1>
              </div>
            )}

            {activeCard && cardOpacity > 0.01 && (
              <div
                className="absolute top-0 left-0 max-w-[580px] rounded-2xl border border-white/20 bg-[#0A0F1C]/74 px-6 py-4 shadow-[0_14px_34px_rgba(0,0,0,0.5)] backdrop-blur-md"
                style={{
                  opacity: cardOpacity,
                  translate: `${cardX}px 0px`,
                  borderLeftWidth: 7,
                  borderLeftColor: "#FFD700",
                }}
              >
                <div className="font-mono text-sm font-black tracking-widest text-[#FFD700] uppercase">
                  {activeCard.label}
                </div>
                <div className="mt-1 text-[23px] leading-snug font-extrabold text-white">
                  {activeCard.value}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* BOTTOM: Crisp Full-Width Documentary Subtitle Overlay */}
        <div className="flex w-full justify-center">
          <div className="inline-flex max-w-[1620px] flex-wrap items-center justify-center gap-x-4 gap-y-1.5 rounded-2xl border border-white/15 bg-[#080C16]/76 px-9 py-4 text-center shadow-[0_14px_40px_rgba(0,0,0,0.65)] backdrop-blur-md">
            {visibleWords.map((word, idx) => {
              const globalIdx = pageIndex * WORDS_PER_PAGE + idx;
              const isActive = globalIdx === activeWordIndex;
              const isYellow = isActive || word.isKeyword;

              return (
                <span
                  key={`${chapter.id}-${globalIdx}-${word.text}`}
                  className="inline-block text-[42px] leading-tight font-black tracking-tight"
                  style={{
                    color: isYellow ? "#FFD700" : "#FFFFFF",
                    scale: isActive ? "1.07" : "1",
                    textShadow: "0 3px 14px rgba(0,0,0,0.95)",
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
