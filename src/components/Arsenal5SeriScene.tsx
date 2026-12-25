import React from "react";
import { Audio } from "@remotion/media";
import {
  AbsoluteFill,
  Easing,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import type { EduClaySegment } from "./EduClayScene";

export type ArsenalSceneIndex = 0 | 1 | 2 | 3 | 4;

type Arsenal5SeriSceneProps = {
  readonly segment: EduClaySegment;
  readonly sceneIndex: ArsenalSceneIndex;
};

const STOP_MOTION_STEP = 2; // Crisp 15fps tactile stop-motion feel for claymation

// Deterministic pseudo-random helper for particles/confetti
const seeded = (n: number) => {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453123;
  return x - Math.floor(x);
};

// Reusable ambient floating stadium dust / bokeh particles
const AmbientParticles: React.FC<{ color: string; count?: number }> = ({
  color,
  count = 16,
}) => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill className="pointer-events-none overflow-hidden">
      {Array.from({ length: count }).map((_, i) => {
        const baseX = seeded(i + 1) * 1080;
        const baseY = seeded(i + 101) * 1920;
        const speedY = 0.6 + seeded(i + 201) * 1.4;
        const driftX = Math.sin(frame * 0.04 + i * 1.7) * (18 + seeded(i + 301) * 24);
        const size = 6 + seeded(i + 401) * 12;
        const y = ((baseY - frame * speedY) % 1920 + 1920) % 1920;
        const opacity = 0.16 + Math.sin(frame * 0.08 + i) * 0.12;

        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: baseX + driftX,
              top: y,
              width: size,
              height: size,
              borderRadius: "9999px",
              backgroundColor: color,
              opacity,
              filter: "blur(2px)",
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
};

// Scene 1: 5x SERI Form Strip ("D D D D D") + Shockwave Stamp
const Scene1Effects: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Stamp slams right when "lima kali seri berturut-turut!" hits (~6.6s = frame 198)
  const stampStart = Math.round(6.3 * fps);
  const stampSpring = spring({
    frame: Math.max(0, frame - stampStart),
    fps,
    config: { damping: 10, stiffness: 220 },
  });
  const stampScale = interpolate(stampSpring, [0, 1], [2.4, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const stampOpacity = interpolate(frame, [stampStart, stampStart + 4], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const ringScale = interpolate(frame, [stampStart, stampStart + 18], [0.5, 2.2], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const ringOpacity = interpolate(frame, [stampStart, stampStart + 18], [0.85, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill className="pointer-events-none">
      {/* 5-Match Draw Form Strip */}
      <div
        className="absolute inset-x-0 flex flex-col items-center gap-3"
        style={{ bottom: 455 }}
      >
        <div className="flex items-center gap-3 rounded-full border-2 border-[#FFD700]/60 bg-[#0A0E17]/82 px-6 py-3 shadow-[0_14px_40px_rgba(0,0,0,0.65)] backdrop-blur-md">
          <span className="mr-1 font-mono text-xl font-black tracking-wider text-slate-300">
            FORM:
          </span>
          {[0, 1, 2, 3, 4].map((idx) => {
            const pillSpring = spring({
              frame: Math.max(0, frame - (18 + idx * 7)),
              fps,
              config: { damping: 11, stiffness: 210 },
            });
            const s = interpolate(pillSpring, [0, 1], [0.2, 1]);
            const pulse =
              frame > stampStart
                ? 1 + Math.sin((frame - stampStart) * 0.35 + idx) * 0.08
                : 1;
            return (
              <div
                key={idx}
                className="flex h-12 w-12 items-center justify-center rounded-xl border-2 border-amber-200 font-mono text-2xl font-black text-[#0A0E17] shadow-[0_0_20px_rgba(255,215,0,0.45)]"
                style={{
                  backgroundColor: "#FFD700",
                  scale: `${s * pulse}`,
                  opacity: pillSpring,
                }}
              >
                D
              </div>
            );
          })}
        </div>
      </div>

      {/* Shockwave Stamp "5x SERI!" */}
      {frame >= stampStart ? (
        <div
          className="absolute flex items-center justify-center"
          style={{ right: 72, top: 530 }}
        >
          <div
            className="absolute h-44 w-44 rounded-full border-4 border-[#EF4444]"
            style={{ scale: `${ringScale}`, opacity: ringOpacity }}
          />
          <div
            className="rounded-2xl border-4 border-[#FFD700] bg-[#DC2626]/95 px-6 py-3 shadow-[0_18px_45px_rgba(220,38,38,0.65)]"
            style={{
              scale: `${stampScale}`,
              rotate: "-8deg",
              opacity: stampOpacity,
            }}
          >
            <div className="font-mono text-4xl font-black tracking-tight text-white">
              5x SERI!
            </div>
          </div>
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

// Scene 2: Live Scoreboard Ticker (TOT 1 - 1 ARS) synced to Kudus (7') & Gabriel (74')
const Scene2Effects: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const kudusFrame = Math.round(5.0 * fps);
  const gabrielFrame = Math.round(10.0 * fps);

  const boardSpring = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: { damping: 14, stiffness: 170 },
  });
  const kudusSpring = spring({
    frame: Math.max(0, frame - kudusFrame),
    fps,
    config: { damping: 12, stiffness: 200 },
  });
  const gabrielSpring = spring({
    frame: Math.max(0, frame - gabrielFrame),
    fps,
    config: { damping: 12, stiffness: 200 },
  });

  // Impact flash on Kudus bicycle kick & Gabriel equalizer
  const flashKudus = interpolate(frame, [kudusFrame, kudusFrame + 10], [0.45, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const flashGabriel = interpolate(frame, [gabrielFrame, gabrielFrame + 12], [0.55, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const arsScore = frame >= gabrielFrame ? 1 : 0;
  const totScore = frame >= kudusFrame ? 1 : 0;

  return (
    <AbsoluteFill className="pointer-events-none">
      {/* Subtle goal flashes */}
      <AbsoluteFill
        style={{
          backgroundColor: "#FFFFFF",
          opacity: Math.max(flashKudus, flashGabriel),
        }}
      />

      {/* Live Match Ticker */}
      <div
        className="absolute inset-x-0 flex flex-col items-center gap-3"
        style={{
          bottom: 455,
          opacity: boardSpring,
          translate: `0px ${interpolate(boardSpring, [0, 1], [36, 0])}px`,
        }}
      >
        <div className="flex items-center gap-5 rounded-2xl border-2 border-white/25 bg-[#0F172A]/88 px-7 py-3.5 shadow-[0_16px_42px_rgba(0,0,0,0.65)] backdrop-blur-md">
          <div className="flex items-center gap-2.5">
            <span className="h-4 w-4 rounded-full bg-white shadow-[0_0_10px_#fff]" />
            <span className="font-mono text-2xl font-black text-white">TOT</span>
          </div>
          <div className="rounded-xl bg-[#FFD700] px-5 py-1 font-mono text-3xl font-black text-[#0A0E17]">
            {totScore} - {arsScore}
          </div>
          <div className="flex items-center gap-2.5">
            <span className="font-mono text-2xl font-black text-white">ARS</span>
            <span className="h-4 w-4 rounded-full bg-[#EF4444] shadow-[0_0_10px_#EF4444]" />
          </div>
        </div>

        <div className="flex items-center gap-3">
          {frame >= kudusFrame ? (
            <div
              className="rounded-full border border-white/30 bg-[#1E293B]/90 px-4 py-1.5 font-mono text-lg font-bold text-slate-100 shadow-lg"
              style={{
                scale: `${interpolate(kudusSpring, [0, 1], [0.6, 1])}`,
                opacity: kudusSpring,
              }}
            >
              ⚽ 7&apos; Kudus (Salto)
            </div>
          ) : null}
          {frame >= gabrielFrame ? (
            <div
              className="rounded-full border border-[#EF4444]/60 bg-[#991B1B]/90 px-4 py-1.5 font-mono text-lg font-bold text-white shadow-lg"
              style={{
                scale: `${interpolate(gabrielSpring, [0, 1], [0.6, 1])}`,
                opacity: gabrielSpring,
              }}
            >
              ⚽ 74&apos; Gabriel (Sundulan)
            </div>
          ) : null}
        </div>
      </div>
    </AbsoluteFill>
  );
};

// Scene 3: Warning Red Vignette + Points Dropped Callouts
const Scene3Effects: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const pulse = 0.14 + Math.sin(frame * 0.2) * 0.08;
  const pill1 = spring({
    frame: Math.max(0, frame - 24),
    fps,
    config: { damping: 12, stiffness: 190 },
  });
  const pill2 = spring({
    frame: Math.max(0, frame - Math.round(5.2 * fps)),
    fps,
    config: { damping: 12, stiffness: 190 },
  });

  return (
    <AbsoluteFill className="pointer-events-none">
      {/* Pulsing Crimson Alert Edge */}
      <AbsoluteFill
        style={{
          boxShadow: "inset 0 0 140px rgba(239, 68, 68, 0.85)",
          opacity: pulse,
        }}
      />

      <div
        className="absolute inset-x-0 flex items-center justify-center gap-4"
        style={{ bottom: 460 }}
      >
        <div
          className="flex items-center gap-2.5 rounded-2xl border-2 border-sky-400/60 bg-[#0F172A]/88 px-5 py-3 shadow-xl backdrop-blur-md"
          style={{
            opacity: pill1,
            translate: `${interpolate(pill1, [0, 1], [-40, 0])}px 0px`,
          }}
        >
          <span className="font-mono text-xl font-black text-sky-300">MCI</span>
          <span className="rounded-lg bg-red-600 px-2.5 py-0.5 font-mono text-lg font-black text-white">
            KEPELESET ↓
          </span>
        </div>

        <div
          className="flex items-center gap-2.5 rounded-2xl border-2 border-red-400/70 bg-[#0F172A]/88 px-5 py-3 shadow-xl backdrop-blur-md"
          style={{
            opacity: pill2,
            translate: `${interpolate(pill2, [0, 1], [40, 0])}px 0px`,
          }}
        >
          <span className="font-mono text-xl font-black text-red-400">ARS</span>
          <span className="rounded-lg bg-amber-400 px-2.5 py-0.5 font-mono text-lg font-black text-[#0A0E17]">
            -2 POIN ✖
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// Scene 4: Warm Spotlight Sweep + "1x KALAH" Stat Pill synced to VO
const Scene4Effects: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const sweepX = interpolate(frame, [0, 560], [-300, 1380], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const statStart = Math.round(11.0 * fps);
  const statSpring = spring({
    frame: Math.max(0, frame - statStart),
    fps,
    config: { damping: 11, stiffness: 200 },
  });

  return (
    <AbsoluteFill className="pointer-events-none overflow-hidden">
      {/* Subtle diagonal warm light sweep */}
      <div
        style={{
          position: "absolute",
          top: -200,
          left: sweepX,
          width: 260,
          height: 2400,
          background:
            "linear-gradient(90deg, rgba(255,215,0,0) 0%, rgba(255,215,0,0.12) 50%, rgba(255,215,0,0) 100%)",
          rotate: "14deg",
        }}
      />

      {/* Stat Badge popping in when Arteta mentions "baru kalah satu kali doang!" */}
      {frame >= statStart ? (
        <div
          className="absolute inset-x-0 flex justify-center"
          style={{ bottom: 458 }}
        >
          <div
            className="flex items-center gap-4 rounded-2xl border-2 border-[#FFD700] bg-[#0F172A]/90 px-7 py-3.5 shadow-[0_14px_45px_rgba(255,215,0,0.35)] backdrop-blur-md"
            style={{
              scale: `${interpolate(statSpring, [0, 1], [0.5, 1])}`,
              opacity: statSpring,
            }}
          >
            <span className="rounded-xl bg-emerald-400 px-4 py-1 font-mono text-3xl font-black text-[#0A0E17]">
              1x KALAH
            </span>
            <div className="flex flex-col">
              <span className="font-mono text-lg font-black tracking-wide text-[#FFD700]">
                SEJAK AGUSTUS
              </span>
              <span className="font-mono text-base font-semibold text-slate-200">
                ARTETA: STAY CALM &amp; POSITIVE
              </span>
            </div>
          </div>
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

// Scene 5: UCL Floodlights, Falling Confetti & Bouncing CTA Pill
const Scene5Effects: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const ctaStart = Math.round(7.8 * fps);
  const ctaSpring = spring({
    frame: Math.max(0, frame - ctaStart),
    fps,
    config: { damping: 10, stiffness: 210 },
  });
  const ctaBounce =
    frame > ctaStart ? 1 + Math.sin((frame - ctaStart) * 0.25) * 0.05 : 1;

  const beamAngleL = -18 + Math.sin(frame * 0.04) * 6;
  const beamAngleR = 18 - Math.sin(frame * 0.04) * 6;
  const confettiColors = ["#FFD700", "#EF4444", "#38BDF8", "#FFFFFF", "#F59E0B"];

  return (
    <AbsoluteFill className="pointer-events-none overflow-hidden">
      {/* UCL Animated Stadium Floodlight Beams */}
      <div
        style={{
          position: "absolute",
          top: -120,
          left: 40,
          width: 320,
          height: 1100,
          background:
            "linear-gradient(180deg, rgba(147,197,253,0.28) 0%, rgba(147,197,253,0) 100%)",
          transformOrigin: "top center",
          rotate: `${beamAngleL}deg`,
          filter: "blur(18px)",
        }}
      />
      <div
        style={{
          position: "absolute",
          top: -120,
          right: 40,
          width: 320,
          height: 1100,
          background:
            "linear-gradient(180deg, rgba(254,240,138,0.26) 0%, rgba(254,240,138,0) 100%)",
          transformOrigin: "top center",
          rotate: `${beamAngleR}deg`,
          filter: "blur(18px)",
        }}
      />

      {/* Deterministic Falling Confetti */}
      {Array.from({ length: 22 }).map((_, i) => {
        const x = seeded(i + 50) * 1080 + Math.sin(frame * 0.07 + i) * 28;
        const speed = 3.2 + seeded(i + 150) * 3.5;
        const y = ((seeded(i + 250) * 1920 + frame * speed) % 2100) - 100;
        const rot = frame * (3 + seeded(i + 350) * 5);
        const w = 10 + seeded(i + 450) * 10;
        const h = w * 0.55;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: x,
              top: y,
              width: w,
              height: h,
              borderRadius: 3,
              backgroundColor: confettiColors[i % confettiColors.length],
              rotate: `${rot}deg`,
              opacity: 0.78,
            }}
          />
        );
      })}

      {/* Bouncing Comment CTA Pill */}
      {frame >= ctaStart ? (
        <div
          className="absolute inset-x-0 flex justify-center"
          style={{ bottom: 455 }}
        >
          <div
            className="rounded-full border-2 border-white bg-gradient-to-r from-[#DC2626] via-[#EF4444] to-[#F59E0B] px-8 py-3.5 shadow-[0_14px_40px_rgba(239,68,68,0.6)]"
            style={{
              scale: `${interpolate(ctaSpring, [0, 1], [0.4, 1]) * ctaBounce}`,
              opacity: ctaSpring,
            }}
          >
            <span className="font-mono text-2xl font-black tracking-wide text-white drop-shadow">
              👇 TULIS PREDIKSIMU DI KOMENTAR!
            </span>
          </div>
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

export const Arsenal5SeriScene: React.FC<Arsenal5SeriSceneProps> = ({
  segment,
  sceneIndex,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const stepIndex = Math.floor(frame / STOP_MOTION_STEP);
  const steppedFrame = stepIndex * STOP_MOTION_STEP;

  // Punchy whip-in transition at start of scene (0..10 frames)
  const enterFlash = interpolate(frame, [0, 10], [0.55, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.quad),
  });
  const enterZoom = interpolate(frame, [0, 12], [1.14, 1.0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  // Smooth exit fade + subtle zoom-out punch on last 10 frames
  const exitOpacity = interpolate(
    frame,
    [segment.durationInFrames - 8, segment.durationInFrames],
    [1, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );
  const exitZoom = interpolate(
    frame,
    [segment.durationInFrames - 10, segment.durationInFrames],
    [1, 1.07],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.in(Easing.quad),
    },
  );

  // Per-scene camera motion (Ken Burns + directional pan + impact shake)
  let baseScale = interpolate(
    steppedFrame,
    [0, segment.durationInFrames],
    [1.03, 1.11],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  let panX = 0;
  let panY = 0;

  if (sceneIndex === 0) {
    // Hook impact shake on start (0..14) and on "lima kali seri!" (~frame 198..212)
    const shake1 =
      frame < 14
        ? Math.sin(frame * 2.4) * interpolate(frame, [0, 14], [14, 0])
        : 0;
    const stampF = frame - Math.round(6.3 * fps);
    const shake2 =
      stampF >= 0 && stampF < 14
        ? Math.sin(stampF * 2.6) * interpolate(stampF, [0, 14], [16, 0])
        : 0;
    panX = shake1 + shake2;
    panY = (shake1 + shake2) * 0.45;
  } else if (sceneIndex === 1) {
    // Pan from right (Kudus 7') to left (Gabriel 74') synced to narration
    baseScale = 1.12;
    panX = interpolate(
      frame,
      [0, Math.round(8.5 * fps), Math.round(11.5 * fps), segment.durationInFrames],
      [-36, -42, 42, 24],
      {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.inOut(Easing.cubic),
      },
    );
  } else if (sceneIndex === 2) {
    // Dramatic slow zoom-in on League Table
    baseScale = interpolate(frame, [0, segment.durationInFrames], [1.02, 1.13], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
  } else if (sceneIndex === 3) {
    // Calm slight upward drift on Arteta press conference
    panY = interpolate(frame, [0, segment.durationInFrames], [14, -18], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
  } else if (sceneIndex === 4) {
    // Heroic zoom-out reveal on UCL Arteta
    baseScale = interpolate(frame, [0, segment.durationInFrames], [1.13, 1.03], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
  }

  const bgRotate = Math.sin(stepIndex * 0.9) * 0.4;
  const totalScale = baseScale * enterZoom * exitZoom;

  const entrance = spring({
    frame: steppedFrame,
    fps,
    config: { damping: 12, stiffness: 185 },
  });
  const cardY = interpolate(entrance, [0, 1], [-54, 0]);
  const cardScale = interpolate(entrance, [0, 1], [0.9, 1]);

  // Active word tracking
  const currentSec = frame / fps;
  let activeWordIndex = 0;
  for (let i = 0; i < segment.words.length; i++) {
    if (currentSec >= segment.words[i].startSec) {
      activeWordIndex = i;
    } else {
      break;
    }
  }

  const WORDS_PER_PAGE = 3;
  const pageIndex = Math.floor(activeWordIndex / WORDS_PER_PAGE);
  const visibleWords = segment.words.slice(
    pageIndex * WORDS_PER_PAGE,
    pageIndex * WORDS_PER_PAGE + WORDS_PER_PAGE,
  );

  // Audio visualizer bars (5 tiny bars pulsing while speech is active)
  const isSpeaking = currentSec >= 0.2 && currentSec <= segment.audioDurationSec + 0.15;

  return (
    <AbsoluteFill className="bg-[#0A0E17]" style={{ opacity: exitOpacity }}>
      {/* Synced Voiceover */}
      <Audio
        src={staticFile(segment.audioFile)}
        from={6}
        volume={1}
        name={`VO ${segment.badge}`}
      />

      {/* Full-bleed 9:16 3D Claymation Visual with Remotion Camera Motion */}
      <AbsoluteFill className="overflow-hidden">
        <Img
          src={staticFile(segment.imageFile)}
          className="h-full w-full object-cover"
          style={{
            scale: `${totalScale}`,
            translate: `${panX}px ${panY}px`,
            rotate: `${bgRotate}deg`,
          }}
        />
        {/* Editorial vignette gradient */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(10,14,23,0.74) 0%, rgba(10,14,23,0.10) 32%, rgba(10,14,23,0.16) 62%, rgba(10,14,23,0.90) 100%)",
          }}
        />
      </AbsoluteFill>

      {/* Ambient Floating Stadium Particles */}
      <AmbientParticles
        color={sceneIndex === 2 ? "#FCA5A5" : "#FEF08A"}
        count={14}
      />

      {/* Scene-Specific Motion Graphics Effects */}
      {sceneIndex === 0 ? <Scene1Effects /> : null}
      {sceneIndex === 1 ? <Scene2Effects /> : null}
      {sceneIndex === 2 ? <Scene3Effects /> : null}
      {sceneIndex === 3 ? <Scene4Effects /> : null}
      {sceneIndex === 4 ? <Scene5Effects /> : null}

      {/* Foreground Content Layer with Safe-Zone Padding */}
      <div className="relative flex h-full w-full flex-col justify-between px-12 pt-28 pb-[240px]">
        {/* TOP: Editorial Callout Card */}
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
          <div className="rounded-[36px] border-2 border-white/20 bg-[#0F172A]/82 px-8 py-7 shadow-[0_20px_50px_rgba(0,0,0,0.48)] backdrop-blur-md">
            <div className="mb-3 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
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

              {/* Animated Mini Voice Waveform */}
              <div className="flex h-7 items-end gap-1">
                {[0, 1, 2, 3, 4].map((bar) => {
                  const h = isSpeaking
                    ? 8 + Math.abs(Math.sin(frame * 0.45 + bar * 1.3)) * 20
                    : 6;
                  return (
                    <div
                      key={bar}
                      style={{
                        width: 5,
                        height: h,
                        borderRadius: 99,
                        backgroundColor: "#FFD700",
                        opacity: isSpeaking ? 0.95 : 0.35,
                      }}
                    />
                  );
                })}
              </div>
            </div>

            <h1 className="text-[46px] leading-[1.18] font-black tracking-tight text-white">
              {segment.headline}
            </h1>

            {segment.tableRows ? (
              <div className="mt-5 flex flex-col gap-3">
                {segment.tableRows.map((row, idx) => {
                  const rowSpring = spring({
                    frame: Math.max(0, steppedFrame - (8 + idx * 10)),
                    fps,
                    config: { damping: 12, stiffness: 185 },
                  });
                  const rowX = interpolate(rowSpring, [0, 1], [-34, 0]);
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
        </div>

        {/* BOTTOM: Spring-Pop Claypedia Subtitles */}
        <div className="mx-auto flex min-h-[190px] w-full max-w-[940px] items-center justify-center px-4 text-center">
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-3">
            {visibleWords.map((word, idx) => {
              const globalIdx = pageIndex * WORDS_PER_PAGE + idx;
              const isActive = globalIdx === activeWordIndex;
              const isYellow = isActive || word.isKeyword;

              const wordStartFrame = Math.round(word.startSec * fps);
              const popSpring = spring({
                frame: Math.max(0, frame - wordStartFrame),
                fps,
                config: { damping: 10, stiffness: 260 },
              });
              const wordScale = isActive
                ? interpolate(popSpring, [0, 1], [0.88, 1.14])
                : 1;
              const wordY = isActive
                ? interpolate(popSpring, [0, 1], [10, -4])
                : 0;

              return (
                <span
                  key={`${segment.id}-${globalIdx}-${word.text}`}
                  className="inline-block text-[68px] leading-[1.12] font-black tracking-tight uppercase"
                  style={{
                    color: isYellow ? "#FFD700" : "#FFFFFF",
                    scale: `${wordScale}`,
                    translate: `0px ${wordY}px`,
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

      {/* Golden/White Whip-Flash Transition Overlay on Scene Entry */}
      <AbsoluteFill
        className="pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at 50% 50%, rgba(255,248,220,0.95) 0%, rgba(255,215,0,0.45) 55%, rgba(10,14,23,0) 100%)",
          opacity: enterFlash,
        }}
      />
    </AbsoluteFill>
  );
};
