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
  JOKER_CHRISTMAS_KOMIK2_DATA,
  type Komik2Scene,
} from "./data/jokerChristmasCarolKomik2";

// ============================================================================
// POLA A: FULL-SCREEN ILLUSTRATION + SLOW KEN BURNS ZOOM (60 FPS)
// ============================================================================
const KenBurnsPanel: React.FC<{ scene: Komik2Scene }> = ({ scene }) => {
  const frame = useCurrentFrame();
  const scale = interpolate(
    frame,
    [0, Math.max(1, scene.duration)],
    [scene.fromScale, scene.toScale],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  return (
    <AbsoluteFill className="overflow-hidden bg-black">
      <Img
        src={staticFile(scene.images[0])}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          transform: `scale(${scale})`,
        }}
      />
    </AbsoluteFill>
  );
};

// ============================================================================
// POLA B: MULTI-PANEL VERTICAL WEBTOON STRIP SCROLL (WHITE GUTTER + BLACK BORDER)
// ============================================================================
const WebtoonStripScroll: React.FC<{ scene: Komik2Scene }> = ({ scene }) => {
  const frame = useCurrentFrame();
  const count = scene.images.length;
  const panelHeight = count >= 3 ? 1040 : 1220;
  const gutterHeight = 36;
  const borderHeight = 6;
  const totalStripHeight =
    count * (panelHeight + borderHeight * 2) + (count - 1) * gutterHeight;
  const maxScroll = Math.max(0, totalStripHeight - 1920);

  const translateY = interpolate(
    frame,
    [0, Math.max(1, scene.duration)],
    [0, -maxScroll],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  return (
    <AbsoluteFill className="overflow-hidden bg-white">
      <div
        style={{
          width: "100%",
          display: "flex",
          flexDirection: "column",
          gap: gutterHeight,
          backgroundColor: "#FFFFFF",
          transform: `translateY(${translateY}px)`,
        }}
      >
        {scene.images.map((img, idx) => (
          <div
            key={`${scene.id}-panel-${idx}`}
            style={{
              width: "100%",
              height: panelHeight,
              borderTop: `${borderHeight}px solid #000000`,
              borderBottom: `${borderHeight}px solid #000000`,
              overflow: "hidden",
              backgroundColor: "#000000",
              flexShrink: 0,
            }}
          >
            <Img
              src={staticFile(img)}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
              }}
            />
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};

// ============================================================================
// SIGNATURE KOMIK2 SUBTITLE: 1-WORD CENTER POP (PURE WHITE + THICK BLACK STROKE)
// ============================================================================
const CenterOneWordCaption: React.FC = () => {
  const config = JOKER_CHRISTMAS_KOMIK2_DATA;
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const currentSec = frame / fps;

  if (currentSec < config.words[0].startSec || currentSec > config.audioDurationSec + 0.12) {
    return null;
  }

  let activeIdx = 0;
  for (let i = 0; i < config.words.length; i++) {
    if (currentSec >= config.words[i].startSec) activeIdx = i;
    else break;
  }

  const word = config.words[activeIdx];
  const wordStartFrame = Math.round(word.startSec * fps);
  const pop = spring({
    frame: Math.max(0, frame - wordStartFrame),
    fps,
    config: { damping: 14, stiffness: 340 },
  });
  const scale = interpolate(pop, [0, 1], [0.88, 1.0]);

  const upper = word.text.toUpperCase();
  const fontSize = upper.length >= 13 ? 72 : upper.length >= 10 ? 82 : 94;

  return (
    <div className="pointer-events-none absolute inset-0 z-30 flex items-center justify-center px-8 text-center">
      <span
        key={`${activeIdx}-${upper}`}
        style={{
          fontFamily: "'Montserrat', 'Poppins', 'Arial Black', sans-serif",
          fontSize,
          fontWeight: 900,
          lineHeight: 1.05,
          letterSpacing: "0.01em",
          color: "#FFFFFF",
          WebkitTextStroke: "8px #000000",
          paintOrder: "stroke fill",
          textShadow: "0 8px 18px rgba(0, 0, 0, 0.9)",
          transform: `scale(${scale})`,
          display: "inline-block",
          whiteSpace: "nowrap",
        }}
      >
        {upper}
      </span>
    </div>
  );
};

// ============================================================================
// MAIN COMPOSITION: JokerChristmasCarolKomik2 (1080x1920 @ 60fps, Full-Bleed)
// ============================================================================
export const JokerChristmasCarolKomik2: React.FC = () => {
  const config = JOKER_CHRISTMAS_KOMIK2_DATA;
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
          name="JokerChristmasCarolKomik2 VO"
        />

        {/* Hard-cut full-bleed comic beats alternating Ken Burns & Webtoon Scroll */}
        {config.scenes.map((scene) => (
          <Sequence
            key={`beat-${scene.id}`}
            from={scene.from}
            durationInFrames={scene.duration}
          >
            {scene.mode === "scroll" ? (
              <WebtoonStripScroll scene={scene} />
            ) : (
              <KenBurnsPanel scene={scene} />
            )}
          </Sequence>
        ))}

        {/* Signature 1-Word Center Pop Subtitle */}
        <CenterOneWordCaption />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
