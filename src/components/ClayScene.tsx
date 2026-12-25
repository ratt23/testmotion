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
import type { ClaySceneData } from "../data/risolesScenes";

type ClaySceneProps = {
  readonly scene: ClaySceneData;
  readonly customVisual?: React.ReactNode;
};

// Stop-motion feel: quantize animation to 10fps ("animated on threes" at 30fps)
const STOP_MOTION_STEP = 3;

export const ClayScene: React.FC<ClaySceneProps> = ({ scene, customVisual }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const stepIndex = Math.floor(frame / STOP_MOTION_STEP);
  const steppedFrame = stepIndex * STOP_MOTION_STEP;

  // Clay pop-in entrance using stepped spring for authentic stop-motion bounce
  const entrance = spring({
    frame: steppedFrame,
    fps,
    config: {
      damping: 11,
      stiffness: 170,
    },
  });

  // Gentle exit pop-out on final 9 frames
  const exitProgress = interpolate(
    steppedFrame,
    [scene.durationInFrames - 9, scene.durationInFrames],
    [1, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );

  // Subtle deterministic stop-motion "boil / wobble" per stepped frame
  const wobbleRotate = Math.sin(stepIndex * 1.7) * 0.9;
  const wobbleY = Math.cos(stepIndex * 2.3) * 3.5;
  const stickerRotate = -4 + Math.sin(stepIndex * 1.4) * 3.5;

  // Stepped slow zoom-in on the claymation diorama
  const dioramaScale = interpolate(
    steppedFrame,
    [0, scene.durationInFrames],
    [1.03, 1.11],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );

  // Current time for caption sync (holds last spoken word cleanly across breath pauses)
  const currentSec = frame / fps;
  let activeWordIndex = 0;
  for (let i = 0; i < scene.words.length; i++) {
    if (currentSec >= scene.words[i].startSec) {
      activeWordIndex = i;
    } else {
      break;
    }
  }

  // Group words into 4-word pages so captions stay big, bouncy, and easy to read
  const WORDS_PER_PAGE = 4;
  const pageIndex = Math.floor(activeWordIndex / WORDS_PER_PAGE);
  const visibleWords = scene.words.slice(
    pageIndex * WORDS_PER_PAGE,
    pageIndex * WORDS_PER_PAGE + WORDS_PER_PAGE,
  );

  const cardScale = interpolate(entrance, [0, 1], [0.86, 1]);
  const headerY = interpolate(entrance, [0, 1], [-45, 0]);

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(180deg, ${scene.bgTop} 0%, ${scene.bgBottom} 100%)`,
        opacity: exitProgress,
      }}
    >
      {/* Voiceover audio starts cleanly 6 frames (0.2s) after scene pop-in */}
      <Audio
        src={staticFile(scene.audioFile)}
        from={6}
        volume={1}
        name={`VO ${scene.badge}`}
      />

      {/* Subtle pastel clay polka-dot texture */}
      <div
        className="absolute inset-0 opacity-45"
        style={{
          backgroundImage:
            "radial-gradient(rgba(74, 52, 40, 0.1) 2px, transparent 2px)",
          backgroundSize: "38px 38px",
        }}
      />

      {/* Soft decorative clay blobs in corners */}
      <div
        className="absolute -top-24 -right-24 h-72 w-72 rounded-full opacity-55"
        style={{
          backgroundColor: scene.pillBg,
          boxShadow: "inset -14px -14px 28px rgba(0,0,0,0.08)",
        }}
      />
      <div
        className="absolute bottom-36 -left-24 h-64 w-64 rounded-full opacity-50"
        style={{
          backgroundColor: scene.accentBg,
          boxShadow: "inset -14px -14px 28px rgba(0,0,0,0.08)",
        }}
      />

      {/* Main Vertical Content Stack */}
      <div className="relative flex h-full w-full flex-col items-center justify-between px-12 pt-16 pb-[210px]">
        {/* TOP: Claymorphic Badge & Bubbly Title */}
        <div
          className="flex w-full flex-col items-center gap-4 text-center"
          style={{
            translate: `0px ${headerY}px`,
            opacity: interpolate(entrance, [0, 1], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          <div
            className="rounded-full border-4 border-[#FFFDF8] px-7 py-2.5 text-2xl font-black tracking-wider text-[#4A3428]"
            style={{
              backgroundColor: scene.pillBg,
              boxShadow:
                "0 8px 0 rgba(74, 52, 40, 0.14), inset 0 -4px 8px rgba(0,0,0,0.08), inset 0 4px 8px rgba(255,255,255,0.5)",
            }}
          >
            {scene.badge}
          </div>

          <h1 className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-[64px] leading-[1.1] font-black tracking-tight text-[#4A3428]">
            <span>{scene.title}</span>
            <span
              className="inline-block rounded-3xl border-4 border-[#FFFDF8] px-6 py-1.5 text-white"
              style={{
                backgroundColor: scene.accentBg,
                boxShadow: `0 10px 0 ${scene.accentShadow}, inset 0 5px 10px rgba(255,255,255,0.35)`,
                rotate: `${wobbleRotate * 0.8}deg`,
              }}
            >
              {scene.highlight}
            </span>
          </h1>
        </div>

        {/* CENTER: Stop-Motion Claymation Diorama Window */}
        <div
          className="relative my-4 flex w-full max-w-[920px] flex-1 items-center justify-center"
          style={{
            scale: `${cardScale}`,
            translate: `0px ${wobbleY}px`,
            rotate: `${wobbleRotate}deg`,
          }}
        >
          <div
            className="relative h-[940px] w-full overflow-hidden rounded-[52px] border-[14px] border-[#FFFDF8] bg-[#FFF8EE]"
            style={{
              boxShadow:
                "0 24px 0 rgba(74, 52, 40, 0.12), 0 36px 65px rgba(74, 52, 40, 0.18)",
            }}
          >
            {customVisual ? (
              <div
                className="h-full w-full"
                style={{
                  scale: `${dioramaScale}`,
                }}
              >
                {customVisual}
              </div>
            ) : (
              <Img
                src={staticFile(scene.imageFile)}
                className="h-full w-full object-cover"
                style={{
                  scale: `${dioramaScale}`,
                }}
              />
            )}

            {/* Subtle warm film/clay vignette */}
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                boxShadow: "inset 0 0 50px rgba(74, 52, 40, 0.16)",
              }}
            />
          </div>

          {/* Floating Pastel Clay Sticker */}
          <div
            className="absolute -right-2 -bottom-5 rounded-3xl border-4 border-[#FFFDF8] px-6 py-3 text-2xl font-black text-[#4A3428]"
            style={{
              backgroundColor: "#FFE066",
              boxShadow:
                "0 10px 0 #E0B830, inset 0 4px 8px rgba(255,255,255,0.6)",
              rotate: `${stickerRotate}deg`,
            }}
          >
            {scene.stickerText}
          </div>
        </div>

        {/* BOTTOM: Dynamic Claymorphic Word-by-Word Captions */}
        <div
          className="mt-6 flex min-h-[190px] w-full items-center justify-center rounded-[40px] border-[6px] border-[#FFFDF8] bg-[#FFFDF8]/90 px-8 py-6"
          style={{
            boxShadow:
              "0 14px 0 rgba(74, 52, 40, 0.1), inset 0 -6px 12px rgba(74, 52, 40, 0.05)",
          }}
        >
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-3">
            {visibleWords.map((word, idx) => {
              const globalIdx = pageIndex * WORDS_PER_PAGE + idx;
              const isActive = globalIdx === activeWordIndex;

              return (
                <span
                  key={`${scene.id}-${globalIdx}-${word.text}`}
                  className="inline-block rounded-2xl px-4 py-2 text-[50px] leading-none font-black tracking-tight"
                  style={{
                    backgroundColor: isActive ? scene.accentBg : "transparent",
                    color: isActive ? "#FFFFFF" : "#4A3428",
                    scale: isActive ? "1.08" : "1",
                    boxShadow: isActive
                      ? `0 7px 0 ${scene.accentShadow}, inset 0 4px 8px rgba(255,255,255,0.3)`
                      : "none",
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
