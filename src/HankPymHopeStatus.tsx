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
import { AntMarchCaption } from "./AntManSpongeCakeKomik2";
import { HANK_PYM_HOPE_DATA } from "./data/hankPymHopeStatus";

// ============================================================================
// SCENE 1: <StatusBadge text="WHERE ARE HANK & HOPE?"/>
// ============================================================================
const StatusBadge: React.FC<{ text: string }> = ({ text }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({
    frame,
    fps,
    config: { damping: 12, stiffness: 205 },
  });

  return (
    <div
      className="pointer-events-none absolute inset-x-0 top-[145px] z-30 flex justify-center px-6"
      style={{
        opacity: enter,
        transform: `translateY(${interpolate(enter, [0, 1], [-24, 0])}px) scale(${interpolate(enter, [0, 1], [0.9, 1])})`,
      }}
    >
      <div
        className="rounded-full border-[2.5px] border-[#FACC15] bg-[#140A06]/90 px-8 py-3 backdrop-blur-md"
        style={{
          boxShadow:
            "0 0 28px rgba(250,204,21,0.52), 0 12px 26px rgba(0,0,0,0.85)",
        }}
      >
        <span className="font-mono text-[27px] font-black tracking-wider text-[#FEF08A] uppercase">
          🐜 {text}
        </span>
      </div>
    </div>
  );
};

// ============================================================================
// SCENE 2: <InfoCard sub="Hiatus 2024 & Mundur Bertahap" title="STATUS PEMERAN"/>
// ============================================================================
const InfoCard: React.FC<{ title: string; sub: string }> = ({ title, sub }) => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [0, 12], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      className="pointer-events-none absolute inset-x-0 top-[140px] z-30 flex justify-center px-6"
      style={{ opacity }}
    >
      <div
        className="flex flex-col items-center gap-1 rounded-2xl border-[2px] border-white/35 bg-[#0F172A]/90 px-8 py-4 backdrop-blur-md"
        style={{ boxShadow: "0 16px 36px rgba(0,0,0,0.85)" }}
      >
        <span className="font-mono text-[20px] font-bold tracking-widest text-[#FACC15] uppercase">
          {title}
        </span>
        <span className="font-sans text-[28px] font-black tracking-tight text-white">
          {sub}
        </span>
      </div>
    </div>
  );
};

// ============================================================================
// SCENE 3: WARM WIPE + <TimelineTag text="MCU: PENSIUN SETELAH QUANTUMANIA"/>
// ============================================================================
const WarmWipeOverlay: React.FC = () => {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [0, 13], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const op = interpolate(frame, [0, 4, 13], [0.85, 0.55, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  if (op <= 0.01) return null;

  return (
    <AbsoluteFill
      className="pointer-events-none z-20"
      style={{
        opacity: op,
        background:
          "linear-gradient(90deg, rgba(245,158,11,0) 0%, #F59E0B 45%, #FEF08A 60%, rgba(245,158,11,0) 100%)",
        transform: `translateX(${interpolate(p, [0, 1], [-110, 110])}%)`,
      }}
    />
  );
};

const TimelineTag: React.FC<{ text: string }> = ({ text }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 200 },
  });

  return (
    <div
      className="pointer-events-none absolute inset-x-0 top-[145px] z-30 flex justify-center px-6"
      style={{
        opacity: enter,
        transform: `translateX(${interpolate(enter, [0, 1], [-36, 0])}px)`,
      }}
    >
      <div
        className="rounded-full border-[2px] border-[#F59E0B] bg-[#1A1004]/90 px-7 py-2.5 backdrop-blur-md"
        style={{ boxShadow: "0 0 24px rgba(245,158,11,0.45)" }}
      >
        <span className="font-mono text-[22px] font-black tracking-wider text-[#FDE68A] uppercase">
          {text}
        </span>
      </div>
    </div>
  );
};

// ============================================================================
// SCENE 4: <ComicTag color="crimson" issue="RAGE OF ULTRON"/>
// ============================================================================
const ComicTag: React.FC<{ issue: string }> = ({ issue }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({
    frame,
    fps,
    config: { damping: 12, stiffness: 240 },
  });

  return (
    <div
      className="pointer-events-none absolute inset-x-0 top-[145px] z-30 flex justify-center px-6"
      style={{
        opacity: enter,
        transform: `scale(${interpolate(enter, [0, 1], [1.22, 1])})`,
      }}
    >
      <div
        className="rounded-xl border-[2.5px] border-[#EF4444] bg-[#220606]/92 px-8 py-3 backdrop-blur-md"
        style={{
          boxShadow:
            "0 0 32px rgba(239,68,68,0.72), 0 12px 26px rgba(0,0,0,0.88)",
        }}
      >
        <span className="font-mono text-[26px] font-black tracking-widest text-[#FCA5A5] uppercase">
          🤖 {issue}
        </span>
      </div>
    </div>
  );
};

// ============================================================================
// SCENE 5: <EndQuestionBanner text="PENSIUN TENANG vs TAMPIL LAGI?"/>
// ============================================================================
const EndQuestionBanner: React.FC<{ text: string }> = ({ text }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({
    frame: Math.max(0, frame - 6),
    fps,
    config: { damping: 12, stiffness: 185 },
  });

  return (
    <div
      className="pointer-events-none absolute inset-x-8 bottom-[260px] z-30 flex justify-center"
      style={{
        opacity: enter,
        transform: `translateY(${interpolate(enter, [0, 1], [32, 0])}px) scale(${interpolate(enter, [0, 1], [0.92, 1])})`,
      }}
    >
      <div
        className="w-full max-w-[940px] rounded-full border-[2.5px] border-[#FACC15] bg-[#140A04]/92 px-8 py-4 text-center backdrop-blur-md"
        style={{
          boxShadow:
            "0 0 30px rgba(250,204,21,0.55), 0 14px 32px rgba(0,0,0,0.88)",
        }}
      >
        <span className="font-mono text-[25px] font-black tracking-wider text-[#FEF08A] uppercase">
          💬 {text}
        </span>
      </div>
    </div>
  );
};

// ============================================================================
// MAIN COMPOSITION
// ============================================================================
export const HankPymHopeStatus: React.FC = () => {
  const frame = useCurrentFrame();
  const config = HANK_PYM_HOPE_DATA;
  const fadeOut = interpolate(
    frame,
    [config.totalFrames - 12, config.totalFrames],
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

          {idx === 0 ? <StatusBadge text="WHERE ARE HANK & HOPE?" /> : null}
          {idx === 1 ? (
            <InfoCard
              title="STATUS PEMERAN"
              sub="Hiatus 2024 & Mundur Bertahap"
            />
          ) : null}
          {idx === 2 ? (
            <>
              <WarmWipeOverlay />
              <TimelineTag text="MCU: PENSIUN SETELAH QUANTUMANIA" />
            </>
          ) : null}
          {idx === 3 ? <ComicTag issue="RAGE OF ULTRON" /> : null}
          {idx === 4 ? (
            <>
              <TimelineTag text="NADIA VAN DYNE • UNSTOPPABLE WASP" />
              <EndQuestionBanner text="PENSIUN TENANG vs TAMPIL LAGI?" />
            </>
          ) : null}
        </Sequence>
      ))}

      <div
        className="pointer-events-none absolute inset-0 z-10"
        style={{
          background:
            "radial-gradient(circle at 50% 50%, rgba(0,0,0,0.34) 0%, rgba(0,0,0,0.06) 44%, rgba(16,8,4,0.52) 100%)",
        }}
      />

      <AntMarchCaption words={config.words} />

      <Audio
        src={staticFile(config.audioFile)}
        volume={(f) =>
          interpolate(
            f,
            [config.totalFrames - 18, config.totalFrames],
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
