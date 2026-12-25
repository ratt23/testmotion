import React from "react";
import { Audio } from "@remotion/media";
import { evolvePath } from "@remotion/paths";
import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { wipe } from "@remotion/transitions/wipe";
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
import { MILES_MORALES_PART1_DATA } from "./data/milesMoralesPart1";

// ============================================================================
// SCENE 1: FINAL BATTLE IN QUEENS — SLOW ZOOM + PART BADGE
// ============================================================================
const PartBadge: React.FC<{ text: string }> = ({ text }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({
    frame: Math.max(0, frame - 6),
    fps,
    config: { damping: 11, stiffness: 190 },
  });

  return (
    <div
      className="pointer-events-none absolute inset-x-0 top-[292px] z-30 flex justify-center px-8"
      style={{
        opacity: pop,
        scale: `${interpolate(pop, [0, 1], [0.45, 1])}`,
        translate: `0px ${interpolate(pop, [0, 1], [-36, 0])}px`,
      }}
    >
      <div
        className="inline-flex items-center gap-3 rounded-full border-4 border-white bg-[#DC2626] px-9 py-3.5"
        style={{
          boxShadow:
            "0 0 32px rgba(239,68,68,0.85), 0 12px 0 rgba(10,14,23,0.5), 0 20px 44px rgba(0,0,0,0.75)",
        }}
      >
        <span className="text-[32px] leading-none">🕷️</span>
        <span className="font-mono text-[28px] font-black tracking-widest text-white uppercase">
          {text}
        </span>
      </div>
    </div>
  );
};

const Scene1FinalBattle: React.FC<{ duration: number; gifFile: string }> = ({
  duration,
  gifFile,
}) => {
  const frame = useCurrentFrame();
  const zoom = interpolate(frame, [0, Math.max(1, duration)], [1, 1.08], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill className="overflow-hidden bg-[#060911]">
      <AnimatedImage
        src={staticFile(gifFile)}
        loopBehavior="loop"
        fit="cover"
        style={{ width: "100%", height: "100%", scale: `${zoom}` }}
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(6,9,17,0.78) 0%, rgba(6,9,17,0.08) 30%, rgba(6,9,17,0.12) 66%, rgba(6,9,17,0.92) 100%)",
        }}
      />
      <PartBadge text="PART 1 • AWAL MULA" />
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 2: SACRIFICE — EMOTIONAL WARM-TO-COOL SHIFT
// ============================================================================
const Scene2Sacrifice: React.FC<{ duration: number; gifFile: string }> = ({
  duration,
  gifFile,
}) => {
  const frame = useCurrentFrame();
  const zoom = interpolate(frame, [0, Math.max(1, duration)], [1.02, 1.09], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  // Shift from orange explosion glow to cool emotional moonlight
  const coolShift = interpolate(
    frame,
    [0, Math.max(1, duration * 0.55)],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  return (
    <AbsoluteFill className="overflow-hidden bg-[#060911]">
      <AnimatedImage
        src={staticFile(gifFile)}
        loopBehavior="loop"
        fit="cover"
        style={{ width: "100%", height: "100%", scale: `${zoom}` }}
      />
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background: `radial-gradient(circle at 50% 45%, rgba(249,115,22,${(0.24 * (1 - coolShift)).toFixed(3)}) 0%, rgba(56,189,248,${(0.14 * coolShift).toFixed(3)}) 60%, rgba(0,0,0,0) 100%)`,
          mixBlendMode: "screen",
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(6,9,17,0.78) 0%, rgba(6,9,17,0.08) 30%, rgba(6,9,17,0.12) 66%, rgba(6,9,17,0.92) 100%)",
        }}
      />
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 3: LAB ORIGIN — FLASHBACK TAG WITH SUBTLE GLITCH
// ============================================================================
const FlashbackTag: React.FC<{ text: string; popSfxFile: string }> = ({
  text,
  popSfxFile,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: { damping: 10, stiffness: 220 },
  });

  // Periodic subtle glitch horizontal jitter
  const isGlitch = frame % 29 === 0 || frame % 29 === 1 || (frame > 10 && frame < 18);
  const glitchX = isGlitch ? Math.sin(frame * 37) * 9 : 0;

  return (
    <>
      <Sequence from={8} durationInFrames={12}>
        <Audio src={staticFile(popSfxFile)} volume={0.65} />
      </Sequence>
      <div
        className="pointer-events-none absolute inset-x-0 top-[292px] z-30 flex justify-center px-8"
        style={{
          opacity: pop,
          scale: `${interpolate(pop, [0, 1], [0.5, 1])}`,
          translate: `${glitchX}px 0px`,
        }}
      >
        <div
          className="relative inline-flex items-center gap-3 rounded-2xl border-4 border-[#22D3EE] bg-[#061822]/92 px-8 py-3.5"
          style={{
            boxShadow: isGlitch
              ? "-5px 0 0 rgba(239,68,68,0.85), 5px 0 0 rgba(34,211,238,0.9), 0 14px 34px rgba(0,0,0,0.8)"
              : "0 0 28px rgba(34,211,238,0.7), 0 14px 34px rgba(0,0,0,0.8)",
          }}
        >
          <span className="text-[32px] leading-none">⏪</span>
          <span className="font-mono text-[28px] font-black tracking-widest text-[#67E8F9] uppercase">
            {text}
          </span>
        </div>
      </div>
    </>
  );
};

const Scene3LabOrigin: React.FC<{
  duration: number;
  gifFile: string;
  popSfxFile: string;
}> = ({ duration, gifFile, popSfxFile }) => {
  const frame = useCurrentFrame();
  const zoom = interpolate(frame, [0, Math.max(1, duration)], [1.02, 1.09], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill className="overflow-hidden bg-[#060911]">
      <AnimatedImage
        src={staticFile(gifFile)}
        loopBehavior="loop"
        fit="cover"
        style={{ width: "100%", height: "100%", scale: `${zoom}` }}
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(6,9,17,0.78) 0%, rgba(6,9,17,0.08) 30%, rgba(6,9,17,0.12) 66%, rgba(6,9,17,0.92) 100%)",
        }}
      />
      <FlashbackTag text="11 BULAN SEBELUMNYA" popSfxFile={popSfxFile} />
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 4: CLIFFHANGER — SPIDER FOCUS CIRCLE (@remotion/paths) + NEXT PART BANNER
// ============================================================================
// Focused directly around the glowing #42 spider on the backpack zipper in yw0lwuyw0lwuyw0l.gif
const SPIDER_FOCUS_CIRCLE = "M 485 1180 A 145 145 0 1 1 484.9 1180 Z";
const SPIDER_ARROW_PATH = "M 260 1105 Q 365 1140 430 1230";

const NextPartBanner: React.FC<{
  text: string;
  popSfxFile: string;
  duration: number;
}> = ({ text, popSfxFile, duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const trigger = Math.max(155, duration - 250);
  if (frame < trigger - 2) return null;

  const bounce = spring({
    frame: Math.max(0, frame - trigger),
    fps,
    config: { mass: 0.8, damping: 10 },
  });

  return (
    <>
      <Sequence from={trigger} durationInFrames={12}>
        <Audio src={staticFile(popSfxFile)} volume={0.7} />
      </Sequence>
      <div
        className="pointer-events-none absolute inset-x-0 z-30 flex justify-center px-8"
        style={{
          bottom: 455, // safe above UI & cleanly above bottom subtitles
          opacity: bounce,
          scale: `${interpolate(bounce, [0, 1], [0.45, 1])}`,
        }}
      >
        <div
          className="w-full max-w-[930px] rounded-[32px] border-[6px] border-white bg-[#7C3AED] px-8 py-5 text-center"
          style={{
            boxShadow:
              "0 0 40px rgba(168,85,247,0.85), 0 14px 0 rgba(10,14,23,0.5), 0 24px 50px rgba(0,0,0,0.8)",
          }}
        >
          <span className="font-mono text-[30px] leading-tight font-black tracking-wide text-[#FFD700] uppercase">
            {text}
          </span>
        </div>
      </div>
    </>
  );
};

const Scene4Cliffhanger: React.FC<{
  duration: number;
  gifFile: string;
  popSfxFile: string;
}> = ({ duration, gifFile, popSfxFile }) => {
  const frame = useCurrentFrame();
  const zoom = interpolate(frame, [0, Math.max(1, duration)], [1.02, 1.09], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Evolve spider focus circle + arrow pointing into Prowler's backpack right as VO mentions Laba-Laba 42
  const circleP = interpolate(frame, [370, 420], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const arrowP = interpolate(frame, [405, 455], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const evCircle = evolvePath(circleP, SPIDER_FOCUS_CIRCLE);
  const evArrow = evolvePath(arrowP, SPIDER_ARROW_PATH);
  // Fade out focus callout right before NextPartBanner pops in so they never overlap
  const bannerTrigger = Math.max(155, duration - 250);
  const calloutFadeOut = interpolate(
    frame,
    [bannerTrigger - 18, bannerTrigger - 2],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  return (
    <AbsoluteFill className="overflow-hidden bg-[#060911]">
      <AnimatedImage
        src={staticFile(gifFile)}
        loopBehavior="loop"
        fit="cover"
        style={{ width: "100%", height: "100%", scale: `${zoom}` }}
      />

      {/* Spider #42 Focus Callout Circle & Path via @remotion/paths */}
      <svg
        viewBox="0 0 1080 1920"
        className="pointer-events-none absolute inset-0 h-full w-full"
        style={{
          filter: "drop-shadow(0 0 16px #E879F9)",
          opacity: calloutFadeOut,
        }}
      >
        <path
          d={SPIDER_FOCUS_CIRCLE}
          fill="none"
          stroke="#F43F5E"
          strokeWidth="10"
          strokeLinecap="round"
          strokeDasharray={evCircle.strokeDasharray}
          strokeDashoffset={evCircle.strokeDashoffset}
        />
        <path
          d={SPIDER_ARROW_PATH}
          fill="none"
          stroke="#38BDF8"
          strokeWidth="8"
          strokeLinecap="round"
          strokeDasharray={evArrow.strokeDasharray}
          strokeDashoffset={evArrow.strokeDashoffset}
        />
        {arrowP > 0.9 ? (
          <circle cx="430" cy="1230" r="14" fill="#38BDF8" stroke="#FFFFFF" strokeWidth="4" />
        ) : null}
      </svg>

      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(6,9,17,0.78) 0%, rgba(6,9,17,0.08) 30%, rgba(6,9,17,0.12) 66%, rgba(6,9,17,0.92) 100%)",
        }}
      />

      <NextPartBanner
        text="LANJUT PART 2 → GIGITAN LABA-LABA #42"
        popSfxFile={popSfxFile}
        duration={duration}
      />
    </AbsoluteFill>
  );
};

// ============================================================================
// MAIN COMPOSITION: MilesMoralesPart1
// ============================================================================
export const MilesMoralesPart1: React.FC = () => {
  const config = MILES_MORALES_PART1_DATA;
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const currentSec = frame / fps;

  const { scene1, scene2, scene3, scene4 } = config.sceneFrames;

  const FADE_DUR = 14;
  const WIPE_DUR = 14;
  const FADE_S4_DUR = 10;

  const fadeOut = interpolate(
    frame,
    [config.totalFrames - 30, config.totalFrames],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  const sceneBounds = [
    { from: scene1.from, dur: scene1.duration, badge: "1 / 4 • QUEENS, NEW YORK", sub: "PERTARUNGAN TERAKHIR", title: "GUGURNYA PETER PARKER", color: "#EF4444" },
    { from: scene2.from, dur: scene2.duration, badge: "2 / 4 • PENGORBANAN", sub: "TRUK MELEDAK • SENYUM DINGIN", title: "NORMAN OSBORN BANGKIT LAGI", color: "#F59E0B" },
    { from: scene3.from, dur: scene3.duration, badge: "3 / 4 • OSBORN INDUSTRIES", sub: "11 BULAN SEBELUMNYA", title: "LAHIRNYA LABA-LABA #42", color: "#22D3EE" },
    { from: scene4.from, dur: scene4.duration, badge: "4 / 4 • THE PROWLER", sub: "PAMAN AARON • CLIFFHANGER", title: "LABA-LABA #42 MASUK RANSEL!", color: "#A855F7" },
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
          name="MilesMoralesPart1 VO"
        />

        {/* TransitionSeries with fade() -> wipe(from-right) -> fade() */}
        <TransitionSeries>
          <TransitionSeries.Sequence durationInFrames={scene1.duration + FADE_DUR}>
            <Scene1FinalBattle
              duration={scene1.duration + FADE_DUR}
              gifFile={config.gifs.scene1}
            />
          </TransitionSeries.Sequence>
          <TransitionSeries.Transition
            presentation={fade()}
            timing={linearTiming({ durationInFrames: FADE_DUR })}
          />
          <TransitionSeries.Sequence durationInFrames={scene2.duration + WIPE_DUR}>
            <Scene2Sacrifice
              duration={scene2.duration + WIPE_DUR}
              gifFile={config.gifs.scene2}
            />
          </TransitionSeries.Sequence>
          <TransitionSeries.Transition
            presentation={wipe({ direction: "from-right" })}
            timing={linearTiming({ durationInFrames: WIPE_DUR })}
          />
          <TransitionSeries.Sequence durationInFrames={scene3.duration + FADE_S4_DUR}>
            <Scene3LabOrigin
              duration={scene3.duration + FADE_S4_DUR}
              gifFile={config.gifs.scene3}
              popSfxFile={config.popSfxFile}
            />
          </TransitionSeries.Sequence>
          <TransitionSeries.Transition
            presentation={fade()}
            timing={linearTiming({ durationInFrames: FADE_S4_DUR })}
          />
          <TransitionSeries.Sequence durationInFrames={scene4.duration}>
            <Scene4Cliffhanger
              duration={scene4.duration}
              gifFile={config.gifs.scene4}
              popSfxFile={config.popSfxFile}
            />
          </TransitionSeries.Sequence>
        </TransitionSeries>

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

        {/* Bottom Kinetic Yellow-White Captions */}
        <div className="pointer-events-none absolute inset-x-10 bottom-[215px] z-30 mx-auto flex min-h-[190px] max-w-[960px] items-center justify-center text-center">
          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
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
              const s = isActive ? interpolate(pop, [0, 1], [0.92, 1.07]) : 1;
              const y = isActive ? interpolate(pop, [0, 1], [8, -4]) : 0;

              return (
                <span
                  key={`${config.id}-${globalIdx}-${word.text}`}
                  className="inline-block px-1 text-[60px] leading-[1.14] font-black tracking-normal uppercase"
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
