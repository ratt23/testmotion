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
import { MAN_CITY_CHELSEA_RECAP_DATA } from "./data/manCityVsChelseaRecapStandings";

// ============================================================================
// SHARED SCOREBOARD COMPONENT
// ============================================================================
const LiveScoreboard: React.FC<{
  mci: number;
  che: number;
  minute: string;
  subLabel: string;
  accentColor: string;
  triggerFrame: number;
  popSfxFile: string;
  pulseKey?: string;
}> = ({
  mci,
  che,
  minute,
  subLabel,
  accentColor,
  triggerFrame,
  popSfxFile,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (frame < triggerFrame - 2) return null;

  const pop = spring({
    frame: Math.max(0, frame - triggerFrame),
    fps,
    config: { damping: 11, stiffness: 210 },
  });

  return (
    <>
      <Sequence from={triggerFrame} durationInFrames={12}>
        <Audio src={staticFile(popSfxFile)} volume={0.65} />
      </Sequence>
      <div
        className="pointer-events-none absolute inset-x-0 top-[292px] z-30 flex justify-center px-8"
        style={{
          opacity: pop,
          scale: `${interpolate(pop, [0, 1], [0.65, 1])}`,
          translate: `0px ${interpolate(pop, [0, 1], [-22, 0])}px`,
        }}
      >
        <div
          className="flex flex-col items-center gap-2 rounded-[28px] border-[4px] border-white/95 bg-[#0A1120]/92 px-8 py-4 backdrop-blur-md"
          style={{
            boxShadow: `0 0 32px ${accentColor}AA, 0 16px 36px rgba(0,0,0,0.8)`,
          }}
        >
          <div className="flex items-center gap-5">
            <span className="rounded-xl bg-[#38BDF8] px-3.5 py-1 font-mono text-[26px] font-black text-[#081222]">
              MCI
            </span>
            <span className="font-mono text-[46px] leading-none font-black text-white">
              {mci} <span className="text-[#FFD700]">-</span> {che}
            </span>
            <span className="rounded-xl bg-[#2563EB] px-3.5 py-1 font-mono text-[26px] font-black text-white">
              CHE
            </span>
            <span className="rounded-full bg-[#FFD700] px-3 py-1 font-mono text-[22px] font-black text-[#0A0E17]">
              {minute}
            </span>
          </div>
          <span
            className="font-mono text-[20px] font-black tracking-wider uppercase"
            style={{ color: accentColor }}
          >
            {subLabel}
          </span>
        </div>
      </div>
    </>
  );
};

// ============================================================================
// SCENE 1: CALLBACK PREVIEW & GOL PEMBUKA CHELSEA
// ============================================================================
const PreviouslyOnBadge: React.FC<{ text: string }> = ({ text }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (frame > 105) return null;

  const pop = spring({
    frame: Math.max(0, frame - 6),
    fps,
    config: { damping: 12, stiffness: 190 },
  });
  const fadeOut = interpolate(frame, [82, 102], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      className="pointer-events-none absolute inset-x-0 top-[298px] z-30 flex justify-center px-8"
      style={{
        opacity: pop * fadeOut,
        scale: `${interpolate(pop, [0, 1], [0.7, 1])}`,
      }}
    >
      <div
        className="flex items-center gap-3 rounded-full border-[4px] border-white bg-[#1D4ED8]/95 px-7 py-3"
        style={{
          boxShadow:
            "0 0 28px rgba(56,189,248,0.85), 0 12px 28px rgba(0,0,0,0.7)",
        }}
      >
        <span className="text-[24px]">⏪</span>
        <span className="font-mono text-[23px] font-black tracking-wider text-white uppercase">
          {text}
        </span>
      </div>
    </div>
  );
};

const Scene1CallbackHook: React.FC<{
  duration: number;
  gifFile: string;
  popSfxFile: string;
}> = ({ duration, gifFile, popSfxFile }) => {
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
      <PreviouslyOnBadge text="LANJUTAN PREVIEW ETIHAD" />
      <LiveScoreboard
        mci={0}
        che={1}
        minute="20'"
        subLabel="⚽ LEVI COLWILL • SKEMA BOLA MATI"
        accentColor="#60A5FA"
        triggerFrame={365}
        popSfxFile={popSfxFile}
      />
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 2: KEBANGKITAN MAN CITY & TEMBOK EMI MARTINEZ
// ============================================================================
const Scene2CitySurge: React.FC<{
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

  const GOAL1_F = 55; // 1-1 (52') Haaland
  const GOAL2_F = 205; // 2-1 (62') Ndiaye
  const SAVE_F = 355; // Emi Martinez Double Save

  const isSecondGoal = frame >= GOAL2_F;
  // Electric sky-blue lightning flash on each Man City goal
  const flash1 = interpolate(frame, [GOAL1_F, GOAL1_F + 4, GOAL1_F + 14], [0, 0.45, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const flash2 = interpolate(frame, [GOAL2_F, GOAL2_F + 4, GOAL2_F + 14], [0, 0.5, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const savePop = spring({
    frame: Math.max(0, frame - SAVE_F),
    fps,
    config: { damping: 10, stiffness: 220 },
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
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundColor: "#38BDF8",
          opacity: Math.max(flash1, flash2),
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

      {!isSecondGoal ? (
        <LiveScoreboard
          mci={1}
          che={1}
          minute="52'"
          subLabel="⚡ HAALAND • GOL KE-69 DI ETIHAD"
          accentColor="#38BDF8"
          triggerFrame={GOAL1_F}
          popSfxFile={popSfxFile}
        />
      ) : (
        <LiveScoreboard
          mci={2}
          che={1}
          minute="62'"
          subLabel="⚡ ILIMAN NDIAYE • CITY BERBALIK UNGGUL"
          accentColor="#38BDF8"
          triggerFrame={GOAL2_F}
          popSfxFile={popSfxFile}
        />
      )}

      {frame >= SAVE_F - 2 ? (
        <>
          <Sequence from={SAVE_F} durationInFrames={12}>
            <Audio src={staticFile(popSfxFile)} volume={0.7} />
          </Sequence>
          <div
            className="pointer-events-none absolute inset-x-0 z-30 flex justify-center px-8"
            style={{
              bottom: 455,
              opacity: savePop,
              scale: `${interpolate(savePop, [0, 1], [0.5, 1])}`,
            }}
          >
            <div
              className="flex items-center gap-3 rounded-full border-[4px] border-white bg-[#1E40AF]/95 px-7 py-3.5"
              style={{
                boxShadow:
                  "0 0 32px rgba(250,204,21,0.75), 0 14px 32px rgba(0,0,0,0.8)",
              }}
            >
              <span className="text-[28px]">🧤</span>
              <span className="font-mono text-[26px] font-black tracking-wide text-[#FFD700] uppercase">
                EMI MARTINEZ: DOUBLE SAVE
              </span>
            </div>
          </div>
        </>
      ) : null}
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 3: COMEBACK TAKTIK ALONSO & DRAMA VAR MENIT 84
// ============================================================================
const Scene3VarDrama: React.FC<{
  duration: number;
  gifFile: string;
  popSfxFile: string;
}> = ({ duration, gifFile, popSfxFile }) => {
  const frame = useCurrentFrame();
  const zoom = interpolate(frame, [0, Math.max(1, duration)], [1.02, 1.09], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const PALMER_F = 115; // 2-3 (78') Cole Palmer
  const VAR_OG_F = 295; // 3-3 (84' OG) VAR Check
  const isVarEqualizer = frame >= VAR_OG_F;
  const varPulse = 0.72 + Math.sin(frame * 0.32) * 0.28;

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
            "linear-gradient(180deg, rgba(6,9,17,0.78) 0%, rgba(88,28,135,0.12) 32%, rgba(88,28,135,0.14) 66%, rgba(6,9,17,0.92) 100%)",
        }}
      />

      {/* Purple-Gold VAR CHECK Monitor Frame */}
      <div
        className="pointer-events-none absolute inset-x-7 top-[465px] bottom-[445px] z-20 rounded-[28px] border-[4px] border-[#FFD700]/85"
        style={{
          boxShadow:
            "inset 0 0 40px rgba(168,85,247,0.45), 0 0 36px rgba(168,85,247,0.55)",
          opacity: interpolate(frame, [85, 110], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        <div
          className="absolute -top-5 left-6 flex items-center gap-2.5 rounded-full border-2 border-[#FFD700] bg-[#581C87] px-5 py-1.5"
          style={{ boxShadow: "0 0 20px rgba(168,85,247,0.9)" }}
        >
          <span
            className="h-3.5 w-3.5 rounded-full bg-[#F43F5E]"
            style={{ opacity: varPulse }}
          />
          <span className="font-mono text-[20px] font-black tracking-widest text-[#FFD700] uppercase">
            {isVarEqualizer ? "VAR CHECK • GOAL STANDS (OG)" : "VAR CHECK • PALMER GOAL"}
          </span>
        </div>
      </div>

      {!isVarEqualizer ? (
        <LiveScoreboard
          mci={2}
          che={3}
          minute="78'"
          subLabel="🔥 ROGERS & PALMER • CHELSEA COMEBACK!"
          accentColor="#A855F7"
          triggerFrame={PALMER_F}
          popSfxFile={popSfxFile}
        />
      ) : (
        <LiveScoreboard
          mci={3}
          che={3}
          minute="84' OG"
          subLabel="📺 DRAMA VAR • BENTURAN MARTINEZ-COLWILL"
          accentColor="#FFD700"
          triggerFrame={VAR_OG_F}
          popSfxFile={popSfxFile}
        />
      )}
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 4: DAMPAK KLASEMEN LIGA INGGRIS & POLLING VAR
// ============================================================================
const Scene4StandingsOutro: React.FC<{
  duration: number;
  gifFile: string;
  popSfxFile: string;
}> = ({ duration, gifFile, popSfxFile }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const zoom = interpolate(frame, [0, Math.max(1, duration)], [1, 1.07], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const CARD_F = 18;
  const POLL_F = Math.max(240, duration - 240);

  const cardPop = spring({
    frame: Math.max(0, frame - CARD_F),
    fps,
    config: { damping: 12, stiffness: 185 },
  });
  const pollPop = spring({
    frame: Math.max(0, frame - POLL_F),
    fps,
    config: { mass: 0.8, damping: 10 },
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
            "linear-gradient(180deg, rgba(6,9,17,0.78) 0%, rgba(6,9,17,0.08) 32%, rgba(6,9,17,0.14) 64%, rgba(6,9,17,0.92) 100%)",
        }}
      />

      {/* StandingsImpactCard at top below header */}
      <Sequence from={CARD_F} durationInFrames={12}>
        <Audio src={staticFile(popSfxFile)} volume={0.6} />
      </Sequence>
      <div
        className="pointer-events-none absolute inset-x-0 top-[292px] z-30 flex justify-center px-8"
        style={{
          opacity: cardPop,
          scale: `${interpolate(cardPop, [0, 1], [0.75, 1])}`,
        }}
      >
        <div
          className="flex w-full max-w-[940px] flex-col gap-2.5 rounded-[26px] border-[3px] border-white/80 bg-[#0A1120]/90 px-6 py-4 backdrop-blur-md"
          style={{ boxShadow: "0 18px 40px rgba(0,0,0,0.75)" }}
        >
          <div className="flex items-center justify-between rounded-2xl bg-[#38BDF8]/18 px-4 py-2.5">
            <span className="font-mono text-[23px] font-black text-[#38BDF8]">
              #2 MAN CITY
            </span>
            <span className="font-mono text-[22px] font-black text-[#FCA5A5]">
              1 WIN IN 6 LAGA
            </span>
          </div>
          <div className="flex items-center justify-between rounded-2xl bg-[#2563EB]/25 px-4 py-2.5">
            <span className="font-mono text-[23px] font-black text-[#60A5FA]">
              #7 CHELSEA
            </span>
            <span className="font-mono text-[22px] font-black text-[#86EFAC]">
              23 PTS (+1)
            </span>
          </div>
        </div>
      </div>

      {/* Polling Widget: GOL SAH vs PELANGGARAN safely above subtitles */}
      {frame >= POLL_F - 2 ? (
        <>
          <Sequence from={POLL_F} durationInFrames={12}>
            <Audio src={staticFile(popSfxFile)} volume={0.7} />
          </Sequence>
          <div
            className="pointer-events-none absolute inset-x-0 z-30 flex justify-center px-8"
            style={{
              bottom: 455,
              opacity: pollPop,
              scale: `${interpolate(pollPop, [0, 1], [0.45, 1])}`,
            }}
          >
            <div
              className="w-full max-w-[930px] rounded-[30px] border-[5px] border-white bg-[#0F172A]/95 px-6 py-4"
              style={{
                boxShadow:
                  "0 0 36px rgba(250,204,21,0.55), 0 18px 45px rgba(0,0,0,0.85)",
              }}
            >
              <div className="mb-3 text-center font-mono text-[22px] font-black tracking-wider text-[#FFD700] uppercase">
                GOL KE-3 MAN CITY MENURUT KALIAN?
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="rounded-2xl bg-[#16A34A] py-3 text-center font-mono text-[26px] font-black text-white">
                  ✅ GOL SAH
                </div>
                <div className="rounded-2xl bg-[#DC2626] py-3 text-center font-mono text-[26px] font-black text-white">
                  🚩 PELANGGARAN
                </div>
              </div>
            </div>
          </div>
        </>
      ) : null}
    </AbsoluteFill>
  );
};

// ============================================================================
// MAIN COMPOSITION: ManCityVsChelseaRecapStandings
// ============================================================================
export const ManCityVsChelseaRecapStandings: React.FC = () => {
  const config = MAN_CITY_CHELSEA_RECAP_DATA;
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const currentSec = frame / fps;

  const { scene1, scene2, scene3, scene4 } = config.sceneFrames;
  const FADE_DUR = 12;
  const WIPE_DUR = 14;
  const FADE_S4_DUR = 12;

  const fadeOut = interpolate(
    frame,
    [config.totalFrames - 28, config.totalFrames],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  const sceneBounds = [
    { from: scene1.from, dur: scene1.duration, badge: "1 / 4 • ETIHAD RECAP", sub: "SKOR GILA 3-3", title: "CHELSEA UNGGUL DULUAN!", color: "#3B82F6" },
    { from: scene2.from, dur: scene2.duration, badge: "2 / 4 • BABAK KEDUA", sub: "HAALAND #69 • MARTINEZ", title: "CITY MELEDAK, KIPER HEROIK", color: "#38BDF8" },
    { from: scene3.from, dur: scene3.duration, badge: "3 / 4 • DRAMA VAR 84'", sub: "ALONSO COMEBACK • OG", title: "KONTROVERSI GOL PENYAMA!", color: "#A855F7" },
    { from: scene4.from, dur: scene4.duration, badge: "4 / 4 • KLASEMEN EPL", sub: "CITY TERTAHAN • CHELSEA +1", title: "SAH ATAU PELANGGARAN?", color: "#F59E0B" },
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
              [config.totalFrames - 32, config.totalFrames - 4],
              [1, 0],
              { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
            )
          }
          name="ManCityVsChelseaRecapStandings VO"
        />

        <TransitionSeries>
          <TransitionSeries.Sequence durationInFrames={scene1.duration + FADE_DUR}>
            <Scene1CallbackHook
              duration={scene1.duration + FADE_DUR}
              gifFile={config.gifs.scene1}
              popSfxFile={config.popSfxFile}
            />
          </TransitionSeries.Sequence>
          <TransitionSeries.Transition
            presentation={fade()}
            timing={linearTiming({ durationInFrames: FADE_DUR })}
          />
          <TransitionSeries.Sequence durationInFrames={scene2.duration + WIPE_DUR}>
            <Scene2CitySurge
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
            <Scene3VarDrama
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
            <Scene4StandingsOutro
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
