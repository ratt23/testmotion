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
import { SpiderWebCaption } from "./MidnightSpiderManKomik2";
import { TOBEY_DEBATE_DATA } from "./data/tobeyDocDoomsdayDebate";

// ============================================================================
// SCENE 1: <DebateHookBadge text="TOBEY ASLI vs VARIAN?"/>
// ============================================================================
const DebateHookBadge: React.FC<{ text: string }> = ({ text }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({
    frame,
    fps,
    config: { damping: 12, stiffness: 210 },
  });

  return (
    <div
      className="pointer-events-none absolute inset-x-0 top-[145px] z-30 flex justify-center px-6"
      style={{
        opacity: enter,
        transform: `translateY(${interpolate(enter, [0, 1], [-28, 0])}px) scale(${interpolate(enter, [0, 1], [0.88, 1])})`,
      }}
    >
      <div
        className="rounded-full border-[3px] bg-[#0B0F1A]/90 px-8 py-3.5 backdrop-blur-md"
        style={{
          borderColor: "#EF4444",
          boxShadow:
            "0 0 28px rgba(239, 68, 68, 0.65), 0 0 18px rgba(56, 189, 248, 0.45), 0 12px 28px rgba(0,0,0,0.85)",
        }}
      >
        <span
          className="font-mono text-[30px] font-black tracking-wider text-white uppercase"
          style={{ textShadow: "0 3px 8px rgba(0,0,0,0.95)" }}
        >
          🕸️ {text}
        </span>
      </div>
    </div>
  );
};

// ============================================================================
// SCENE 2: <ComicTieCard issue="ASM #682–687" label="DEFLECTION FIELD • DOC OCK"/>
// ============================================================================
const ComicTieCard: React.FC<{ issue: string; label: string }> = ({
  issue,
  label,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 200 },
  });

  return (
    <div
      className="pointer-events-none absolute inset-x-0 top-[140px] z-30 flex justify-center px-6"
      style={{
        opacity: enter,
        transform: `translateY(${interpolate(enter, [0, 1], [-26, 0])}px) scale(${interpolate(enter, [0, 1], [0.92, 1])})`,
      }}
    >
      <div
        className="flex flex-col items-center gap-1.5 rounded-2xl border-[2px] border-[#38BDF8]/85 bg-[#08121E]/92 px-8 py-3.5 backdrop-blur-md"
        style={{
          boxShadow:
            "0 0 28px rgba(56, 189, 248, 0.48), 0 14px 32px rgba(0,0,0,0.85)",
        }}
      >
        <span className="rounded-full bg-[#38BDF8] px-4 py-0.5 font-mono text-[18px] font-black tracking-widest text-[#04101C] uppercase">
          {issue}
        </span>
        <span className="font-mono text-[23px] font-black tracking-wider text-white uppercase">
          {label}
        </span>
      </div>
    </div>
  );
};

// ============================================================================
// SCENE 3: PURPLE-BLUE MAGNETIC ENERGY WIPE + FLASH
// ============================================================================
const MagneticWipeOverlay: React.FC = () => {
  const frame = useCurrentFrame();
  // Fast wipe left -> right over first 14 frames @ 30fps
  const p = interpolate(frame, [0, 14], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const op = interpolate(frame, [0, 3, 10, 15], [0.95, 0.85, 0.45, 0], {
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
          "linear-gradient(110deg, rgba(88,28,135,0) 0%, #9333EA 35%, #38BDF8 55%, #FFFFFF 65%, rgba(56,189,248,0) 100%)",
        transform: `translateX(${interpolate(p, [0, 1], [-110, 110])}%)`,
      }}
    />
  );
};

// ============================================================================
// SCENE 4: <DebateSplitBanner left="TIM TOBEY ASLI" right="TIM VARIAN 1127"/>
// ============================================================================
const DebateSplitBanner: React.FC<{ left: string; right: string }> = ({
  left,
  right,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: { damping: 12, stiffness: 185 },
  });

  return (
    <div
      className="pointer-events-none absolute inset-x-8 bottom-[260px] z-30 flex justify-center"
      style={{
        opacity: enter,
        transform: `translateY(${interpolate(enter, [0, 1], [36, 0])}px) scale(${interpolate(enter, [0, 1], [0.92, 1])})`,
      }}
    >
      <div
        className="flex w-full max-w-[960px] items-stretch overflow-hidden rounded-full border-[3px] border-white/80 bg-[#080B14]/90 shadow-2xl backdrop-blur-md"
        style={{
          boxShadow:
            "0 0 32px rgba(239,68,68,0.45), 0 0 32px rgba(56,189,248,0.45), 0 16px 36px rgba(0,0,0,0.88)",
        }}
      >
        <div
          className="flex flex-1 items-center justify-center py-4"
          style={{
            background: "linear-gradient(90deg, #991B1B 0%, #EF4444 100%)",
          }}
        >
          <span className="font-mono text-[24px] font-black tracking-wider text-white uppercase">
            🕷️ {left}
          </span>
        </div>

        <div className="flex w-[64px] shrink-0 items-center justify-center bg-[#090D16]">
          <span className="font-mono text-[22px] font-black text-[#FACC15]">
            VS
          </span>
        </div>

        <div
          className="flex flex-1 items-center justify-center py-4"
          style={{
            background: "linear-gradient(90deg, #0284C7 0%, #38BDF8 100%)",
          }}
        >
          <span className="font-mono text-[24px] font-black tracking-wider text-white uppercase">
            {right} 🌐
          </span>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// MAIN COMPOSITION
// ============================================================================
export const TobeyDocDoomsdayDebate: React.FC = () => {
  const frame = useCurrentFrame();
  const config = TOBEY_DEBATE_DATA;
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

          {idx === 0 ? <DebateHookBadge text="TOBEY ASLI vs VARIAN?" /> : null}
          {idx === 1 ? (
            <ComicTieCard
              issue="ASM #682–687"
              label="DEFLECTION FIELD • DOC OCK"
            />
          ) : null}
          {idx === 2 ? (
            <>
              <MagneticWipeOverlay />
              <ComicTieCard
                issue="TIME RUNS OUT #24–33"
                label="BOM ANTIMATERI • INCURSION"
              />
            </>
          ) : null}
          {idx === 3 ? (
            <>
              <ComicTieCard
                issue="THE WEEKLY BUGLE"
                label="EARTH-1127 vs TOBEY 2002"
              />
              <DebateSplitBanner
                left="TIM TOBEY ASLI"
                right="TIM VARIAN 1127"
              />
            </>
          ) : null}
        </Sequence>
      ))}

      {/* Subtle Vignette for Spider-Web Caption Pop */}
      <div
        className="pointer-events-none absolute inset-0 z-10"
        style={{
          background:
            "radial-gradient(circle at 50% 50%, rgba(0,0,0,0.34) 0%, rgba(0,0,0,0.06) 44%, rgba(0,0,0,0.52) 100%)",
        }}
      />

      {/* SPIDER-WEB KINETIC CAPTION */}
      <SpiderWebCaption words={config.words} />

      {/* PURE VO (NO BGM) */}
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
