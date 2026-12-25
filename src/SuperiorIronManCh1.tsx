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
import { SUPERIOR_IRON_MAN_CH1_DATA } from "./data/superiorIronManCh1";

const CYAN_POWER_REGEX =
  /SUPERIOR|IRON|MAN|TONY|STARK|EXTREMIS|ENDO-SYM|SYMBIOTE|CHROME|KROM|PIKIRAN|ARMO?R|CHAPTER|DUEL|KLASIK|BAIK/i;
const ALERT_GOLD_REGEX =
  /JAHAT|EGOIS|KEJAM|DOOM|RED|SKULL|DEWA|DAREDEVIL|LICIK|SEMBILAN|DOLAR|HARI|PEPPER|DARURAT|LAWAN/i;

const ArcReactorPulseSVG: React.FC<{ size: number; rot: number; color: string }> = ({
  size,
  rot,
  color,
}) => {
  const cx = size / 2;
  const cy = size / 2;
  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      style={{
        transform: `rotate(${rot}deg)`,
        filter: `drop-shadow(0 0 14px ${color})`,
      }}
    >
      <circle
        cx={cx}
        cy={cy}
        r={size * 0.42}
        fill="none"
        stroke={color}
        strokeWidth={4}
        strokeDasharray="24 14"
        opacity={0.85}
      />
      <circle
        cx={cx}
        cy={cy}
        r={size * 0.31}
        fill="none"
        stroke="#E2E8F0"
        strokeWidth={3}
        strokeDasharray="10 10"
        opacity={0.7}
      />
      <circle
        cx={cx}
        cy={cy}
        r={size * 0.16}
        fill="none"
        stroke={color}
        strokeWidth={5}
        opacity={0.9}
      />
    </svg>
  );
};

const EndoSymWordCaption: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const active = SUPERIOR_IRON_MAN_CH1_DATA.words.find(
    (w) => t >= w.startSec && t <= w.endSec + 0.04
  );
  if (!active) return null;

  const localF = Math.max(0, Math.round((t - active.startSec) * fps));
  const pop = spring({
    frame: localF,
    fps,
    config: { damping: 11, stiffness: 280, mass: 0.55 },
  });

  const clean = active.text.toUpperCase();
  const isCyan = CYAN_POWER_REGEX.test(clean);
  const isGold = !isCyan && ALERT_GOLD_REGEX.test(clean);
  const color = isCyan ? "#38BDF8" : isGold ? "#FDE047" : "#F8FAFC";

  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        top: "50%",
        transform: `translateY(-50%) scale(${interpolate(pop, [0, 1], [0.74, 1.05])})`,
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        pointerEvents: "none",
        zIndex: 50,
      }}
    >
      {(isCyan || isGold) && (
        <div
          style={{
            position: "absolute",
            transform: `scale(${interpolate(pop, [0, 1], [0.45, 1.12])})`,
            opacity: interpolate(pop, [0, 1], [0.9, 0.35]),
          }}
        >
          <ArcReactorPulseSVG
            size={270}
            rot={localF * 9}
            color={isCyan ? "#38BDF8" : "#FDE047"}
          />
        </div>
      )}
      <span
        style={{
          fontFamily: "'Montserrat', Inter, system-ui, sans-serif",
          fontSize: clean.length > 10 ? 70 : 88,
          fontWeight: 900,
          letterSpacing: "0.02em",
          color,
          WebkitTextStroke: "14px #09090B",
          paintOrder: "stroke fill",
          textShadow: isCyan
            ? "0 0 32px rgba(56,189,248,0.95), 0 8px 0 #09090B"
            : isGold
            ? "0 0 32px rgba(253,224,71,0.9), 0 8px 0 #09090B"
            : "0 8px 0 #09090B",
          textAlign: "center",
          padding: "0 34px",
        }}
      >
        {clean}
      </span>
    </div>
  );
};

const EndoSymComicFooter: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const progressPct = (frame / Math.max(1, durationInFrames - 1)) * 100;
  const isEndCta = frame >= durationInFrames - 5 * fps;

  const ctaPop = spring({
    frame: isEndCta ? frame - (durationInFrames - 5 * fps) : 0,
    fps,
    config: { damping: 12, stiffness: 190 },
  });

  return (
    <div
      style={{
        position: "absolute",
        bottom: 245,
        left: 60,
        right: 60,
        display: "flex",
        justifyContent: "center",
        pointerEvents: "none",
        zIndex: 45,
      }}
    >
      <div
        style={{
          position: "relative",
          width: "100%",
          maxWidth: 920,
          height: 68,
          borderRadius: 999,
          backgroundColor: "rgba(9, 14, 24, 0.84)",
          border: isEndCta ? "3px solid #38BDF8" : "2px solid rgba(148, 163, 184, 0.65)",
          boxShadow: isEndCta
            ? "0 0 28px rgba(56,189,248,0.65), 0 10px 24px rgba(0,0,0,0.65)"
            : "0 10px 24px rgba(0,0,0,0.6)",
          overflow: "hidden",
          display: "flex",
          alignItems: "center",
          justifyContent: isEndCta ? "center" : "space-between",
          padding: "0 28px",
          transform: isEndCta ? `scale(${interpolate(ctaPop, [0, 1], [0.92, 1.03])})` : "none",
        }}
      >
        {isEndCta ? (
          <span
            style={{
              fontFamily: "Inter, system-ui, sans-serif",
              fontSize: 28,
              fontWeight: 900,
              color: "#38BDF8",
              letterSpacing: "0.08em",
              textShadow: "0 0 16px rgba(56,189,248,0.8)",
            }}
          >
            {SUPERIOR_IRON_MAN_CH1_DATA.endCta}
          </span>
        ) : (
          <>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <span style={{ fontSize: 24 }}>📖</span>
              <span
                style={{
                  fontFamily: "Inter, system-ui, sans-serif",
                  fontSize: 22,
                  fontWeight: 900,
                  color: "#F8FAFC",
                  letterSpacing: "0.06em",
                }}
              >
                {SUPERIOR_IRON_MAN_CH1_DATA.footerTitle}
              </span>
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
              <span
                style={{
                  backgroundColor: "#38BDF8",
                  color: "#09090B",
                  padding: "4px 14px",
                  borderRadius: 999,
                  fontFamily: "Inter, system-ui, sans-serif",
                  fontSize: 17,
                  fontWeight: 900,
                  letterSpacing: "0.08em",
                }}
              >
                {SUPERIOR_IRON_MAN_CH1_DATA.partLabel}
              </span>

              {/* 5-bar live Arc-Reactor cyan equalizer */}
              <div style={{ display: "flex", alignItems: "flex-end", gap: 4, height: 24 }}>
                {[0, 1, 2, 3, 4].map((bar) => {
                  const h = 8 + Math.abs(Math.sin(frame * 0.28 + bar * 1.35)) * 16;
                  return (
                    <div
                      key={bar}
                      style={{
                        width: 4,
                        height: h,
                        borderRadius: 2,
                        background: "linear-gradient(180deg, #E0F2FE 0%, #38BDF8 100%)",
                      }}
                    />
                  );
                })}
              </div>
            </div>
          </>
        )}

        {/* Bottom story progress strip inside pill */}
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            bottom: 0,
            height: 4,
            backgroundColor: "rgba(255,255,255,0.14)",
          }}
        >
          <div
            style={{
              width: `${progressPct}%`,
              height: "100%",
              background: "linear-gradient(90deg, #E2E8F0 0%, #38BDF8 70%, #0284C7 100%)",
            }}
          />
        </div>
      </div>
    </div>
  );
};

export const SuperiorIronManCh1: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#060911" }}>
      <Audio src={staticFile(SUPERIOR_IRON_MAN_CH1_DATA.audioFile)} />

      {SUPERIOR_IRON_MAN_CH1_DATA.scenes.map((shot, idx) => (
        <Sequence key={idx} from={shot.from} durationInFrames={shot.duration}>
          <DirectedComicCamera shot={shot} />
        </Sequence>
      ))}

      {/* Subtle bottom vignette for footer legibility */}
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(180deg, rgba(0,0,0,0.22) 0%, rgba(0,0,0,0) 20%, rgba(0,0,0,0) 68%, rgba(0,0,0,0.72) 100%)",
          pointerEvents: "none",
        }}
      />

      <EndoSymWordCaption />
      <EndoSymComicFooter />
    </AbsoluteFill>
  );
};
