import React from "react";
import {
  AbsoluteFill,
  AnimatedImage,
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
import { MILES_MORALES_PART3_DATA } from "./data/milesMoralesPart3";

// ============================================================================
// SCENE 1: PENGAKUAN JEFFERSON DI BANGKU TAMAN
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

const Scene1ParkBenchConfession: React.FC<{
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
      <PartBadge text="PART 3 • RAHASIA KELUARGA" />
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 2: PESAN PUKUL 1 DINI HARI & MENEMPEL DI LANGIT-LANGIT
// ============================================================================
const TextMessageAlert: React.FC<{ time: string; popSfxFile: string }> = ({
  time,
  popSfxFile,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const trigger = 16;
  const endFade = 235;
  if (frame < trigger - 2 || frame > endFade + 20) return null;

  const pop = spring({
    frame: Math.max(0, frame - trigger),
    fps,
    config: { damping: 11, stiffness: 200 },
  });
  const fadeOut = interpolate(frame, [endFade, endFade + 18], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <>
      <Sequence from={trigger} durationInFrames={12}>
        <Audio src={staticFile(popSfxFile)} volume={0.65} />
      </Sequence>
      <div
        className="pointer-events-none absolute inset-x-0 top-[290px] z-30 flex justify-center px-9"
        style={{
          opacity: pop * fadeOut,
          scale: `${interpolate(pop, [0, 1], [0.72, 1])}`,
          translate: `0px ${interpolate(pop, [0, 1], [-24, 0])}px`,
        }}
      >
        <div
          className="w-full max-w-[920px] rounded-[28px] border-[3px] border-[#38BDF8]/80 bg-[#0B172A]/92 px-6 py-4 backdrop-blur-md"
          style={{
            boxShadow:
              "0 0 32px rgba(56,189,248,0.55), 0 18px 40px rgba(0,0,0,0.8)",
          }}
        >
          <div className="mb-1.5 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#2563EB] text-[18px]">
                💬
              </span>
              <span className="font-mono text-[21px] font-black tracking-wider text-[#7DD3FC] uppercase">
                GANKE LEE
              </span>
            </div>
            <span className="rounded-full bg-[#1E3A8A] px-3.5 py-1 font-mono text-[19px] font-black text-[#FFD700]">
              {time}
            </span>
          </div>
          <p className="text-[24px] leading-snug font-bold text-white">
            &ldquo;Lo bukan mutan, Miles! Cek artikel Ben Urich ini — kekuatan lo persis kayak Spider-Man!&rdquo;
          </p>
        </div>
      </div>
    </>
  );
};

const Scene2CeilingStick: React.FC<{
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
            "linear-gradient(180deg, rgba(6,12,28,0.78) 0%, rgba(15,23,66,0.14) 32%, rgba(15,23,66,0.12) 66%, rgba(6,9,17,0.92) 100%)",
        }}
      />
      <TextMessageAlert time="01:00 AM" popSfxFile={popSfxFile} />
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 3: APARTEMEN KOSONG PAMAN AARON
// ============================================================================
const Scene3EmptyApartment: React.FC<{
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

  const TAG_F = 240;
  const tagPop = spring({
    frame: Math.max(0, frame - TAG_F),
    fps,
    config: { damping: 12, stiffness: 195 },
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
            "linear-gradient(180deg, rgba(6,9,17,0.76) 0%, rgba(120,53,15,0.08) 32%, rgba(6,9,17,0.12) 66%, rgba(6,9,17,0.92) 100%)",
        }}
      />

      {frame >= TAG_F - 2 ? (
        <>
          <Sequence from={TAG_F} durationInFrames={12}>
            <Audio src={staticFile(popSfxFile)} volume={0.65} />
          </Sequence>
          <div
            className="pointer-events-none absolute inset-x-0 top-[292px] z-30 flex justify-center px-8"
            style={{
              opacity: tagPop,
              scale: `${interpolate(tagPop, [0, 1], [0.7, 1])}`,
            }}
          >
            <div
              className="flex items-center gap-3 rounded-full border-[3px] border-[#F59E0B] bg-[#1C1917]/92 px-7 py-3"
              style={{
                boxShadow:
                  "0 0 28px rgba(245,158,11,0.75), 0 14px 30px rgba(0,0,0,0.8)",
              }}
            >
              <span className="text-[24px]">🚪</span>
              <span className="font-mono text-[22px] font-black tracking-wider text-[#FDE68A] uppercase">
                APARTEMEN KOSONG • AARON HILANG
              </span>
            </div>
          </div>
        </>
      ) : null}
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 4: MENEROBOS GARIS POLISI MENUJU GEDUNG TERBAKAR
// ============================================================================
const NextPartBanner: React.FC<{
  text: string;
  popSfxFile: string;
  duration: number;
}> = ({ text, popSfxFile, duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const trigger = Math.max(150, duration - 190);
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
          className="w-full max-w-[940px] rounded-[32px] border-[6px] border-white bg-[#EA580C] px-8 py-5 text-center"
          style={{
            boxShadow:
              "0 0 42px rgba(249,115,22,0.9), 0 14px 0 rgba(10,14,23,0.5), 0 24px 50px rgba(0,0,0,0.8)",
          }}
        >
          <span className="font-mono text-[28px] leading-tight font-black tracking-wide text-[#FEF08A] uppercase">
            {text}
          </span>
        </div>
      </div>
    </>
  );
};

const Scene4LeapToFire: React.FC<{
  duration: number;
  gifFile: string;
  popSfxFile: string;
}> = ({ duration, gifFile, popSfxFile }) => {
  const frame = useCurrentFrame();
  // Vertical upward camera motion following Miles's leap toward the burning rooftop
  const zoom = interpolate(frame, [0, Math.max(1, duration)], [1.06, 1.13], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const panY = interpolate(frame, [0, Math.max(1, duration)], [-28, 38], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Subtle flashing red & blue emergency siren glow
  const sirenRed = Math.max(0, Math.sin(frame * 0.45)) * 0.14;
  const sirenBlue = Math.max(0, -Math.sin(frame * 0.45)) * 0.14;

  return (
    <AbsoluteFill className="overflow-hidden bg-[#060911]">
      <AnimatedImage
        src={staticFile(gifFile)}
        loopBehavior="loop"
        fit="cover"
        style={{
          width: "100%",
          height: "100%",
          scale: `${zoom}`,
          translate: `0px ${panY}px`,
        }}
      />
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background: `radial-gradient(circle at 18% 42%, rgba(239,68,68,${sirenRed}) 0%, transparent 55%), radial-gradient(circle at 82% 42%, rgba(59,130,246,${sirenBlue}) 0%, transparent 55%)`,
          mixBlendMode: "screen",
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(6,9,17,0.76) 0%, rgba(6,9,17,0.08) 30%, rgba(6,9,17,0.12) 66%, rgba(6,9,17,0.92) 100%)",
        }}
      />
      <NextPartBanner
        text="LANJUT PART 4 • AKSI PENYELAMATAN PERTAMA"
        popSfxFile={popSfxFile}
        duration={duration}
      />
    </AbsoluteFill>
  );
};

// ============================================================================
// MAIN COMPOSITION: MilesMoralesPart3
// ============================================================================
export const MilesMoralesPart3: React.FC = () => {
  const config = MILES_MORALES_PART3_DATA;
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
    { from: scene1.from, dur: scene1.duration, badge: "1 / 4 • BANGKU TAMAN", sub: "PENGAKUAN JEFFERSON", title: "MASA LALU KELAM SANG AYAH", color: "#EF4444" },
    { from: scene2.from, dur: scene2.duration, badge: "2 / 4 • 01:00 AM", sub: "PESAN GANKE • SPIDER-MAN", title: "MENEMPEL DI LANGIT-LANGIT!", color: "#38BDF8" },
    { from: scene3.from, dur: scene3.duration, badge: "3 / 4 • MISTERI", sub: "APARTEMEN PAMAN AARON", title: "HILANG TANPA JEJAK!", color: "#F59E0B" },
    { from: scene4.from, dur: scene4.duration, badge: "4 / 4 • AKSI HEROIK", sub: "GEDUNG TERBAKAR • BROOKLYN", title: "LOMPATAN PERTAMA MILES!", color: "#F97316" },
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
          name="MilesMoralesPart3 VO"
        />

        <TransitionSeries>
          <TransitionSeries.Sequence durationInFrames={scene1.duration + FADE_DUR}>
            <Scene1ParkBenchConfession
              duration={scene1.duration + FADE_DUR}
              gifFile={config.gifs.scene1}
            />
          </TransitionSeries.Sequence>
          <TransitionSeries.Transition
            presentation={fade()}
            timing={linearTiming({ durationInFrames: FADE_DUR })}
          />
          <TransitionSeries.Sequence durationInFrames={scene2.duration + WIPE_DUR}>
            <Scene2CeilingStick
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
            <Scene3EmptyApartment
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
            <Scene4LeapToFire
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
