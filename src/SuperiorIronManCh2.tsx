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
import { SUPERIOR_IRON_MAN_CH2_DATA } from "./data/superiorIronManCh2";

const CYAN_POWER_REGEX =
  /SUPERIOR|IRON|MAN|TONY|STARK|EXTREMIS|ENDO-SYM|SYMBIOTE|GRAPHENE|TRANSPARAN|ALCATRAZ|OTAK|MELIHAT|CHAPTER|TIGA/i;
const SHOCK_GOLD_REGEX =
  /NYEMBUHIN|BUTA|DAREDEVIL|KECANDUAN|SEMBILAN|DOLAR|MELEDAK|MENCEKIK|LAUT|MENEMBAK|KEPALA|NOL|MEMERAS|JEBAKAN|MENYETRUM|SYOK|IZINNYA/i;

const ArcReactorHudSVG: React.FC<{ size: number; rot: number; color: string }> = ({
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
        filter: `drop-shadow(0 0 16px ${color})`,
      }}
    >
      <circle
        cx={cx}
        cy={cy}
        r={size * 0.43}
        fill="none"
        stroke={color}
        strokeWidth={4.5}
        strokeDasharray="26 12"
        opacity={0.9}
      />
      <circle
        cx={cx}
        cy={cy}
        r={size * 0.31}
        fill="none"
        stroke="#F8FAFC"
        strokeWidth={3}
        strokeDasharray="10 10"
        opacity={0.72}
      />
      <circle
        cx={cx}
        cy={cy}
        r={size * 0.17}
        fill="none"
        stroke={color}
        strokeWidth={5}
        opacity={0.95}
      />
    </svg>
  );
};

// 3-SECOND COLD HOOK TOP RIBBON (Appears instantly in first ~3.3s, then clears for full-bleed comic art)
const ThreeSecondHookBanner: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const endF = Math.min(114, SUPERIOR_IRON_MAN_CH2_DATA.hookEndFrame);
  if (frame > endF) return null;

  const enter = spring({
    frame,
    fps,
    config: { damping: 12, stiffness: 260, mass: 0.5 },
  });
  const exit = interpolate(frame, [endF - 16, endF], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "absolute",
        top: 132,
        left: 44,
        right: 44,
        display: "flex",
        justifyContent: "center",
        pointerEvents: "none",
        zIndex: 55,
        opacity: exit,
        transform: `translateY(${interpolate(enter, [0, 1], [-36, 0])}px) scale(${interpolate(
          enter,
          [0, 1],
          [0.86, 1]
        )}) rotate(-1.4deg)`,
      }}
    >
      <div
        style={{
          backgroundColor: "#FDE047",
          border: "6px solid #09090B",
          boxShadow: "10px 10px 0px #09090B",
          padding: "12px 26px",
          display: "flex",
          alignItems: "center",
          gap: 12,
        }}
      >
        <span
          style={{
            backgroundColor: "#DC2626",
            color: "#FFFFFF",
            border: "3px solid #09090B",
            padding: "3px 12px",
            fontFamily: "Inter, system-ui, sans-serif",
            fontSize: 20,
            fontWeight: 900,
            letterSpacing: "0.08em",
          }}
        >
          CH 2
        </span>
        <span
          style={{
            fontFamily: "Inter, system-ui, sans-serif",
            fontSize: 26,
            fontWeight: 900,
            color: "#09090B",
            letterSpacing: "0.03em",
          }}
        >
          JEBAKAN PALING SADIS TONY STARK!
        </span>
      </div>
    </div>
  );
};

// SEAMLESS INFINITE LOOP BLOOM AT FRAME 0 & FINAL FRAMES
const SeamlessLoopArcFlash: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  let flash = 0;
  if (frame <= 7) {
    flash = interpolate(frame, [0, 7], [0.52, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
  } else if (frame >= durationInFrames - 8) {
    flash = interpolate(frame, [durationInFrames - 8, durationInFrames - 1], [0, 0.52], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
  }

  if (flash <= 0.01) return null;

  return (
    <AbsoluteFill
      style={{
        background:
          "radial-gradient(circle at 46% 26%, rgba(224,242,254,0.95) 0%, rgba(56,189,248,0.55) 38%, rgba(6,9,17,0) 76%)",
        opacity: flash,
        pointerEvents: "none",
        zIndex: 48,
      }}
    />
  );
};

const EndoSymLoopWordCaption: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const active = SUPERIOR_IRON_MAN_CH2_DATA.words.find(
    (w) => t >= w.startSec && t <= w.endSec + 0.045
  );
  if (!active) return null;

  const localF = Math.max(0, Math.round((t - active.startSec) * fps));
  const pop = spring({
    frame: localF,
    fps,
    config: { damping: 11, stiffness: 290, mass: 0.52 },
  });

  const clean = active.text.toUpperCase();
  const isCyan = CYAN_POWER_REGEX.test(clean);
  const isGold = !isCyan && SHOCK_GOLD_REGEX.test(clean);
  const color = isCyan ? "#38BDF8" : isGold ? "#FDE047" : "#F8FAFC";

  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        top: "50%",
        transform: `translateY(-50%) scale(${interpolate(pop, [0, 1], [0.74, 1.06])})`,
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
            transform: `scale(${interpolate(pop, [0, 1], [0.45, 1.14])})`,
            opacity: interpolate(pop, [0, 1], [0.92, 0.36]),
          }}
        >
          <ArcReactorHudSVG
            size={276}
            rot={localF * 10}
            color={isCyan ? "#38BDF8" : "#FDE047"}
          />
        </div>
      )}
      <span
        style={{
          fontFamily: "'Montserrat', Inter, system-ui, sans-serif",
          fontSize: clean.length > 10 ? 70 : 90,
          fontWeight: 900,
          letterSpacing: "0.02em",
          color,
          WebkitTextStroke: "14px #09090B",
          paintOrder: "stroke fill",
          textShadow: isCyan
            ? "0 0 34px rgba(56,189,248,0.95), 0 8px 0 #09090B"
            : isGold
            ? "0 0 34px rgba(253,224,71,0.92), 0 8px 0 #09090B"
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

// LOOP-SAFE FOOTER: Shows CTA before the loop tail, then smoothly returns to default pill so Frame N -> Frame 0 matches seamlessly!
const EndoSymLoopFooter: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const progressPct = (frame / Math.max(1, durationInFrames - 1)) * 100;

  const ctaStart = durationInFrames - Math.round(7.4 * fps);
  const ctaEnd = durationInFrames - Math.round(1.5 * fps);
  const isEndCta = frame >= ctaStart && frame < ctaEnd;

  const ctaPop = spring({
    frame: isEndCta ? frame - ctaStart : 0,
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
          backgroundColor: "rgba(9, 14, 24, 0.85)",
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
              fontSize: 26,
              fontWeight: 900,
              color: "#38BDF8",
              letterSpacing: "0.06em",
              textShadow: "0 0 16px rgba(56,189,248,0.8)",
            }}
          >
            {SUPERIOR_IRON_MAN_CH2_DATA.endCta}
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
                {SUPERIOR_IRON_MAN_CH2_DATA.footerTitle}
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
                {SUPERIOR_IRON_MAN_CH2_DATA.partLabel}
              </span>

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

export const SuperiorIronManCh2: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#060911" }}>
      <Audio src={staticFile(SUPERIOR_IRON_MAN_CH2_DATA.audioFile)} />

      {SUPERIOR_IRON_MAN_CH2_DATA.scenes.map((shot, idx) => (
        <Sequence key={idx} from={shot.from} durationInFrames={shot.duration}>
          <DirectedComicCamera shot={shot} />
        </Sequence>
      ))}

      {/* Subtle vignette */}
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(180deg, rgba(0,0,0,0.28) 0%, rgba(0,0,0,0) 22%, rgba(0,0,0,0) 68%, rgba(0,0,0,0.74) 100%)",
          pointerEvents: "none",
        }}
      />

      <SeamlessLoopArcFlash />
      <ThreeSecondHookBanner />
      <EndoSymLoopWordCaption />
      <EndoSymLoopFooter />
    </AbsoluteFill>
  );
};
