import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { BlackPantherNamorDoomedBase } from "./BlackPantherNamorDoomedKomik2";
import {
  SECRET_WARS_BW_PARTS,
  type Komik2WithFooterConfig,
} from "./data/secretWarsBattleworldParts";
import { SECRET_WARS_BW_I2_PARTS } from "./data/secretWarsBattleworldI2";
import { SECRET_WARS_BW_I3_PARTS } from "./data/secretWarsBattleworldI3";

// ============================================================================
// KOMIK2 FOOTER BAR (OPSI 1 + OPSI 3):
// Mini "Now Reading" Comic Pill + Live Equalizer + 3px Fire Progress + 5s End-CTA
// ============================================================================
export const Komik2FooterBar: React.FC<{ config: Komik2WithFooterConfig }> = ({
  config,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const currentSec = frame / fps;
  const isSpeaking =
    currentSec >= 0.08 && currentSec <= config.audioDurationSec + 0.1;

  const progressPct = interpolate(
    frame,
    [0, Math.max(1, config.totalFrames)],
    [0, 100],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  // Dynamic End-CTA activates in the final 5 seconds
  const ctaStartFrame = Math.max(0, config.totalFrames - 5 * fps);
  const isCtaActive = frame >= ctaStartFrame;
  const ctaSpring = spring({
    frame: Math.max(0, frame - ctaStartFrame),
    fps,
    config: { damping: 13, stiffness: 200 },
  });

  const pillEnter = spring({
    frame: Math.max(0, frame - 6),
    fps,
    config: { damping: 14, stiffness: 180 },
  });

  return (
    <>
      {/* Subtle Bottom Vignette so UI buttons & footer read cleanly */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 z-20"
        style={{
          height: "27%",
          background:
            "linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(5,8,15,0.55) 55%, rgba(5,8,15,0.88) 100%)",
        }}
      />

      {/* Safe-Zone Footer Pill (bottom: 240px above Shorts/Reels/TikTok UI) */}
      <div
        className="pointer-events-none absolute inset-x-8 bottom-[240px] z-30 flex justify-center"
        style={{
          opacity: pillEnter,
          transform: `translateY(${interpolate(pillEnter, [0, 1], [24, 0])}px)`,
        }}
      >
        <div
          className="relative w-full max-w-[960px] overflow-hidden rounded-full border-[2px] bg-[#0A0E17]/82 px-7 py-4 backdrop-blur-md"
          style={{
            borderColor: isCtaActive
              ? "rgba(255, 230, 0, 0.9)"
              : "rgba(255, 158, 0, 0.55)",
            boxShadow: isCtaActive
              ? "0 0 32px rgba(255, 122, 0, 0.65), 0 14px 32px rgba(0,0,0,0.8)"
              : "0 0 22px rgba(255, 122, 0, 0.28), 0 12px 28px rgba(0,0,0,0.75)",
          }}
        >
          {/* Default State: Now Reading Comic Pill + Part Badge + Live Fire Equalizer */}
          <div
            className="flex items-center justify-between gap-4"
            style={{
              opacity: isCtaActive ? 1 - ctaSpring : 1,
              transform: `translateY(${isCtaActive ? -ctaSpring * 26 : 0}px)`,
            }}
          >
            <div className="flex min-w-0 items-center gap-3">
              <span className="text-[24px]">📖</span>
              <span className="truncate font-mono text-[22px] font-black tracking-wider text-white uppercase">
                {config.footerTitle}
              </span>
            </div>

            <div className="flex shrink-0 items-center gap-4">
              <span
                className="rounded-full px-3.5 py-1 font-mono text-[19px] font-black tracking-wider text-[#0A0E17] uppercase"
                style={{
                  background:
                    "linear-gradient(90deg, #FFE600 0%, #FF7A00 100%)",
                }}
              >
                {config.partLabel}
              </span>

              {/* 5-Bar Live Fiery Audio Equalizer */}
              <div className="flex h-6 items-end gap-1">
                {[0, 1, 2, 3, 4].map((bar) => (
                  <div
                    key={bar}
                    style={{
                      width: 5,
                      height: isSpeaking
                        ? 7 + Math.abs(Math.sin(frame * 0.24 + bar * 1.4)) * 18
                        : 5,
                      borderRadius: 99,
                      background:
                        "linear-gradient(180deg, #FFE600 0%, #FF4500 100%)",
                      opacity: isSpeaking ? 0.95 : 0.35,
                    }}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Final 5 Seconds: Dynamic Fire End-CTA Strip */}
          {isCtaActive ? (
            <div
              className="absolute inset-0 flex items-center justify-center px-6"
              style={{
                opacity: ctaSpring,
                transform: `translateY(${interpolate(ctaSpring, [0, 1], [28, 0])}px)`,
              }}
            >
              <span
                className="font-mono text-[26px] font-black tracking-widest uppercase"
                style={{
                  color: "#FFE600",
                  textShadow:
                    "0 0 14px rgba(255,122,0,0.9), 0 3px 8px rgba(0,0,0,0.9)",
                }}
              >
                {config.endCta}
              </span>
            </div>
          ) : null}

          {/* Thin 4px Fiery Story Progress Bar Along Bottom Edge of Pill */}
          <div className="absolute inset-x-0 bottom-0 h-[4px] bg-white/15">
            <div
              className="h-full"
              style={{
                width: `${progressPct}%`,
                background:
                  "linear-gradient(90deg, #FFE600 0%, #FF7A00 60%, #FF2A00 100%)",
              }}
            />
          </div>
        </div>
      </div>
    </>
  );
};

export const SecretWarsPartRenderer: React.FC<{
  config: Komik2WithFooterConfig;
}> = ({ config }) => (
  <AbsoluteFill>
    <BlackPantherNamorDoomedBase config={config} />
    <Komik2FooterBar config={config} />
  </AbsoluteFill>
);

export const SecretWarsBattleworldPart1: React.FC = () => (
  <SecretWarsPartRenderer config={SECRET_WARS_BW_PARTS.part1} />
);

export const SecretWarsBattleworldPart2: React.FC = () => (
  <SecretWarsPartRenderer config={SECRET_WARS_BW_PARTS.part2} />
);

export const SecretWarsBattleworldPart3: React.FC = () => (
  <SecretWarsPartRenderer config={SECRET_WARS_BW_PARTS.part3} />
);

export const SecretWarsBattleworldI2Part1: React.FC = () => (
  <SecretWarsPartRenderer config={SECRET_WARS_BW_I2_PARTS.part1} />
);

export const SecretWarsBattleworldI2Part2: React.FC = () => (
  <SecretWarsPartRenderer config={SECRET_WARS_BW_I2_PARTS.part2} />
);

export const SecretWarsBattleworldI3Part1: React.FC = () => (
  <SecretWarsPartRenderer config={SECRET_WARS_BW_I3_PARTS.part1} />
);

export const SecretWarsBattleworldI3Part2: React.FC = () => (
  <SecretWarsPartRenderer config={SECRET_WARS_BW_I3_PARTS.part2} />
);
