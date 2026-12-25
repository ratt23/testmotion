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

export type EduWordTiming = {
  readonly text: string;
  readonly startSec: number;
  readonly endSec: number;
  readonly isKeyword?: boolean;
};

export type EduTableRow = {
  readonly label: string;
  readonly value: string;
};

export type EduClaySegment = {
  readonly id: string;
  readonly badge: string;
  readonly headline: string;
  readonly subLabel?: string;
  readonly tableRows?: readonly EduTableRow[];
  readonly imageFile: string;
  readonly audioFile: string;
  readonly audioDurationSec: number;
  readonly durationInFrames: number;
  readonly words: readonly EduWordTiming[];
};

type EduClaySceneProps = {
  readonly segment: EduClaySegment;
  readonly customVisual?: React.ReactNode;
  readonly sourceLabel?: string;
};

// Stop-motion feel: 10fps stepped motion ("animated on threes" at 30fps)
const STOP_MOTION_STEP = 3;

export const EduClayScene: React.FC<EduClaySceneProps> = ({
  segment,
  customVisual,
  sourceLabel,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const stepIndex = Math.floor(frame / STOP_MOTION_STEP);
  const steppedFrame = stepIndex * STOP_MOTION_STEP;

  const entrance = spring({
    frame: steppedFrame,
    fps,
    config: {
      damping: 12,
      stiffness: 180,
    },
  });

  const exitOpacity = interpolate(
    steppedFrame,
    [segment.durationInFrames - 9, segment.durationInFrames],
    [1, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );

  // Subtle stop-motion zoom & micro-wobble on the 3D claymation scene
  const bgScale = interpolate(
    steppedFrame,
    [0, segment.durationInFrames],
    [1.02, 1.1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );
  const bgRotate = Math.sin(stepIndex * 1.1) * 0.45;
  const cardY = interpolate(entrance, [0, 1], [-48, 0]);
  const cardScale = interpolate(entrance, [0, 1], [0.92, 1]);

  // Hold last spoken word smoothly across breath pauses
  const currentSec = frame / fps;
  let activeWordIndex = 0;
  for (let i = 0; i < segment.words.length; i++) {
    if (currentSec >= segment.words[i].startSec) {
      activeWordIndex = i;
    } else {
      break;
    }
  }

  // 3 words per screen per claymation-edu-video-creator (2-4 words per screen)
  const WORDS_PER_PAGE = 3;
  const pageIndex = Math.floor(activeWordIndex / WORDS_PER_PAGE);
  const visibleWords = segment.words.slice(
    pageIndex * WORDS_PER_PAGE,
    pageIndex * WORDS_PER_PAGE + WORDS_PER_PAGE,
  );

  return (
    <AbsoluteFill
      className="bg-[#0A0E17]"
      style={{
        opacity: exitOpacity,
      }}
    >
      {/* Natural Indonesian VO via @remotion/media */}
      <Audio
        src={staticFile(segment.audioFile)}
        from={6}
        volume={1}
        name={`VO ${segment.badge}`}
      />

      {/* Full-bleed 9:16 3D Claymation Visual with 10fps Stop-Motion Feel */}
      <AbsoluteFill className="overflow-hidden">
        {customVisual ? (
          <div
            className="h-full w-full"
            style={{
              scale: `${bgScale}`,
              rotate: `${bgRotate}deg`,
            }}
          >
            {customVisual}
          </div>
        ) : (
          <Img
            src={staticFile(segment.imageFile)}
            className="h-full w-full object-cover"
            style={{
              scale: `${bgScale}`,
              rotate: `${bgRotate}deg`,
            }}
          />
        )}
        {/* Editorial vignette gradients for crisp readability */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(10,14,23,0.72) 0%, rgba(10,14,23,0.12) 34%, rgba(10,14,23,0.18) 62%, rgba(10,14,23,0.88) 100%)",
          }}
        />
      </AbsoluteFill>

      {/* Foreground Content Layer with Safe-Zone Padding */}
      <div className="relative flex h-full w-full flex-col justify-between px-12 pt-24 pb-[250px]">
        {/* TOP: Editorial On-Screen Callout / Legal Summary Card */}
        <div
          className="mx-auto w-full max-w-[940px]"
          style={{
            translate: `0px ${cardY}px`,
            scale: `${cardScale}`,
            opacity: interpolate(entrance, [0, 1], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          <div className="rounded-[36px] border-2 border-white/20 bg-[#0F172A]/82 px-8 py-7 shadow-[0_20px_50px_rgba(0,0,0,0.45)] backdrop-blur-md">
            <div className="mb-3 flex items-center gap-3">
              <span
                className="rounded-full px-5 py-1.5 font-mono text-xl font-black tracking-wider text-[#0A0E17] uppercase"
                style={{ backgroundColor: "#FFD700" }}
              >
                {segment.badge}
              </span>
              {segment.subLabel ? (
                <span className="font-mono text-lg font-semibold text-slate-300">
                  {segment.subLabel}
                </span>
              ) : null}
            </div>

            <h1 className="text-[46px] leading-[1.18] font-black tracking-tight text-white">
              {segment.headline}
            </h1>

            {/* Optional Structured Legal Summary Table (staggered spring pop-in) */}
            {segment.tableRows ? (
              <div className="mt-5 flex flex-col gap-3">
                {segment.tableRows.map((row, idx) => {
                  const rowSpring = spring({
                    frame: Math.max(0, steppedFrame - (9 + idx * 12)),
                    fps,
                    config: { damping: 12, stiffness: 180 },
                  });
                  const rowX = interpolate(rowSpring, [0, 1], [-30, 0]);
                  const rowOpacity = interpolate(rowSpring, [0, 1], [0, 1], {
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp",
                  });

                  return (
                    <div
                      key={row.label}
                      className="flex items-center gap-4 rounded-2xl border border-white/15 bg-white/10 px-5 py-3.5"
                      style={{
                        opacity: rowOpacity,
                        translate: `${rowX}px 0px`,
                      }}
                    >
                      <span
                        className="shrink-0 rounded-xl px-4 py-1.5 font-mono text-xl font-black text-[#0A0E17]"
                        style={{ backgroundColor: "#FFD700" }}
                      >
                        {row.label}
                      </span>
                      <span className="text-[28px] leading-snug font-bold text-white">
                        {row.value}
                      </span>
                    </div>
                  );
                })}
              </div>
            ) : null}
          </div>
          {sourceLabel ? (
            <div className="mt-3 flex justify-end">
              <span className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-[#0F172A]/80 px-5 py-1.5 font-mono text-lg font-bold tracking-wide text-slate-200 shadow-[0_8px_24px_rgba(0,0,0,0.45)] backdrop-blur-md">
                <span
                  className="h-2.5 w-2.5 rounded-full"
                  style={{ backgroundColor: "#FFD700" }}
                />
                {sourceLabel}
              </span>
            </div>
          ) : null}
        </div>

        {/* BOTTOM: Claypedia-Style Subtitles (White Bold + Black Outline + #FFD700 Yellow Highlight) */}
        <div className="mx-auto flex min-h-[190px] w-full max-w-[940px] items-center justify-center px-4 text-center">
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-3">
            {visibleWords.map((word, idx) => {
              const globalIdx = pageIndex * WORDS_PER_PAGE + idx;
              const isActive = globalIdx === activeWordIndex;
              const isYellow = isActive || word.isKeyword;

              return (
                <span
                  key={`${segment.id}-${globalIdx}-${word.text}`}
                  className="inline-block text-[68px] leading-[1.12] font-black tracking-tight uppercase"
                  style={{
                    color: isYellow ? "#FFD700" : "#FFFFFF",
                    scale: isActive ? "1.1" : "1",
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
