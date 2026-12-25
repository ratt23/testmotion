import React from "react";
import { Audio } from "@remotion/media";
import { evolvePath } from "@remotion/paths";
import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { wipe } from "@remotion/transitions/wipe";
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
import { AVENGERS_DOOMSDAY_CLIP_DATA } from "./data/avengersDoomsdayClip";

const STOP_MOTION_STEP = 2;

// ============================================================================
// SCENE 1: HOOK — COUNTDOWN BADGE + ELECTRIC BLUE LIGHTNING FLASH
// ============================================================================
const CountdownBadge: React.FC<{ text: string }> = ({ text }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({
    frame: Math.max(0, frame - 6),
    fps,
    config: { damping: 11, stiffness: 190 },
  });
  const boltFlash = Math.sin(frame * 0.65) > 0.65 ? 1 : 0.35;

  return (
    <div
      className="pointer-events-none absolute inset-x-0 top-[290px] z-30 flex justify-center px-8"
      style={{
        opacity: pop,
        scale: `${interpolate(pop, [0, 1], [0.45, 1])}`,
        translate: `0px ${interpolate(pop, [0, 1], [-36, 0])}px`,
      }}
    >
      <div
        className="relative inline-flex items-center gap-4 rounded-full border-4 border-[#38BDF8] bg-[#07152B]/92 px-9 py-4"
        style={{
          boxShadow: `0 0 ${24 + boltFlash * 22}px rgba(56,189,248,0.9), 0 14px 36px rgba(0,0,0,0.8)`,
        }}
      >
        <span
          className="text-[36px] leading-none"
          style={{
            opacity: 0.6 + boltFlash * 0.4,
            filter: "drop-shadow(0 0 12px #38BDF8)",
          }}
        >
          ⚡
        </span>
        <span className="font-mono text-[29px] font-black tracking-widest text-white uppercase">
          {text}
        </span>
      </div>
    </div>
  );
};

const Scene1Hook: React.FC<{ duration: number; imageFile: string }> = ({
  duration,
  imageFile,
}) => {
  const frame = useCurrentFrame();
  const stepIdx = Math.floor(frame / STOP_MOTION_STEP);
  const zoom =
    interpolate(frame, [0, Math.max(1, duration)], [1.03, 1.12], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }) +
    Math.sin(stepIdx * 0.25) * 0.004;
  const lightningOp = Math.sin(frame * 0.55) > 0.72 ? 0.8 : 0.15;

  return (
    <AbsoluteFill className="overflow-hidden bg-[#050811]">
      <Img
        src={staticFile(imageFile)}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          scale: `${zoom}`,
        }}
      />
      {/* Electric blue lightning glow in top-right corner */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background: `radial-gradient(circle at 82% 16%, rgba(56,189,248,${(0.32 * lightningOp).toFixed(3)}) 0%, rgba(37,99,235,0.12) 34%, rgba(0,0,0,0) 65%)`,
          mixBlendMode: "screen",
        }}
      />
      <svg
        viewBox="0 0 1080 1920"
        className="pointer-events-none absolute inset-0 h-full w-full"
        style={{
          opacity: lightningOp,
          filter: "drop-shadow(0 0 16px #38BDF8)",
        }}
      >
        <path
          d="M 960 0 L 890 190 L 945 210 L 835 420"
          fill="none"
          stroke="#BAE6FD"
          strokeWidth="6"
          strokeLinecap="round"
        />
      </svg>
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(5,8,17,0.78) 0%, rgba(5,8,17,0.08) 30%, rgba(5,8,17,0.12) 66%, rgba(5,8,17,0.92) 100%)",
        }}
      />
      <CountdownBadge text="TAYANG 18 DESEMBER 2026" />
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 2: MJOLNIR TEST — @remotion/paths FOCUS CIRCLE + STILL WORTHY SHAKE
// ============================================================================
const FOCUS_CIRCLE_PATH =
  "M 540 720 A 190 190 0 1 1 539.9 720 Z";

const Scene2MjolnirTest: React.FC<{
  duration: number;
  worthyFrame: number;
  imageFile: string;
  popSfxFile: string;
}> = ({ duration, worthyFrame, imageFile, popSfxFile }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const stepIdx = Math.floor(frame / STOP_MOTION_STEP);

  const zoom =
    interpolate(frame, [0, Math.max(1, duration)], [1.03, 1.13], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }) +
    Math.sin(stepIdx * 0.25) * 0.004;

  const enterFlash = interpolate(frame, [0, 8], [0.72, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.quad),
  });

  // Impact shake when STILL WORTHY hits!
  const sinceImpact = frame - worthyFrame;
  const shakeDecay =
    sinceImpact >= 0 && sinceImpact < 18
      ? Math.exp(-sinceImpact * 0.22)
      : 0;
  const shakeX = Math.sin(sinceImpact * 2.9) * 16 * shakeDecay;
  const shakeY = Math.cos(sinceImpact * 3.4) * 12 * shakeDecay;

  // Trim path focus circle drawn around flying Mjolnir via @remotion/paths
  const circleProgress = interpolate(
    frame,
    [Math.max(10, worthyFrame - 35), worthyFrame + 8],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    },
  );
  const evolvedCircle = evolvePath(circleProgress, FOCUS_CIRCLE_PATH);

  const worthyPop = spring({
    frame: Math.max(0, sinceImpact),
    fps,
    config: { damping: 8, stiffness: 250 },
  });

  return (
    <AbsoluteFill
      className="overflow-hidden bg-[#050811]"
      style={{ translate: `${shakeX}px ${shakeY}px` }}
    >
      <Sequence from={worthyFrame} durationInFrames={14}>
        <Audio src={staticFile(popSfxFile)} volume={0.75} />
      </Sequence>

      <Img
        src={staticFile(imageFile)}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          scale: `${zoom}`,
        }}
      />

      {/* Callout Focus Circle (trim path via @remotion/paths) */}
      <svg
        viewBox="0 0 1080 1920"
        className="pointer-events-none absolute inset-0 h-full w-full"
        style={{ filter: "drop-shadow(0 0 18px #38BDF8)" }}
      >
        <path
          d={FOCUS_CIRCLE_PATH}
          fill="none"
          stroke="#38BDF8"
          strokeWidth="10"
          strokeLinecap="round"
          strokeDasharray={evolvedCircle.strokeDasharray}
          strokeDashoffset={evolvedCircle.strokeDashoffset}
        />
      </svg>

      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(5,8,17,0.78) 0%, rgba(5,8,17,0.08) 30%, rgba(5,8,17,0.12) 66%, rgba(5,8,17,0.92) 100%)",
        }}
      />

      {/* STILL WORTHY Impact Label */}
      {sinceImpact >= 0 ? (
        <div
          className="pointer-events-none absolute inset-x-0 top-[310px] z-30 flex justify-center px-8"
          style={{
            opacity: worthyPop,
            scale: `${interpolate(worthyPop, [0, 1], [1.65, 1])}`,
            rotate: "-3deg",
          }}
        >
          <div
            className="flex items-center gap-4 rounded-[32px] border-[7px] border-white bg-[#1D4ED8] px-9 py-4"
            style={{
              boxShadow:
                "0 0 42px rgba(56,189,248,0.85), 0 14px 0 rgba(10,14,23,0.55), 0 24px 50px rgba(0,0,0,0.8)",
            }}
          >
            <span className="text-[52px] leading-none">🔨</span>
            <div className="flex flex-col text-left">
              <span className="font-mono text-[40px] leading-none font-black tracking-wider text-[#FFD700] uppercase">
                STILL WORTHY!
              </span>
              <span className="mt-1 font-mono text-[22px] font-extrabold text-white uppercase">
                BUKAN ILUSI • BUKAN VARIAN JAHAT
              </span>
            </div>
          </div>
        </div>
      ) : null}

      <AbsoluteFill
        className="pointer-events-none"
        style={{ backgroundColor: "#FFFBEB", opacity: enterFlash }}
      />
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 3: CROSSOVER CLUE — WIPE TRANSITION SERIES (THE THING -> STORMBREAKER)
// ============================================================================
const ClueBannerCard: React.FC<{
  emoji: string;
  title: string;
  subtitle: string;
  bg: string;
  accent: string;
  popSfxFile: string;
}> = ({ emoji, title, subtitle, bg, accent, popSfxFile }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({
    frame: Math.max(0, frame - 6),
    fps,
    config: { damping: 11, stiffness: 210 },
  });

  return (
    <AbsoluteFill className="pointer-events-none flex items-start justify-center px-10 pt-[305px]">
      <Sequence from={6} durationInFrames={12}>
        <Audio src={staticFile(popSfxFile)} volume={0.65} />
      </Sequence>
      <div
        className="flex w-full max-w-[900px] items-center gap-5 rounded-[34px] border-[6px] border-white px-8 py-5"
        style={{
          backgroundColor: bg,
          opacity: pop,
          scale: `${interpolate(pop, [0, 1], [0.65, 1])}`,
          boxShadow: `0 0 36px ${accent}88, 0 14px 0 rgba(10,14,23,0.48), 0 24px 48px rgba(0,0,0,0.75)`,
        }}
      >
        <span className="shrink-0 text-[58px] leading-none">{emoji}</span>
        <div className="flex flex-col text-left">
          <span className="font-mono text-[33px] leading-tight font-black tracking-tight text-white uppercase">
            {title}
          </span>
          <span
            className="mt-1 font-mono text-[23px] font-extrabold uppercase"
            style={{ color: accent }}
          >
            {subtitle}
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

const Scene3CrossoverClue: React.FC<{
  duration: number;
  switchFrame: number;
  imageFile: string;
  popSfxFile: string;
}> = ({ duration, switchFrame, imageFile, popSfxFile }) => {
  const frame = useCurrentFrame();
  const zoom = interpolate(frame, [0, Math.max(1, duration)], [1.03, 1.11], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const enterFlash = interpolate(frame, [0, 8], [0.72, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.quad),
  });
  const doomPulse = 0.2 + Math.sin(frame * 0.14) * 0.08;

  const WIPE_DUR = 12;
  const firstDur = Math.max(40, switchFrame + WIPE_DUR);
  const secondDur = Math.max(40, duration - switchFrame);

  return (
    <AbsoluteFill className="overflow-hidden bg-[#050811]">
      <Img
        src={staticFile(imageFile)}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          scale: `${zoom}`,
        }}
      />
      {/* Doctor Doom emerald multiverse rift pulse */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background: `radial-gradient(circle at 50% 42%, rgba(16,185,129,${doomPulse.toFixed(3)}) 0%, rgba(0,0,0,0) 68%)`,
          mixBlendMode: "screen",
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(5,8,17,0.78) 0%, rgba(5,8,17,0.08) 30%, rgba(5,8,17,0.12) 66%, rgba(5,8,17,0.92) 100%)",
        }}
      />

      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={firstDur}>
          <ClueBannerCard
            emoji="🪨"
            title="THE THING (FANTASTIC FOUR)"
            subtitle="PESAWAT LINTAS SEMESTA"
            bg="#0369A1"
            accent="#FEF08A"
            popSfxFile={popSfxFile}
          />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={wipe({ direction: "from-left" })}
          timing={linearTiming({ durationInFrames: WIPE_DUR })}
        />
        <TransitionSeries.Sequence durationInFrames={secondDur}>
          <ClueBannerCard
            emoji="⚡"
            title="STORMBREAKER + MJOLNIR"
            subtitle="THOR SIAGA PENUH VS DOCTOR DOOM"
            bg="#065F46"
            accent="#34D399"
            popSfxFile={popSfxFile}
          />
        </TransitionSeries.Sequence>
      </TransitionSeries>

      <AbsoluteFill
        className="pointer-events-none"
        style={{ backgroundColor: "#FFFBEB", opacity: enterFlash }}
      />
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 4: OUTRO — INTERACTIVE POLLING WIDGET (TIMELINE UTAMA VS VARIAN LAIN)
// ============================================================================
const Scene4Outro: React.FC<{
  duration: number;
  imageFile: string;
  popSfxFile: string;
}> = ({ duration, imageFile, popSfxFile }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const zoom = interpolate(frame, [0, Math.max(1, duration)], [1.02, 1.09], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const enterFlash = interpolate(frame, [0, 8], [0.7, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.quad),
  });

  const pollTrigger = 45;
  const bounce = spring({
    frame: Math.max(0, frame - pollTrigger),
    fps,
    config: { mass: 0.8, damping: 10 },
  });

  return (
    <AbsoluteFill className="overflow-hidden bg-[#050811]">
      <Img
        src={staticFile(imageFile)}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          scale: `${zoom}`,
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(5,8,17,0.75) 0%, rgba(5,8,17,0.08) 30%, rgba(5,8,17,0.14) 64%, rgba(5,8,17,0.94) 100%)",
        }}
      />

      {frame >= pollTrigger - 2 ? (
        <>
          <Sequence from={pollTrigger} durationInFrames={12}>
            <Audio src={staticFile(popSfxFile)} volume={0.65} />
          </Sequence>
          <div
            className="pointer-events-none absolute inset-x-0 z-30 flex justify-center px-10"
            style={{
              bottom: 455, // safe from Shorts/Reels/TikTok UI & cleanly above subtitles
              opacity: bounce,
              scale: `${interpolate(bounce, [0, 1], [0.45, 1])}`,
            }}
          >
            <div className="w-full max-w-[920px] rounded-[36px] border-[6px] border-white bg-[#0B1324]/92 p-6 shadow-[0_22px_54px_rgba(0,0,0,0.82)] backdrop-blur-md">
              <p className="mb-4 text-center font-mono text-[22px] font-black tracking-widest text-[#FFD700] uppercase">
                🗳️ STEVE ROGERS INI DARI MANA?
              </p>
              <div className="flex items-center justify-between gap-4">
                <div className="flex flex-1 flex-col items-center rounded-2xl border-2 border-[#38BDF8] bg-[#1D4ED8]/45 py-4">
                  <span className="font-sans text-[30px] font-black text-white">
                    TIMELINE UTAMA
                  </span>
                  <span className="mt-1 font-mono text-[19px] font-bold text-[#93C5FD]">
                    PASCA INFINITY STONES
                  </span>
                </div>
                <span className="font-mono text-[36px] font-black text-[#FFD700]">
                  VS
                </span>
                <div className="flex flex-1 flex-col items-center rounded-2xl border-2 border-[#34D399] bg-[#065F46]/55 py-4">
                  <span className="font-sans text-[30px] font-black text-white">
                    VARIAN LAIN
                  </span>
                  <span className="mt-1 font-mono text-[19px] font-bold text-[#6EE7B7]">
                    MULTIVERSE DOOMSDAY
                  </span>
                </div>
              </div>
            </div>
          </div>
        </>
      ) : null}

      <AbsoluteFill
        className="pointer-events-none"
        style={{ backgroundColor: "#FFFBEB", opacity: enterFlash }}
      />
    </AbsoluteFill>
  );
};

// ============================================================================
// MAIN COMPOSITION: AvengersDoomsdayClipPreview
// ============================================================================
export const AvengersDoomsdayClipPreview: React.FC = () => {
  const config = AVENGERS_DOOMSDAY_CLIP_DATA;
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const currentSec = frame / fps;

  const { scene1, scene2, scene3, scene4 } = config.sceneFrames;

  const fadeOut = interpolate(
    frame,
    [config.totalFrames - 30, config.totalFrames],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  const sceneBounds = [
    { from: scene1.from, dur: scene1.duration, badge: "1 / 4 • AVENGERS: DOOMSDAY", sub: "KLIP RESMI 48 DETIK", title: "3 PETUNJUK GILA THOR & STEVE", color: "#38BDF8" },
    { from: scene2.from, dur: scene2.duration, badge: "2 / 4 • TES STILL WORTHY", sub: "MJOLNIR TERBANG KE STEVE", title: "JAWABAN TEORI VARIAN JAHAT", color: "#2563EB" },
    { from: scene3.from, dur: scene3.duration, badge: "3 / 4 • KRISIS MULTIVERSE", sub: "FANTASTIC FOUR & DOCTOR DOOM", title: "THE THING & DUAL SENJATA THOR", color: "#10B981" },
    { from: scene4.from, dur: scene4.duration, badge: "4 / 4 • TEORI & POLLING", sub: "OPINI PENONTON", title: "TIMELINE UTAMA ATAU VARIAN?", color: "#22C55E" },
  ];

  let activeIdx = 0;
  for (let i = 0; i < sceneBounds.length; i++) {
    if (frame >= sceneBounds[i].from) activeIdx = i;
  }
  const activeMeta = sceneBounds[activeIdx];
  const localProgress = interpolate(
    frame - activeMeta.from,
    [0, Math.max(1, activeMeta.dur)],
    [0, 100],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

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
    <AbsoluteFill className="bg-black font-sans antialiased">
      <AbsoluteFill style={{ opacity: fadeOut }}>
        <Audio
          src={staticFile(config.audioFile)}
          from={4}
          volume={(f) =>
            interpolate(
              f,
              [config.totalFrames - 34, config.totalFrames - 4],
              [1, 0],
              { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
            )
          }
          name="AvengersDoomsdayClip VO"
        />

        <Sequence from={scene1.from} durationInFrames={scene1.duration} name="Scene1Hook">
          <Scene1Hook duration={scene1.duration} imageFile={config.images.scene1} />
        </Sequence>

        <Sequence from={scene2.from} durationInFrames={scene2.duration} name="Scene2MjolnirTest">
          <Scene2MjolnirTest
            duration={scene2.duration}
            worthyFrame={scene2.worthyFrame}
            imageFile={config.images.scene2}
            popSfxFile={config.popSfxFile}
          />
        </Sequence>

        <Sequence from={scene3.from} durationInFrames={scene3.duration} name="Scene3CrossoverClue">
          <Scene3CrossoverClue
            duration={scene3.duration}
            switchFrame={scene3.switchFrame}
            imageFile={config.images.scene3}
            popSfxFile={config.popSfxFile}
          />
        </Sequence>

        <Sequence from={scene4.from} durationInFrames={scene4.duration} name="Scene4Outro">
          <Scene4Outro
            duration={scene4.duration}
            imageFile={config.images.scene4}
            popSfxFile={config.popSfxFile}
          />
        </Sequence>

        {/* Top 4-Segment Story Progress Bar */}
        <div className="pointer-events-none absolute inset-x-10 top-12 z-40 flex gap-2.5">
          {sceneBounds.map((sb, idx) => {
            const fillPct =
              idx < activeIdx ? 100 : idx === activeIdx ? localProgress : 0;
            return (
              <div
                key={sb.badge}
                className="h-2.5 flex-1 overflow-hidden rounded-full bg-white/25 backdrop-blur-sm"
              >
                <div
                  className="h-full rounded-full"
                  style={{
                    width: `${fillPct}%`,
                    background: `linear-gradient(90deg, ${activeMeta.color} 0%, #FFD700 100%)`,
                  }}
                />
              </div>
            );
          })}
        </div>

        {/* Top Compact Editorial Card */}
        <div className="pointer-events-none absolute inset-x-12 top-24 z-30 mx-auto max-w-[940px]">
          <div className="rounded-[34px] border-2 border-white/25 bg-[#0F172A]/82 px-8 py-5 shadow-[0_18px_46px_rgba(0,0,0,0.5)] backdrop-blur-md">
            <div className="mb-2 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <span
                  className="rounded-full px-5 py-1.5 font-mono text-xl font-black tracking-wider text-[#0A0E17] uppercase"
                  style={{ backgroundColor: activeMeta.color }}
                >
                  {activeMeta.badge}
                </span>
                <span className="font-mono text-lg font-bold text-slate-300">
                  {activeMeta.sub}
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
            <h2 className="text-[40px] leading-[1.15] font-black tracking-tight text-white">
              {activeMeta.title}
            </h2>
          </div>
        </div>

        {/* Kinetic Yellow-White Captions */}
        <div className="pointer-events-none absolute inset-x-10 bottom-[215px] z-30 mx-auto flex min-h-[190px] max-w-[960px] items-center justify-center text-center">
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
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
