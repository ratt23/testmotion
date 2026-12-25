import React from "react";
import {
  AbsoluteFill,
  AnimatedImage,
  Easing,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { Audio } from "@remotion/media";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { wipe } from "@remotion/transitions/wipe";
import { evolvePath } from "@remotion/paths";
import { MILES_MORALES_PART2_DATA } from "./data/milesMoralesPart2";

// ============================================================================
// SCENE 1: UNDIAN NOMOR 42 & GIGITAN DI APARTEMEN PAMAN AARON
// ============================================================================
const PartBadge: React.FC<{ text: string }> = ({ text }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const pop = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: { damping: 12, stiffness: 185 },
  });

  return (
    <div
      className="pointer-events-none absolute inset-x-0 top-[292px] z-30 flex justify-center px-8"
      style={{
        opacity: pop,
        scale: `${interpolate(pop, [0, 1], [0.65, 1])}`,
        translate: `0px ${interpolate(pop, [0, 1], [-18, 0])}px`,
      }}
    >
      <div
        className="flex items-center gap-3 rounded-full border-[4px] border-white bg-[#DC2626]/95 px-7 py-3"
        style={{
          boxShadow:
            "0 0 32px rgba(239,68,68,0.85), 0 12px 28px rgba(0,0,0,0.7)",
        }}
      >
        <span className="text-[26px]">🕷️</span>
        <span className="font-mono text-[23px] font-black tracking-wider text-white uppercase">
          {text}
        </span>
      </div>
    </div>
  );
};

const Scene1LotteryBite: React.FC<{
  duration: number;
  gifFile: string;
}> = ({ duration, gifFile }) => {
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
            "linear-gradient(180deg, rgba(6,9,17,0.76) 0%, rgba(6,9,17,0.08) 30%, rgba(6,9,17,0.12) 66%, rgba(6,9,17,0.92) 100%)",
        }}
      />
      <PartBadge text="PART 2 • GIGITAN LABA-LABA #42" />
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 2: PERTENGKARAN KELUARGA & KEKUATAN KAMUFLASE
// ============================================================================
const Scene2Invisibility: React.FC<{
  duration: number;
  gifFile: string;
  popSfxFile: string;
}> = ({ duration, gifFile, popSfxFile }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const zoom = interpolate(frame, [0, Math.max(1, duration)], [1.01, 1.08], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Shimmering camouflage opacity pulse over Miles's invisible silhouette on the right wall
  const camoStart = 315;
  const camoFadeIn = interpolate(frame, [camoStart, camoStart + 25], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const camoPulse = 0.42 + Math.abs(Math.sin(frame * 0.22)) * 0.52;
  const scanY = 640 + ((frame * 12) % 830);

  const badgePop = spring({
    frame: Math.max(0, frame - camoStart),
    fps,
    config: { damping: 11, stiffness: 200 },
  });

  return (
    <AbsoluteFill className="overflow-hidden bg-[#060911]">
      <AnimatedImage
        src={staticFile(gifFile)}
        loopBehavior="loop"
        fit="cover"
        style={{ width: "100%", height: "100%", scale: `${zoom}` }}
      />

      {/* Camouflage Shimmer Overlay around Miles's translucent silhouette */}
      <svg
        viewBox="0 0 1080 1920"
        className="pointer-events-none absolute inset-0 h-full w-full"
        style={{
          opacity: camoFadeIn * camoPulse,
          filter: "drop-shadow(0 0 18px #38BDF8)",
        }}
      >
        <rect
          x="675"
          y="630"
          width="305"
          height="870"
          rx="42"
          fill="rgba(56, 189, 248, 0.08)"
          stroke="#38BDF8"
          strokeWidth="4"
          strokeDasharray="18 14"
        />
        <line
          x1="690"
          y1={scanY}
          x2="965"
          y2={scanY}
          stroke="#7DD3FC"
          strokeWidth="5"
          strokeLinecap="round"
        />
      </svg>

      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(6,9,17,0.78) 0%, rgba(14,116,144,0.08) 32%, rgba(6,9,17,0.12) 66%, rgba(6,9,17,0.92) 100%)",
        }}
      />

      {frame >= camoStart - 2 ? (
        <>
          <Sequence from={camoStart} durationInFrames={12}>
            <Audio src={staticFile(popSfxFile)} volume={0.65} />
          </Sequence>
          <div
            className="pointer-events-none absolute inset-x-0 top-[292px] z-30 flex justify-center px-8"
            style={{
              opacity: badgePop,
              scale: `${interpolate(badgePop, [0, 1], [0.7, 1])}`,
            }}
          >
            <div
              className="flex items-center gap-3 rounded-full border-[3px] border-[#38BDF8] bg-[#082F49]/90 px-7 py-3"
              style={{
                boxShadow:
                  "0 0 28px rgba(56,189,248,0.8), 0 12px 28px rgba(0,0,0,0.75)",
              }}
            >
              <span className="text-[24px]">🫥</span>
              <span className="font-mono text-[23px] font-black tracking-wider text-[#7DD3FC] uppercase">
                KAMUFLASE AKTIF • TAK KASATMATA
              </span>
            </div>
          </div>
        </>
      ) : null}
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 3: SENGATAN VENOM BLAST & KAPAL LEGO GANKE (@remotion/paths)
// ============================================================================
// Lightning arcs from Miles's fingertips (665, 1110) into the LEGO pirate ship (435, 1175)
const VENOM_ARC_1 =
  "M 665 1110 L 605 1075 L 575 1140 L 515 1105 L 475 1165 L 435 1175";
const VENOM_ARC_2 =
  "M 660 1125 L 610 1165 L 555 1135 L 505 1200 L 450 1185 L 395 1215";
const VENOM_ARC_3 =
  "M 435 1175 L 385 1110 L 345 1145 L 295 1090";

const Scene3VenomBlast: React.FC<{
  duration: number;
  gifFile: string;
  popSfxFile: string;
}> = ({ duration, gifFile, popSfxFile }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const zoom = interpolate(frame, [0, Math.max(1, duration)], [1.02, 1.09], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Trigger Venom Blast right as VO hits "sengatan listrik dari tangan Miles malah meledakkan kapal..."
  const BLAST_F = 370;
  const arcP1 = interpolate(frame, [BLAST_F, BLAST_F + 26], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const arcP2 = interpolate(frame, [BLAST_F + 8, BLAST_F + 36], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const arcP3 = interpolate(frame, [BLAST_F + 18, BLAST_F + 44], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  const ev1 = evolvePath(arcP1, VENOM_ARC_1);
  const ev2 = evolvePath(arcP2, VENOM_ARC_2);
  const ev3 = evolvePath(arcP3, VENOM_ARC_3);

  const flash = interpolate(frame, [BLAST_F + 6, BLAST_F + 12, BLAST_F + 28], [0, 0.45, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const flicker = frame >= BLAST_F ? 0.72 + Math.abs(Math.sin(frame * 1.1)) * 0.28 : 0;

  const badgePop = spring({
    frame: Math.max(0, frame - BLAST_F),
    fps,
    config: { damping: 10, stiffness: 230 },
  });

  return (
    <AbsoluteFill className="overflow-hidden bg-[#060911]">
      <AnimatedImage
        src={staticFile(gifFile)}
        loopBehavior="loop"
        fit="cover"
        style={{ width: "100%", height: "100%", scale: `${zoom}` }}
      />

      {/* Golden Bio-Electric Flash */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundColor: "#FACC15",
          opacity: flash,
          mixBlendMode: "screen",
        }}
      />

      {/* Golden-Blue Bio-Electric Venom Blast via @remotion/paths */}
      <svg
        viewBox="0 0 1080 1920"
        className="pointer-events-none absolute inset-0 h-full w-full"
        style={{
          opacity: flicker,
          filter: "drop-shadow(0 0 18px #FACC15) drop-shadow(0 0 8px #38BDF8)",
        }}
      >
        <path
          d={VENOM_ARC_1}
          fill="none"
          stroke="#FACC15"
          strokeWidth="12"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray={ev1.strokeDasharray}
          strokeDashoffset={ev1.strokeDashoffset}
        />
        <path
          d={VENOM_ARC_2}
          fill="none"
          stroke="#38BDF8"
          strokeWidth="9"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray={ev2.strokeDasharray}
          strokeDashoffset={ev2.strokeDashoffset}
        />
        <path
          d={VENOM_ARC_3}
          fill="none"
          stroke="#FEF08A"
          strokeWidth="8"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray={ev3.strokeDasharray}
          strokeDashoffset={ev3.strokeDashoffset}
        />
      </svg>

      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(6,9,17,0.78) 0%, rgba(6,9,17,0.08) 30%, rgba(6,9,17,0.12) 66%, rgba(6,9,17,0.92) 100%)",
        }}
      />

      {frame >= BLAST_F - 2 ? (
        <>
          <Sequence from={BLAST_F} durationInFrames={12}>
            <Audio src={staticFile(popSfxFile)} volume={0.7} />
          </Sequence>
          <div
            className="pointer-events-none absolute inset-x-0 top-[292px] z-30 flex justify-center px-8"
            style={{
              opacity: badgePop,
              scale: `${interpolate(badgePop, [0, 1], [0.6, 1])}`,
            }}
          >
            <div
              className="flex items-center gap-3 rounded-full border-[4px] border-white bg-[#CA8A04]/95 px-7 py-3"
              style={{
                boxShadow:
                  "0 0 36px rgba(250,204,21,0.9), 0 12px 28px rgba(0,0,0,0.75)",
              }}
            >
              <span className="text-[26px]">⚡</span>
              <span className="font-mono text-[24px] font-black tracking-wider text-white uppercase">
                VENOM BLAST • BIO-ELEKTRIK!
              </span>
            </div>
          </div>
        </>
      ) : null}
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 4: PETUNJUK LABA-LABA BERNOMOR & CLIFFHANGER
// ============================================================================
const NextPartBanner: React.FC<{
  text: string;
  popSfxFile: string;
  duration: number;
}> = ({ text, popSfxFile, duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const trigger = Math.max(150, duration - 210);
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
  const zoom = interpolate(frame, [0, Math.max(1, duration)], [1.01, 1.08], {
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
      <NextPartBanner
        text="LANJUT PART 3 • MASA LALU SANG AYAH"
        popSfxFile={popSfxFile}
        duration={duration}
      />
    </AbsoluteFill>
  );
};

// ============================================================================
// MAIN COMPOSITION: MilesMoralesPart2
// ============================================================================
export const MilesMoralesPart2: React.FC = () => {
  const config = MILES_MORALES_PART2_DATA;
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const currentSec = frame / fps;

  const { scene1, scene2, scene3, scene4 } = config.sceneFrames;
  const FADE_DUR = 14;
  const WIPE_DUR = 14;
  const FADE_S4_DUR = 12;

  const fadeOut = interpolate(
    frame,
    [config.totalFrames - 30, config.totalFrames],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  const sceneBounds = [
    { from: scene1.from, dur: scene1.duration, badge: "1 / 4 • UNDIAN #42", sub: "APARTEMEN PAMAN AARON", title: "GIGITAN LABA-LABA #42!", color: "#EF4444" },
    { from: scene2.from, dur: scene2.duration, badge: "2 / 4 • BROOKLYN", sub: "JEFFERSON • KAMUFLASE", title: "MENGHILANG TAK KASATMATA", color: "#38BDF8" },
    { from: scene3.from, dur: scene3.duration, badge: "3 / 4 • KAMAR GANKE", sub: "BIO-ELEKTRIK • KAPAL LEGO", title: "SENGATAN VENOM BLAST!", color: "#FACC15" },
    { from: scene4.from, dur: scene4.duration, badge: "4 / 4 • CLIFFHANGER", sub: "EKSPERIMEN SAINS • PINTU", title: "AYAH DATANG PENUH AMARAH", color: "#A855F7" },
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
          name="MilesMoralesPart2 VO"
        />

        <TransitionSeries>
          <TransitionSeries.Sequence durationInFrames={scene1.duration + FADE_DUR}>
            <Scene1LotteryBite
              duration={scene1.duration + FADE_DUR}
              gifFile={config.gifs.scene1}
            />
          </TransitionSeries.Sequence>
          <TransitionSeries.Transition
            presentation={fade()}
            timing={linearTiming({ durationInFrames: FADE_DUR })}
          />
          <TransitionSeries.Sequence durationInFrames={scene2.duration + WIPE_DUR}>
            <Scene2Invisibility
              duration={scene2.duration + WIPE_DUR}
              gifFile={config.gifs.scene2}
              popSfxFile={config.popSfxFile}
            />
          </TransitionSeries.Sequence>
          <TransitionSeries.Transition
            presentation={wipe({ direction: "from-right" })}
            timing={linearTiming({ durationInFrames: WIPE_DUR })}
          />
          <TransitionSeries.Sequence durationInFrames={scene3.duration + FADE_S4_DUR}>
            <Scene3VenomBlast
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
        <div className="pointer-events-none absolute inset-x-9 top-[78px] z-30">
          <div className="rounded-[28px] border border-white/25 bg-[#0A1120]/82 px-7 py-5 backdrop-blur-md">
            <div className="mb-2 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span
                  className="rounded-full px-4 py-1 font-mono text-lg font-black tracking-wider text-[#0A0E17] uppercase"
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

        {/* Bottom Kinetic Yellow-White Captions (cleanly spaced, zero word overlap) */}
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
