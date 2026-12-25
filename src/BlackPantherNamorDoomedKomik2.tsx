import React from "react";
import {
  AbsoluteFill,
  Img,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { Audio } from "@remotion/media";
import {
  BP_NAMOR_DOOMED_PARTS,
  type DirectedComicPartConfig,
  type DirectedComicShot,
} from "./data/bpNamorDoomedParts";

// ============================================================================
// DIRECTED COMIC CAMERA (ACTION ZOOM-OUT + PANEL PAN + ACTION-MATCHED IMPACT)
// ============================================================================
export const DirectedComicCamera: React.FC<{ shot: DirectedComicShot }> = ({ shot }) => {
  const frame = useCurrentFrame();
  const dur = Math.max(1, shot.duration);
  const action = shot.actionType ?? "normal";

  let curScale = interpolate(frame, [0, dur], [shot.fromScale, shot.toScale], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const curX = interpolate(frame, [0, dur], [shot.fromX, shot.toX], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const curY = interpolate(frame, [0, dur], [shot.fromY, shot.toY], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Action-matched impact bursts, directional camera shake, twist & flash
  let shakePxX = 0;
  let shakePxY = 0;
  let rotDeg = 0;
  let flashOpacity = 0;
  let flashColor = "#FFFFFF";

  const isPunch =
    action === "punch_right" ||
    action === "punch_left" ||
    action === "smash_down";

  if (isPunch) {
    const burst = interpolate(frame, [0, 4, 16], [0, 0.1, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    curScale += burst;
    const damp = interpolate(frame, [0, 16], [1, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    const dirX =
      action === "punch_right" ? 1 : action === "punch_left" ? -1 : 0;
    const dirY = action === "smash_down" ? 1 : 0;
    shakePxX = (dirX * 18 + Math.sin(frame * 2.4) * 14) * damp;
    shakePxY = (dirY * 20 + Math.cos(frame * 2.9) * 12) * damp;
    flashOpacity = interpolate(frame, [0, 2, 7], [0.45, 0.35, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    flashColor = "#FFF9C4";
  } else if (action === "explosion") {
    const burst = interpolate(frame, [0, 5, 20], [0, 0.13, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    curScale += burst;
    const damp = interpolate(frame, [0, 20], [1, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    shakePxX = Math.sin(frame * 2.7) * 20 * damp;
    shakePxY = Math.cos(frame * 3.1) * 18 * damp;
    flashOpacity = interpolate(frame, [0, 3, 10], [0.55, 0.4, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    flashColor = "#FF9E00";
  } else if (action === "vortex") {
    rotDeg = interpolate(frame, [0, 18], [5.5, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    curScale += interpolate(frame, [0, 18], [0.14, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
  } else if (action === "whip_up") {
    shakePxY = interpolate(frame, [0, 12], [38, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    curScale += 0.04;
  }

  // Clamp translate strictly within bounds so black borders NEVER appear
  const safeScale = Math.max(1.06, curScale);
  const maxShift = ((safeScale - 1) / (2 * safeScale)) * 100;
  const tx = Math.max(-maxShift, Math.min(maxShift, 50 - curX));
  const ty = Math.max(-maxShift, Math.min(maxShift, 50 - curY));

  return (
    <AbsoluteFill className="overflow-hidden bg-black">
      <Img
        src={staticFile(shot.image)}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          transformOrigin: "50% 50%",
          transform: `translate(${shakePxX}px, ${shakePxY}px) rotate(${rotDeg}deg) scale(${safeScale}) translate(${tx}%, ${ty}%)`,
        }}
      />
      {flashOpacity > 0.01 ? (
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundColor: flashColor,
            opacity: flashOpacity,
            mixBlendMode: "screen",
          }}
        />
      ) : null}
    </AbsoluteFill>
  );
};

// ============================================================================
// ANIME KARA FIRE EFFECT SUBTITLE (CENTER 1-WORD + FLAME SWEEP + RISING EMBERS)
// ============================================================================
const EMBER_SEEDS = [
  { dx: -165, dy: -8, size: 11, color: "#FFF3B0", speed: 2.8, drift: -18 },
  { dx: -110, dy: 14, size: 14, color: "#FF9E00", speed: 3.4, drift: 14 },
  { dx: -52, dy: -16, size: 9, color: "#FF3D00", speed: 2.5, drift: -12 },
  { dx: 8, dy: 10, size: 13, color: "#FFE600", speed: 3.7, drift: 16 },
  { dx: 68, dy: -12, size: 10, color: "#FF7A00", speed: 2.9, drift: -14 },
  { dx: 122, dy: 12, size: 14, color: "#FFF3B0", speed: 3.2, drift: 20 },
  { dx: 170, dy: -6, size: 9, color: "#FF3D00", speed: 2.6, drift: -10 },
  { dx: -20, dy: 18, size: 12, color: "#FF7A00", speed: 3.5, drift: 10 },
];

const AnimeKaraFireCaption: React.FC<{ config: DirectedComicPartConfig }> = ({
  config,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const currentSec = frame / fps;

  if (
    config.words.length === 0 ||
    currentSec < config.words[0].startSec ||
    currentSec > config.audioDurationSec + 0.12
  ) {
    return null;
  }

  let activeIdx = 0;
  for (let i = 0; i < config.words.length; i++) {
    if (currentSec >= config.words[i].startSec) activeIdx = i;
    else break;
  }

  const word = config.words[activeIdx];
  const wordStartFrame = Math.round(word.startSec * fps);
  const localF = Math.max(0, frame - wordStartFrame);

  // Fast anime kara burst scale (0.84 -> 1.06 -> 1.00)
  const pop = spring({
    frame: localF,
    fps,
    config: { damping: 12, stiffness: 320 },
  });
  const scale = interpolate(pop, [0, 1], [0.85, 1.0]);

  // Karaoke fire sweep (left -> right in 7 frames @ 60fps)
  const sweepRight = interpolate(localF, [0, 8], [100, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Ignition flash brightness & heat flicker
  const ignition = interpolate(localF, [0, 4, 14], [1.45, 1.28, 1.04], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const flicker = 0.92 + Math.sin(frame * 0.65 + activeIdx) * 0.08;

  const upper = word.text.toUpperCase();
  const fontSize = upper.length >= 13 ? 58 : upper.length >= 10 ? 64 : 72;

  return (
    <div className="pointer-events-none absolute inset-0 z-30 flex items-center justify-center px-8 text-center">
      <div
        key={`${activeIdx}-${upper}`}
        className="relative inline-flex items-center justify-center"
        style={{
          transform: `scale(${scale})`,
          filter: `brightness(${ignition})`,
        }}
      >
        {/* Rising Ember Sparks */}
        {EMBER_SEEDS.map((e, idx) => {
          const shift = ((activeIdx * 37 + idx * 19) % 40) - 20;
          const life = interpolate(localF, [0, 24], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });
          const emberOpacity = interpolate(localF, [0, 3, 24], [0, 0.95, 0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });
          const x = e.dx + shift + e.drift * life;
          const y = e.dy - life * (52 * e.speed * 0.45);
          const s = interpolate(life, [0, 1], [1.1, 0.25]);
          return (
            <div
              key={idx}
              style={{
                position: "absolute",
                width: e.size,
                height: e.size,
                borderRadius: "9999px",
                backgroundColor: e.color,
                boxShadow: `0 0 12px ${e.color}, 0 0 22px #FF3D00`,
                opacity: emberOpacity,
                transform: `translate(${x}px, ${y}px) scale(${s})`,
              }}
            />
          );
        })}

        {/* Back Layer: Thick Black Outline + Blazing Layered Flame Aura */}
        <span
          style={{
            fontFamily: "'Montserrat', 'Poppins', 'Arial Black', sans-serif",
            fontSize,
            fontWeight: 900,
            lineHeight: 1.05,
            letterSpacing: "0.02em",
            color: "#FF7A00",
            WebkitTextStroke: "8px #000000",
            paintOrder: "stroke fill",
            textShadow: `0 0 14px rgba(255,230,0,${flicker}), 0 0 30px rgba(255,122,0,${flicker}), 0 0 52px rgba(255,42,0,0.9), 0 7px 14px rgba(0,0,0,0.95)`,
            whiteSpace: "nowrap",
          }}
        >
          {upper}
        </span>

        {/* Front Layer: Karaoke Fire Sweep Fill (#FFF7C2 -> #FFE600 -> #FF7A00) */}
        <span
          style={{
            position: "absolute",
            inset: 0,
            fontFamily: "'Montserrat', 'Poppins', 'Arial Black', sans-serif",
            fontSize,
            fontWeight: 900,
            lineHeight: 1.05,
            letterSpacing: "0.02em",
            backgroundImage:
              "linear-gradient(180deg, #FFFCE0 0%, #FFE600 52%, #FF6B00 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            clipPath: `inset(0 ${sweepRight}% 0 0)`,
            whiteSpace: "nowrap",
          }}
        >
          {upper}
        </span>
      </div>
    </div>
  );
};

// ============================================================================
// REUSABLE PART RENDERER
// ============================================================================
export const BlackPantherNamorDoomedBase: React.FC<{
  config: DirectedComicPartConfig;
}> = ({ config }) => {
  const frame = useCurrentFrame();
  const fadeOut = interpolate(
    frame,
    [config.totalFrames - 30, config.totalFrames],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  return (
    <AbsoluteFill className="bg-black">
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
          name={`${config.id} VO`}
        />

        {config.scenes.map((shot, idx) => (
          <Sequence
            key={`${config.id}-shot-${idx}`}
            from={shot.from}
            durationInFrames={shot.duration}
          >
            <DirectedComicCamera shot={shot} />
          </Sequence>
        ))}

        <AnimeKaraFireCaption config={config} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export const BlackPantherNamorDoomedPart1: React.FC = () => (
  <BlackPantherNamorDoomedBase config={BP_NAMOR_DOOMED_PARTS.part1} />
);

export const BlackPantherNamorDoomedPart2: React.FC = () => (
  <BlackPantherNamorDoomedBase config={BP_NAMOR_DOOMED_PARTS.part2} />
);

export const BlackPantherNamorDoomedPart3: React.FC = () => (
  <BlackPantherNamorDoomedBase config={BP_NAMOR_DOOMED_PARTS.part3} />
);
