import React from "react";
import {
  AbsoluteFill,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { Audio } from "@remotion/media";
import { DirectedComicCamera } from "./BlackPantherNamorDoomedKomik2";
import { DoomGreenFireCaption, DoomFooterBar } from "./SecretWars2015Komik2";
import { AVENGERS_DOOMSDAY_IMDB_DATA } from "./data/avengersDoomsdayImdbReview";

const SCENE_BADGES = [
  "📉 IMDb: 6.9–7.1 / 10 • TERENDAH!",
  "⚠️ KRITIK #1: CERITA KEPENUHAN",
  "🎭 KRITIK #2: FAN SERVICE",
  "💥 KRITIK #3: CGI TERLALU RAMAI",
  "🍿 PENONTON: 84% POPCORNMETER",
];

const SceneCritiquePill: React.FC<{ label: string }> = ({ label }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 220 },
  });

  return (
    <div
      className="pointer-events-none absolute inset-x-0 top-[140px] z-30 flex justify-center px-6"
      style={{
        opacity: enter,
        transform: `translateY(${interpolate(enter, [0, 1], [-22, 0])}px) scale(${interpolate(enter, [0, 1], [0.92, 1])})`,
      }}
    >
      <div
        className="rounded-full border-[2px] bg-[#040D08]/88 px-6 py-2.5 backdrop-blur-md"
        style={{
          borderColor: "rgba(190, 242, 100, 0.85)",
          boxShadow: "0 0 24px rgba(34, 197, 94, 0.55), 0 8px 22px rgba(0,0,0,0.85)",
        }}
      >
        <span
          className="font-mono text-[24px] font-black tracking-wider uppercase"
          style={{
            color: "#BEF264",
            textShadow: "0 2px 6px rgba(0,0,0,0.9)",
          }}
        >
          {label}
        </span>
      </div>
    </div>
  );
};

const ImdbRatingScreenshotCard: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: { damping: 14, stiffness: 190 },
  });
  const barDoom = interpolate(frame, [16, 48], [0, 69], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const barIw = interpolate(frame, [20, 52], [0, 84], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      className="pointer-events-none absolute inset-x-0 top-[240px] z-30 flex justify-center px-8"
      style={{
        opacity: enter,
        transform: `translateY(${interpolate(enter, [0, 1], [-24, 0])}px) scale(${interpolate(enter, [0, 1], [0.92, 1])})`,
      }}
    >
      <div
        className="w-full max-w-[920px] rounded-3xl border-[2px] border-[#F5C518]/80 bg-[#121212]/94 p-6 backdrop-blur-md"
        style={{
          boxShadow:
            "0 20px 48px rgba(0,0,0,0.85), 0 0 28px rgba(245,197,24,0.22)",
        }}
      >
        {/* Top Row: Authentic IMDb Header Style */}
        <div className="flex items-center justify-between gap-4 border-b border-white/15 pb-4">
          <div className="flex flex-col gap-1">
            <div className="flex items-center gap-3">
              <span className="rounded-md bg-[#F5C518] px-3 py-1 font-sans text-[24px] font-black tracking-tight text-black">
                IMDb
              </span>
              <span className="font-sans text-[22px] font-bold tracking-wide text-white/80">
                RATING • tt21357150
              </span>
            </div>
            <span className="mt-1 font-sans text-[32px] font-black tracking-tight text-white">
              Avengers: Doomsday (2026)
            </span>
          </div>

          <div className="flex flex-col items-end rounded-2xl bg-white/8 px-5 py-3">
            <div className="flex items-center gap-2">
              <span className="text-[38px] leading-none text-[#F5C518]">★</span>
              <span className="font-sans text-[44px] font-black leading-none text-white">
                6.9
              </span>
              <span className="font-sans text-[26px] font-bold text-white/60">
                /10
              </span>
            </div>
            <span className="mt-1 font-mono text-[18px] font-bold tracking-wider text-white/65 uppercase">
              100K+ VOTES
            </span>
          </div>
        </div>

        {/* Comparison Bars vs Infinity War / Endgame */}
        <div className="mt-4 flex flex-col gap-3">
          <div className="flex items-center gap-3">
            <span className="w-[215px] font-sans text-[20px] font-extrabold text-[#BEF264]">
              Doomsday (2026)
            </span>
            <div className="h-[14px] flex-1 overflow-hidden rounded-full bg-white/12">
              <div
                className="h-full rounded-full"
                style={{
                  width: `${barDoom}%`,
                  background:
                    "linear-gradient(90deg, #F5C518 0%, #EF4444 100%)",
                }}
              />
            </div>
            <span className="w-[62px] text-right font-mono text-[22px] font-black text-[#F5C518]">
              6.9
            </span>
          </div>

          <div className="flex items-center gap-3">
            <span className="w-[215px] font-sans text-[20px] font-bold text-white/80">
              Infinity War / Endgame
            </span>
            <div className="h-[14px] flex-1 overflow-hidden rounded-full bg-white/12">
              <div
                className="h-full rounded-full"
                style={{
                  width: `${barIw}%`,
                  background:
                    "linear-gradient(90deg, #22C55E 0%, #BEF264 100%)",
                }}
              />
            </div>
            <span className="w-[62px] text-right font-mono text-[22px] font-black text-[#4ADE80]">
              8.4
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

const RottenTomatoesSplitCard: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: { damping: 14, stiffness: 190 },
  });

  return (
    <div
      className="pointer-events-none absolute inset-x-0 top-[240px] z-30 flex justify-center px-8"
      style={{
        opacity: enter,
        transform: `translateY(${interpolate(enter, [0, 1], [-24, 0])}px) scale(${interpolate(enter, [0, 1], [0.92, 1])})`,
      }}
    >
      <div
        className="flex w-full max-w-[920px] items-center justify-between gap-4 rounded-3xl border-[2px] border-white/25 bg-[#121212]/94 p-6 backdrop-blur-md"
        style={{ boxShadow: "0 20px 48px rgba(0,0,0,0.85)" }}
      >
        <div className="flex flex-1 flex-col items-center rounded-2xl bg-[#EF4444]/15 px-4 py-4">
          <span className="font-mono text-[18px] font-bold tracking-wider text-red-300 uppercase">
            Tomatometer
          </span>
          <span className="mt-1 font-sans text-[50px] font-black leading-none text-[#EF4444]">
            42%
          </span>
          <span className="mt-1 font-sans text-[18px] font-semibold text-white/70">
            Kritikus (Rotten)
          </span>
        </div>

        <div className="flex flex-1 flex-col items-center rounded-2xl bg-[#F5C518]/15 px-4 py-4">
          <span className="font-mono text-[18px] font-bold tracking-wider text-amber-200 uppercase">
            CinemaScore
          </span>
          <span className="mt-1 font-sans text-[50px] font-black leading-none text-[#F5C518]">
            B
          </span>
          <span className="mt-1 font-sans text-[18px] font-semibold text-white/70">
            Terendah Avengers
          </span>
        </div>

        <div className="flex flex-1 flex-col items-center rounded-2xl bg-[#22C55E]/15 px-4 py-4">
          <span className="font-mono text-[18px] font-bold tracking-wider text-emerald-300 uppercase">
            Popcornmeter
          </span>
          <span className="mt-1 font-sans text-[50px] font-black leading-none text-[#4ADE80]">
            84%
          </span>
          <span className="mt-1 font-sans text-[18px] font-semibold text-white/70">
            Penonton Umum
          </span>
        </div>
      </div>
    </div>
  );
};

export const AvengersDoomsdayImdbReview: React.FC = () => {
  const frame = useCurrentFrame();
  const config = AVENGERS_DOOMSDAY_IMDB_DATA;
  const fadeOut = interpolate(
    frame,
    [config.totalFrames - 18, config.totalFrames],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  return (
    <AbsoluteFill className="bg-black">
      {config.scenes.map((shot, idx) => (
        <Sequence
          key={`${config.id}-shot-${idx}`}
          from={shot.from}
          durationInFrames={shot.duration}
        >
          <DirectedComicCamera shot={shot} />
          <SceneCritiquePill label={SCENE_BADGES[idx] ?? ""} />
          {idx === 0 ? <ImdbRatingScreenshotCard /> : null}
          {idx === 1 ? <RottenTomatoesSplitCard /> : null}
        </Sequence>
      ))}

      <div
        className="pointer-events-none absolute inset-0 z-10"
        style={{
          background:
            "radial-gradient(circle at 50% 50%, rgba(0,0,0,0.34) 0%, rgba(0,0,0,0.08) 45%, rgba(2,12,6,0.56) 100%)",
        }}
      />

      <DoomGreenFireCaption words={config.words} />
      <DoomFooterBar config={config} />

      <Audio
        src={staticFile(config.audioFile)}
        volume={(f) =>
          interpolate(
            f,
            [config.totalFrames - 30, config.totalFrames],
            [1, 0],
            { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
          )
        }
        name={`${config.id} VO`}
      />

      {fadeOut > 0.005 ? (
        <AbsoluteFill
          className="pointer-events-none z-50 bg-black"
          style={{ opacity: fadeOut }}
        />
      ) : null}
    </AbsoluteFill>
  );
};
