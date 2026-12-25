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
import { DoomGreenFireCaption } from "./SecretWars2015Komik2";
import { DOOMSDAY_EARTH1438_DATA } from "./data/doomsdayEarth1438Sector40";

// ============================================================================
// SCENE 1: <RadarBadge text="EARTH-1438 // SECTOR 40"/> + SUBTLE RADAR HUD
// ============================================================================
const RadarBadge: React.FC<{ text: string }> = ({ text }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({
    frame,
    fps,
    config: { damping: 12, stiffness: 200 },
  });
  const blink = 0.72 + 0.28 * Math.sin(frame * 0.42);
  const dotOpacity = frame % 16 < 10 ? 1 : 0.2;

  return (
    <div
      className="pointer-events-none absolute inset-x-0 top-[145px] z-30 flex flex-col items-center gap-3 px-6"
      style={{
        opacity: enter,
        transform: `translateY(${interpolate(enter, [0, 1], [-28, 0])}px) scale(${interpolate(enter, [0, 1], [0.9, 1])})`,
      }}
    >
      <div
        className="flex items-center gap-3 rounded-lg border-[2.5px] border-[#34D399] bg-[#041410]/90 px-7 py-3 backdrop-blur-md"
        style={{
          boxShadow:
            "0 0 28px rgba(52,211,153,0.45), 0 12px 28px rgba(0,0,0,0.85)",
          opacity: blink,
        }}
      >
        <span
          className="inline-block h-3.5 w-3.5 rounded-full bg-[#34D399]"
          style={{
            opacity: dotOpacity,
            boxShadow: "0 0 12px #34D399",
          }}
        />
        <span className="font-mono text-[27px] font-black tracking-[0.14em] text-[#A7F3D0] uppercase">
          {text}
        </span>
      </div>
      <div className="font-mono text-[16px] font-bold tracking-[0.26em] text-[#6EE7B7]/85 uppercase">
        SIGNAL LOCKED • PILOTING LOG
      </div>
    </div>
  );
};

const SubtleRadarRings: React.FC = () => {
  const frame = useCurrentFrame();
  const angle = (frame * 3.2) % 360;
  const opacity = interpolate(frame, [0, 15], [0, 0.42], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      className="pointer-events-none z-10 flex items-center justify-center"
      style={{ opacity }}
    >
      <svg width={820} height={820} viewBox="-410 -410 820 820">
        <circle
          r={160}
          fill="none"
          stroke="#34D399"
          strokeWidth={1.5}
          strokeOpacity={0.35}
          strokeDasharray="6 8"
        />
        <circle
          r={270}
          fill="none"
          stroke="#34D399"
          strokeWidth={1.5}
          strokeOpacity={0.28}
        />
        <circle
          r={380}
          fill="none"
          stroke="#34D399"
          strokeWidth={2}
          strokeOpacity={0.22}
          strokeDasharray="16 12"
        />
        <line x1={-390} y1={0} x2={390} y2={0} stroke="#34D399" strokeWidth={1} strokeOpacity={0.2} />
        <line x1={0} y1={-390} x2={0} y2={390} stroke="#34D399" strokeWidth={1} strokeOpacity={0.2} />
        <g transform={`rotate(${angle})`}>
          <line x1={0} y1={0} x2={0} y2={-380} stroke="#6EE7B7" strokeWidth={2.5} strokeOpacity={0.75} />
          <path d="M 0 0 L 0 -380 A 380 380 0 0 1 130 -357 Z" fill="#10B981" fillOpacity={0.12} />
        </g>
      </svg>
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 2: 3 PARALLEL CARDS (616, 10005, 1127) -> SLIDE & HIGHLIGHT 1438
// ============================================================================
const EARTH_CARDS = [
  { code: "616", label: "MCU UTAMA", target: false },
  { code: "10005", label: "X-MEN", target: false },
  { code: "1127", label: "CABANG DEBAT", target: false },
  { code: "1438", label: "SEKTOR 40", target: true },
];

const EarthComparisonOverlay: React.FC<{ duration: number }> = ({ duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const shiftStart = Math.round(duration * 0.28);
  const shiftEnd = Math.round(duration * 0.56);
  const slideX = interpolate(frame, [shiftStart, shiftEnd], [0, -270], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const focusProgress = interpolate(frame, [shiftStart, shiftEnd], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const enter = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 185 },
  });

  return (
    <div
      className="pointer-events-none absolute inset-x-0 top-[145px] z-30 flex flex-col items-center gap-4 overflow-hidden px-4"
      style={{ opacity: enter }}
    >
      <div className="rounded-full border border-[#34D399]/60 bg-[#041410]/85 px-5 py-1.5 backdrop-blur-md">
        <span className="font-mono text-[18px] font-bold tracking-[0.2em] text-[#6EE7B7] uppercase">
          PERBANDINGAN NOMOR SEMESTA
        </span>
      </div>

      <div
        className="flex items-center gap-4"
        style={{
          transform: `translateX(${slideX}px)`,
        }}
      >
        {EARTH_CARDS.map((card, idx) => {
          const isTarget = card.target;
          const cardScale = isTarget
            ? interpolate(focusProgress, [0, 1], [0.92, 1.12])
            : interpolate(focusProgress, [0, 1], [1, 0.88]);
          const cardOpacity = isTarget
            ? interpolate(focusProgress, [0, 0.6, 1], [0.55, 0.95, 1])
            : interpolate(focusProgress, [0, 1], [0.96, 0.45]);

          return (
            <div
              key={card.code}
              className="flex min-w-[230px] flex-col items-center rounded-2xl border-[2.5px] px-5 py-4 backdrop-blur-md"
              style={{
                borderColor: isTarget ? "#34D399" : "rgba(255,255,255,0.32)",
                backgroundColor: isTarget
                  ? "rgba(4, 30, 22, 0.92)"
                  : "rgba(10, 15, 28, 0.86)",
                boxShadow: isTarget
                  ? `0 0 ${Math.round(18 + 26 * focusProgress)}px rgba(52,211,153,${0.25 + 0.55 * focusProgress}), 0 14px 30px rgba(0,0,0,0.85)`
                  : "0 10px 24px rgba(0,0,0,0.75)",
                opacity: cardOpacity,
                transform: `scale(${cardScale})`,
                marginLeft: idx === 0 ? 270 : 0,
              }}
            >
              <span
                className="font-mono text-[15px] font-bold tracking-[0.18em] uppercase"
                style={{ color: isTarget ? "#6EE7B7" : "#94A3B8" }}
              >
                EARTH-
              </span>
              <span
                className="font-mono text-[46px] leading-none font-black tracking-tight"
                style={{ color: isTarget ? "#ECFDF5" : "#F8FAFC" }}
              >
                {card.code}
              </span>
              <span
                className="mt-1.5 font-mono text-[14px] font-bold tracking-[0.14em] uppercase"
                style={{ color: isTarget ? "#34D399" : "#CBD5E1" }}
              >
                {card.label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

// ============================================================================
// SCENE 3: MINIMALIST COORDINATE GRID ZOOMING INTO S-40 WITH FADE()
// ============================================================================
const SectorGridOverlay: React.FC<{ duration: number }> = ({ duration }) => {
  const frame = useCurrentFrame();

  const fadeIn = interpolate(frame, [0, 14], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const zoom = interpolate(frame, [0, Math.round(duration * 0.72)], [1, 1.52], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const highlightPulse = 0.75 + 0.25 * Math.sin(frame * 0.32);

  // 4x3 minimalist grid where row 1, col 2 is S-40
  const cells = [
    "S-35", "S-36", "S-37", "S-38",
    "S-39", "S-40", "S-41", "S-42",
    "S-43", "S-44", "S-45", "S-46",
  ];

  return (
    <AbsoluteFill
      className="pointer-events-none z-20 flex flex-col items-center justify-start pt-[145px]"
      style={{ opacity: fadeIn }}
    >
      {/* Top badge */}
      <div
        className="mb-4 rounded-full border-[2px] border-[#34D399] bg-[#041410]/90 px-7 py-2 backdrop-blur-md"
        style={{ boxShadow: "0 0 24px rgba(52,211,153,0.45)" }}
      >
        <span className="font-mono text-[22px] font-black tracking-[0.18em] text-[#A7F3D0] uppercase">
          PETA PENGAWASAN • SEKTOR 40
        </span>
      </div>

      {/* Zooming coordinate grid */}
      <div
        className="overflow-hidden rounded-2xl border border-[#34D399]/50 bg-[#03120D]/72 p-3 backdrop-blur-sm"
        style={{
          width: 780,
          boxShadow: "0 18px 40px rgba(0,0,0,0.8)",
        }}
      >
        <div
          className="grid grid-cols-4 gap-2"
          style={{
            transform: `scale(${zoom})`,
            transformOrigin: "37.5% 50%",
          }}
        >
          {cells.map((cell) => {
            const isTarget = cell === "S-40";
            return (
              <div
                key={cell}
                className="flex h-[84px] flex-col items-center justify-center rounded-lg border font-mono"
                style={{
                  borderColor: isTarget ? "#34D399" : "rgba(110,231,183,0.22)",
                  borderWidth: isTarget ? 2.5 : 1,
                  backgroundColor: isTarget
                    ? `rgba(16,185,129,${0.26 * highlightPulse})`
                    : "rgba(4,20,16,0.42)",
                  boxShadow: isTarget
                    ? "0 0 22px rgba(52,211,153,0.65)"
                    : "none",
                }}
              >
                <span
                  className="text-[20px] font-black tracking-wider"
                  style={{ color: isTarget ? "#ECFDF5" : "rgba(167,243,208,0.5)" }}
                >
                  {cell}
                </span>
                {isTarget && (
                  <span className="text-[11px] font-bold tracking-[0.16em] text-[#6EE7B7]">
                    ACTIVE
                  </span>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 4: <SplitQuestionBanner left="KUNCI CERITA" right="EASTER EGG"/>
// ============================================================================
const SplitQuestionBanner: React.FC<{ left: string; right: string }> = ({
  left,
  right,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({
    frame: Math.max(0, frame - 6),
    fps,
    config: { damping: 12, stiffness: 190 },
  });

  return (
    <div
      className="pointer-events-none absolute inset-x-7 bottom-[260px] z-30 flex items-center justify-center gap-3"
      style={{
        opacity: enter,
        transform: `translateY(${interpolate(enter, [0, 1], [36, 0])}px) scale(${interpolate(enter, [0, 1], [0.92, 1])})`,
      }}
    >
      <div
        className="flex-1 rounded-2xl border-[2.5px] border-[#34D399] bg-[#041C14]/92 px-4 py-4 text-center backdrop-blur-md"
        style={{
          boxShadow:
            "0 0 26px rgba(52,211,153,0.5), 0 14px 30px rgba(0,0,0,0.88)",
        }}
      >
        <div className="font-mono text-[14px] font-bold tracking-[0.2em] text-[#6EE7B7] uppercase">
          OPSI A
        </div>
        <div className="mt-0.5 font-mono text-[26px] font-black tracking-wider text-[#ECFDF5] uppercase">
          {left}
        </div>
      </div>

      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 border-[#34D399] bg-[#041410] font-mono text-[18px] font-black text-[#A7F3D0]">
        VS
      </div>

      <div
        className="flex-1 rounded-2xl border-[2.5px] border-[#FACC15] bg-[#1C1404]/92 px-4 py-4 text-center backdrop-blur-md"
        style={{
          boxShadow:
            "0 0 26px rgba(250,204,21,0.45), 0 14px 30px rgba(0,0,0,0.88)",
        }}
      >
        <div className="font-mono text-[14px] font-bold tracking-[0.2em] text-[#FDE047] uppercase">
          OPSI B
        </div>
        <div className="mt-0.5 font-mono text-[26px] font-black tracking-wider text-[#FEF9C3] uppercase">
          {right}
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// TACTICAL FOOTER PROGRESS BAR
// ============================================================================
const TacticalFooterBar: React.FC<{
  title: string;
  label: string;
  totalFrames: number;
}> = ({ title, label, totalFrames }) => {
  const frame = useCurrentFrame();
  const progress = Math.min(1, Math.max(0, frame / Math.max(1, totalFrames - 1)));

  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-0 z-40">
      <div className="h-[5px] w-full bg-white/15">
        <div
          className="h-full bg-[#34D399]"
          style={{
            width: `${(progress * 100).toFixed(2)}%`,
            boxShadow: "0 0 14px #34D399",
          }}
        />
      </div>
      <div className="flex items-center justify-between bg-[#020A08]/88 px-8 py-4 backdrop-blur-md">
        <span className="font-mono text-[19px] font-black tracking-[0.14em] text-[#ECFDF5] uppercase">
          {title}
        </span>
        <span className="rounded-md border border-[#34D399]/60 bg-[#042117] px-3 py-1 font-mono text-[15px] font-bold tracking-[0.18em] text-[#6EE7B7] uppercase">
          {label}
        </span>
      </div>
    </div>
  );
};

// ============================================================================
// MAIN COMPOSITION
// ============================================================================
export const DoomsdayEarth1438Sector40: React.FC = () => {
  const { scenes, words, audioFile, totalFrames, footerTitle, partLabel } =
    DOOMSDAY_EARTH1438_DATA;

  return (
    <AbsoluteFill className="overflow-hidden bg-[#020807]">
      {/* Pure VO audio (no BGM) */}
      <Audio src={staticFile(audioFile)} volume={1} />

      {/* Scene 1: Radar Hook */}
      <Sequence from={scenes[0].from} durationInFrames={scenes[0].duration}>
        <DirectedComicCamera shot={scenes[0]} />
        <AbsoluteFill
          className="pointer-events-none"
          style={{
            background:
              "radial-gradient(circle at 50% 45%, rgba(4,20,16,0.12) 0%, rgba(2,8,7,0.72) 100%)",
          }}
        />
        <SubtleRadarRings />
        <RadarBadge text="EARTH-1438 // SECTOR 40" />
      </Sequence>

      {/* Scene 2: Earth Comparison */}
      <Sequence from={scenes[1].from} durationInFrames={scenes[1].duration}>
        <DirectedComicCamera shot={scenes[1]} />
        <AbsoluteFill
          className="pointer-events-none"
          style={{
            background:
              "linear-gradient(180deg, rgba(2,10,8,0.78) 0%, rgba(2,10,8,0.28) 46%, rgba(2,10,8,0.76) 100%)",
          }}
        />
        <EarthComparisonOverlay duration={scenes[1].duration} />
      </Sequence>

      {/* Scene 3: Sector 40 Grid (dark tint softens white background on 02.jpg) */}
      <Sequence from={scenes[2].from} durationInFrames={scenes[2].duration}>
        <DirectedComicCamera shot={scenes[2]} />
        <AbsoluteFill
          className="pointer-events-none"
          style={{
            background:
              "linear-gradient(180deg, rgba(2,12,10,0.88) 0%, rgba(2,12,10,0.52) 48%, rgba(2,12,10,0.82) 100%)",
          }}
        />
        <SectorGridOverlay duration={scenes[2].duration} />
      </Sequence>

      {/* Scene 4: Debate Outro */}
      <Sequence from={scenes[3].from} durationInFrames={scenes[3].duration}>
        <DirectedComicCamera shot={scenes[3]} />
        <AbsoluteFill
          className="pointer-events-none"
          style={{
            background:
              "linear-gradient(180deg, rgba(2,10,8,0.58) 0%, rgba(2,10,8,0.22) 45%, rgba(2,10,8,0.84) 100%)",
          }}
        />
        <SplitQuestionBanner left="KUNCI CERITA" right="EASTER EGG" />
      </Sequence>

      {/* Green-fire kinetic captions synced to VO */}
      <DoomGreenFireCaption words={words} />

      {/* Tactical progress footer */}
      <TacticalFooterBar
        title={footerTitle}
        label={partLabel}
        totalFrames={totalFrames}
      />
    </AbsoluteFill>
  );
};
