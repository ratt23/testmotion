import React from "react";
import { Audio } from "@remotion/media";
import { evolvePath } from "@remotion/paths";
import { linearTiming, TransitionSeries } from "@remotion/transitions";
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
import { MANCITY_VS_CHELSEA_DATA } from "./data/manCityVsChelsea";

type ScoreItem = {
  readonly match: string;
  readonly score: string;
  readonly win: boolean;
};

const CHELSEA_TREND: readonly ScoreItem[] = [
  { match: "vs Crystal Palace", score: "2-1", win: true },
  { match: "vs Liverpool", score: "3-0", win: true },
];

const CITY_TREND: readonly ScoreItem[] = [
  { match: "vs Brentford", score: "1-1", win: false },
  { match: "vs Barcelona", score: "1-2", win: false },
];

// ============================================================================
// SCENE 1: HOOK — KICKOFF BADGE + SLOW ZOOM
// ============================================================================
const KickoffBadge: React.FC<{ text: string }> = ({ text }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({
    frame: Math.max(0, frame - 6),
    fps,
    config: { damping: 12, stiffness: 180 },
  });
  const glowPulse = 24 + Math.sin(frame * 0.22) * 10;

  return (
    <div
      className="pointer-events-none absolute inset-x-0 top-[290px] z-30 flex justify-center px-8"
      style={{
        opacity: pop,
        scale: `${interpolate(pop, [0, 1], [0.45, 1])}`,
        translate: `0px ${interpolate(pop, [0, 1], [-40, 0])}px`,
      }}
    >
      <div
        className="inline-flex items-center gap-4 rounded-full border-4 border-[#38BDF8] bg-[#0B172A]/92 px-9 py-4"
        style={{
          boxShadow: `0 0 ${glowPulse}px rgba(56, 189, 248, 0.85), 0 0 60px rgba(37, 99, 235, 0.6), 0 14px 34px rgba(0, 0, 0, 0.75)`,
        }}
      >
        <span className="h-4 w-4 rounded-full bg-[#38BDF8] shadow-[0_0_14px_#38BDF8]" />
        <span className="font-mono text-[30px] font-black tracking-widest text-white uppercase">
          {text}
        </span>
      </div>
    </div>
  );
};

const Scene1Hook: React.FC<{ duration: number; gifFile: string }> = ({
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
            "linear-gradient(180deg, rgba(6,9,17,0.75) 0%, rgba(6,9,17,0.08) 30%, rgba(6,9,17,0.12) 66%, rgba(6,9,17,0.92) 100%)",
        }}
      />
      <KickoffBadge text="00:30 WIB • ETIHAD STADIUM" />
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 2: STATS — SCORE TICKER CARDS + WIPE TRANSITION SERIES
// ============================================================================
const ScoreTickerPanel: React.FC<{
  teamLabel: string;
  rankBadge: string;
  accentBg: string;
  borderAccent: string;
  items: readonly ScoreItem[];
  popSfxFile: string;
  startDelay?: number;
}> = ({
  teamLabel,
  rankBadge,
  accentBg,
  borderAccent,
  items,
  popSfxFile,
  startDelay = 12,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headerSpring = spring({
    frame: Math.max(0, frame - 4),
    fps,
    config: { damping: 12, stiffness: 200 },
  });

  return (
    <AbsoluteFill className="pointer-events-none flex flex-col items-center justify-start px-10 pt-[300px]">
      {/* Team Trend Header Pill */}
      <div
        className="mb-6 flex items-center gap-4 rounded-full border-4 border-white px-8 py-3 shadow-[0_14px_34px_rgba(0,0,0,0.65)]"
        style={{
          backgroundColor: accentBg,
          opacity: headerSpring,
          scale: `${interpolate(headerSpring, [0, 1], [0.6, 1])}`,
        }}
      >
        <span className="font-mono text-[28px] font-black tracking-wide text-white uppercase">
          {teamLabel}
        </span>
        <span className="rounded-full bg-black/35 px-4 py-1 font-mono text-[22px] font-extrabold text-[#FFD700]">
          {rankBadge}
        </span>
      </div>

      {/* Staggered ScoreTickerCards */}
      <div className="flex w-full max-w-[820px] flex-col gap-5">
        {items.map((item, index) => {
          const triggerFrame = startDelay + index * 15;
          const cardPop = spring({
            frame: Math.max(0, frame - triggerFrame),
            fps,
            config: { damping: 11, stiffness: 210 },
          });

          return (
            <React.Fragment key={item.match}>
              <Sequence from={triggerFrame} durationInFrames={12}>
                <Audio src={staticFile(popSfxFile)} volume={0.65} />
              </Sequence>
              <div
                className="flex items-center justify-between rounded-[28px] border-[5px] bg-[#0B1324]/90 px-8 py-5 backdrop-blur-md"
                style={{
                  borderColor: borderAccent,
                  opacity: cardPop,
                  scale: `${interpolate(cardPop, [0, 1], [0.7, 1])}`,
                  translate: `0px ${interpolate(cardPop, [0, 1], [35, 0])}px`,
                  boxShadow: "0 16px 38px rgba(0,0,0,0.68)",
                }}
              >
                <div className="flex items-center gap-4">
                  <span
                    className="flex h-12 w-12 items-center justify-center rounded-full font-mono text-[26px] font-black text-white"
                    style={{
                      backgroundColor: item.win ? "#16A34A" : "#DC2626",
                    }}
                  >
                    {item.win ? "W" : item.score === "1-1" ? "D" : "L"}
                  </span>
                  <span className="font-sans text-[34px] font-black tracking-tight text-white">
                    {item.match}
                  </span>
                </div>

                <span
                  className="rounded-2xl px-6 py-2 font-mono text-[38px] font-black"
                  style={{
                    backgroundColor: item.win
                      ? "rgba(34,197,94,0.22)"
                      : "rgba(239,68,68,0.24)",
                    color: item.win ? "#4ADE80" : "#F87171",
                  }}
                >
                  {item.score}
                </span>
              </div>
            </React.Fragment>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

const Scene2Stats: React.FC<{
  duration: number;
  citySwitchFrame: number;
  gifFile: string;
  popSfxFile: string;
}> = ({ duration, citySwitchFrame, gifFile, popSfxFile }) => {
  const frame = useCurrentFrame();
  const zoom = interpolate(frame, [0, Math.max(1, duration)], [1.02, 1.09], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const enterFlash = interpolate(frame, [0, 8], [0.7, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.quad),
  });

  const WIPE_DUR = 12;
  const chelseaDur = Math.max(30, citySwitchFrame + WIPE_DUR);
  const cityDur = Math.max(30, duration - citySwitchFrame);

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
            "linear-gradient(180deg, rgba(6,9,17,0.80) 0%, rgba(6,9,17,0.12) 32%, rgba(6,9,17,0.14) 66%, rgba(6,9,17,0.92) 100%)",
        }}
      />

      {/* Wipe TransitionSeries from Chelsea Trend -> Man City Trend */}
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={chelseaDur}>
          <ScoreTickerPanel
            teamLabel="🔥 TREN CHELSEA"
            rankBadge="POSISI #7"
            accentBg="#1D4ED8"
            borderAccent="#60A5FA"
            items={CHELSEA_TREND}
            popSfxFile={popSfxFile}
            startDelay={18}
          />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={wipe({ direction: "from-left" })}
          timing={linearTiming({ durationInFrames: WIPE_DUR })}
        />
        <TransitionSeries.Sequence durationInFrames={cityDur}>
          <ScoreTickerPanel
            teamLabel="⚠️ TREN MAN CITY"
            rankBadge="POSISI #2"
            accentBg="#0284C7"
            borderAccent="#F87171"
            items={CITY_TREND}
            popSfxFile={popSfxFile}
            startDelay={10}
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
// SCENE 3: TACTICS — @remotion/paths EVOLVEPATH + 3 SEQUENTIAL PILLTAGS
// ============================================================================
const PillTag: React.FC<{
  label: string;
  icon: string;
  bg: string;
  triggerFrame: number;
  popSfxFile: string;
}> = ({ label, icon, bg, triggerFrame, popSfxFile }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (frame < triggerFrame - 2) return null;

  const pop = spring({
    frame: Math.max(0, frame - triggerFrame),
    fps,
    config: { damping: 10, stiffness: 220 },
  });

  return (
    <>
      <Sequence from={triggerFrame} durationInFrames={12}>
        <Audio src={staticFile(popSfxFile)} volume={0.6} />
      </Sequence>
      <div
        className="inline-flex items-center gap-3 rounded-full border-[5px] border-white px-7 py-3.5 shadow-[0_14px_34px_rgba(0,0,0,0.72)]"
        style={{
          backgroundColor: bg,
          opacity: pop,
          scale: `${interpolate(pop, [0, 1], [0.4, 1])}`,
        }}
      >
        <span className="text-[36px] leading-none">{icon}</span>
        <span className="font-mono text-[30px] font-black tracking-wider text-white uppercase">
          {label}
        </span>
      </div>
    </>
  );
};

const PASSING_PATH_1 = "M 180 1240 Q 420 960 660 1050 T 880 780";
const PASSING_PATH_2 = "M 220 1360 C 480 1320 560 1120 790 960";
const PASSING_PATH_3 = "M 320 940 Q 540 840 770 890";

const Scene3Tactics: React.FC<{
  duration: number;
  pillFrames: { taktik: number; keberanian: number; mentalitas: number };
  gifFile: string;
  popSfxFile: string;
}> = ({ duration, pillFrames, gifFile, popSfxFile }) => {
  const frame = useCurrentFrame();
  const zoom = interpolate(frame, [0, Math.max(1, duration)], [1.02, 1.09], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const enterFlash = interpolate(frame, [0, 8], [0.7, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.quad),
  });

  // Animate tactical passing paths using @remotion/paths evolvePath()
  const p1 = interpolate(frame, [15, 110], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const p2 = interpolate(frame, [55, 150], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const p3 = interpolate(frame, [95, 185], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  const ev1 = evolvePath(p1, PASSING_PATH_1);
  const ev2 = evolvePath(p2, PASSING_PATH_2);
  const ev3 = evolvePath(p3, PASSING_PATH_3);

  return (
    <AbsoluteFill className="overflow-hidden bg-[#060911]">
      <AnimatedImage
        src={staticFile(gifFile)}
        loopBehavior="loop"
        fit="cover"
        style={{ width: "100%", height: "100%", scale: `${zoom}` }}
      />

      {/* Real-time Tactical SVG Passing Lines via @remotion/paths */}
      <svg
        viewBox="0 0 1080 1920"
        className="pointer-events-none absolute inset-0 h-full w-full"
        style={{ filter: "drop-shadow(0 0 14px rgba(56,189,248,0.85))" }}
      >
        <path
          d={PASSING_PATH_1}
          fill="none"
          stroke="#38BDF8"
          strokeWidth="8"
          strokeLinecap="round"
          strokeDasharray={ev1.strokeDasharray}
          strokeDashoffset={ev1.strokeDashoffset}
        />
        <path
          d={PASSING_PATH_2}
          fill="none"
          stroke="#FACC15"
          strokeWidth="7"
          strokeLinecap="round"
          strokeDasharray={ev2.strokeDasharray}
          strokeDashoffset={ev2.strokeDashoffset}
        />
        <path
          d={PASSING_PATH_3}
          fill="none"
          stroke="#60A5FA"
          strokeWidth="6"
          strokeLinecap="round"
          strokeDasharray={ev3.strokeDasharray}
          strokeDashoffset={ev3.strokeDashoffset}
        />
        {p1 > 0.9 ? (
          <circle cx="880" cy="780" r="16" fill="#38BDF8" stroke="#FFFFFF" strokeWidth="4" />
        ) : null}
        {p2 > 0.9 ? (
          <circle cx="790" cy="960" r="15" fill="#FACC15" stroke="#FFFFFF" strokeWidth="4" />
        ) : null}
      </svg>

      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(6,9,17,0.78) 0%, rgba(6,9,17,0.08) 30%, rgba(6,9,17,0.12) 66%, rgba(6,9,17,0.92) 100%)",
        }}
      />

      {/* 3 Sequential PillTags synced to VO */}
      <div className="pointer-events-none absolute inset-x-0 top-[305px] z-30 flex flex-wrap items-center justify-center gap-4 px-10">
        <PillTag
          label="TAKTIK"
          icon="♟️"
          bg="#1D4ED8"
          triggerFrame={pillFrames.taktik}
          popSfxFile={popSfxFile}
        />
        <PillTag
          label="KEBERANIAN"
          icon="🔥"
          bg="#D97706"
          triggerFrame={pillFrames.keberanian}
          popSfxFile={popSfxFile}
        />
        <PillTag
          label="MENTALITAS"
          icon="🧠"
          bg="#7C3AED"
          triggerFrame={pillFrames.mentalitas}
          popSfxFile={popSfxFile}
        />
      </div>

      <AbsoluteFill
        className="pointer-events-none"
        style={{ backgroundColor: "#FFFBEB", opacity: enterFlash }}
      />
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 4: OUTRO — PREDICTION POLL WIDGET (BOTTOM: 260px)
// ============================================================================
const PredictionPollWidget: React.FC<{ popSfxFile: string }> = ({
  popSfxFile,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const trigger = 45;
  if (frame < trigger - 2) return null;

  const bounce = spring({
    frame: Math.max(0, frame - trigger),
    fps,
    config: { mass: 0.8, damping: 10 },
  });

  return (
    <>
      <Sequence from={trigger} durationInFrames={12}>
        <Audio src={staticFile(popSfxFile)} volume={0.65} />
      </Sequence>
      <div
        className="pointer-events-none absolute inset-x-0 z-30 flex justify-center px-10"
        style={{
          bottom: 455, // cleanly above bottom subtitles while safely > 260px from UI
          opacity: bounce,
          scale: `${interpolate(bounce, [0, 1], [0.45, 1])}`,
        }}
      >
        <div
          className="w-full max-w-[900px] rounded-[36px] border-[6px] border-white bg-[#0B1324]/92 p-6 shadow-[0_22px_54px_rgba(0,0,0,0.82)] backdrop-blur-md"
        >
          <p className="mb-4 text-center font-mono text-[22px] font-black tracking-widest text-[#FFD700] uppercase">
            🗳️ TEBAK SKOR DI KOMENTAR!
          </p>
          <div className="flex items-center justify-between gap-4">
            <div className="flex flex-1 flex-col items-center rounded-2xl border-2 border-[#38BDF8] bg-[#0284C7]/35 py-4">
              <span className="font-sans text-[34px] font-black text-white">
                MAN CITY
              </span>
              <span className="mt-1 font-mono text-[20px] font-bold text-[#7DD3FC]">
                KANDANG ETIHAD
              </span>
            </div>
            <span className="font-mono text-[38px] font-black text-[#FFD700]">
              VS
            </span>
            <div className="flex flex-1 flex-col items-center rounded-2xl border-2 border-[#60A5FA] bg-[#1D4ED8]/45 py-4">
              <span className="font-sans text-[34px] font-black text-white">
                CHELSEA
              </span>
              <span className="mt-1 font-mono text-[20px] font-bold text-[#93C5FD]">
                XABI ALONSO
              </span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

const Scene4Outro: React.FC<{
  duration: number;
  gifFile: string;
  popSfxFile: string;
}> = ({ duration, gifFile, popSfxFile }) => {
  const frame = useCurrentFrame();
  const zoom = interpolate(frame, [0, Math.max(1, duration)], [1.02, 1.08], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const enterFlash = interpolate(frame, [0, 8], [0.7, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.quad),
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
            "linear-gradient(180deg, rgba(6,9,17,0.75) 0%, rgba(6,9,17,0.08) 30%, rgba(6,9,17,0.14) 64%, rgba(6,9,17,0.94) 100%)",
        }}
      />
      <PredictionPollWidget popSfxFile={popSfxFile} />
      <AbsoluteFill
        className="pointer-events-none"
        style={{ backgroundColor: "#FFFBEB", opacity: enterFlash }}
      />
    </AbsoluteFill>
  );
};

// ============================================================================
// MAIN COMPOSITION: ManCityVsChelseaPreview
// ============================================================================
export const ManCityVsChelseaPreview: React.FC = () => {
  const config = MANCITY_VS_CHELSEA_DATA;
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const currentSec = frame / fps;

  const { scene1, scene2, scene3, scene4 } = config.sceneFrames;

  // Smooth 30-frame audio & visual fade-out at end
  const fadeOut = interpolate(
    frame,
    [config.totalFrames - 30, config.totalFrames],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  // Active scene index for 4-segment top progress bar & header
  const sceneBounds = [
    { from: scene1.from, dur: scene1.duration, badge: "1 / 4 • BIG MATCH ETIHAD", sub: "00:30 WIB • LIGA INGGRIS", title: "MAN CITY VS CHELSEA", color: "#38BDF8" },
    { from: scene2.from, dur: scene2.duration, badge: "2 / 4 • TREN KONTRAS", sub: "CHELSEA PANAS • CITY GOYAH", title: "STATISTIK & REKOR TERBARU", color: "#2563EB" },
    { from: scene3.from, dur: scene3.duration, badge: "3 / 4 • TAKTIK XABI ALONSO", sub: "COLE PALMER & MENTALITAS", title: "KUNCI CURI POIN DI ETIHAD", color: "#FACC15" },
    { from: scene4.from, dur: scene4.duration, badge: "4 / 4 • TEBAK SKOR", sub: "OPINI & PREDIKSI", title: "CHELSEA ATAU MAN CITY?", color: "#22C55E" },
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

  // Active word tracking (exact millisecond sync)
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
        {/* Master VO with smooth end fade-out */}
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
          name="ManCityVsChelsea VO"
        />

        {/* 4 Structured Remotion Sequences */}
        <Sequence from={scene1.from} durationInFrames={scene1.duration} name="Scene1Hook">
          <Scene1Hook duration={scene1.duration} gifFile={config.gifs.scene1} />
        </Sequence>

        <Sequence from={scene2.from} durationInFrames={scene2.duration} name="Scene2Stats">
          <Scene2Stats
            duration={scene2.duration}
            citySwitchFrame={scene2.citySwitchFrame}
            gifFile={config.gifs.scene2}
            popSfxFile={config.popSfxFile}
          />
        </Sequence>

        <Sequence from={scene3.from} durationInFrames={scene3.duration} name="Scene3Tactics">
          <Scene3Tactics
            duration={scene3.duration}
            pillFrames={scene3.pillFrames}
            gifFile={config.gifs.scene3}
            popSfxFile={config.popSfxFile}
          />
        </Sequence>

        <Sequence from={scene4.from} durationInFrames={scene4.duration} name="Scene4Outro">
          <Scene4Outro
            duration={scene4.duration}
            gifFile={config.gifs.scene4}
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

        {/* Bottom Word-by-Word Kinetic Typography Subtitles */}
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
