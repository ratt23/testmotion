import React from "react";
import {
  AbsoluteFill,
  Img,
  Loop,
  OffthreadVideo,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { Audio } from "@remotion/media";
import {
  SHANG_CHI_LANDSCAPE_DATA,
  SHANG_CHI_PORTRAIT_DATA,
} from "./data/shangChiSecretWarsData";

const CLIP_DURATION_FRAMES = 112;

const TEN_RINGS_GOLD_REGEX =
  /SHANG-CHI|SHANG|CHI|TEN|RINGS|CINCIN|DOOMSDAY|SECRET|WARS|BATTLEWORLD|BEACON|SINYAL|K'UN-LUN|KUN-LUN|KUN|LUN|WENWU|MAKLUA|MAKLUA?N|PEMBERONTAK|KAISAR|KUNG|FU|OMEGA|PENYINTAS/i;
const TEN_RINGS_CYAN_REGEX =
  /DOOM|EMPEROR|INCURSION|EARTH-616|EARTH-828|616|828|NAMOR|MAGNETO|SENTRY|HICKMAN|QUANTUM|BANDS|MANDARIN|KLONING|CLONING|MULTIVERSE/i;

// Per-chapter color mood filter for visual variety (Technique #8)
const SECTION_MOOD_FILTER: Record<string, string> = {
  sec1_hook: "contrast(1.08) saturate(0.96) hue-rotate(-6deg)",
  sec2_incursion: "contrast(1.12) saturate(1.18)",
  sec3_battleworld: "contrast(1.14) saturate(0.92) brightness(0.94)",
  sec4_beacon: "contrast(1.06) saturate(1.22) sepia(0.08)",
  sec5_comic: "contrast(1.10) saturate(1.24)",
  sec6_kunlun: "contrast(1.08) saturate(1.15) sepia(0.18)",
  sec7_outro: "contrast(1.10) saturate(1.16)",
};

// ============================================================================
// TEN RINGS SVG EMBLEM & ORBITAL TRANSITION
// ============================================================================
const TenRingsHaloSVG: React.FC<{
  size: number;
  rotationDeg: number;
  color?: string;
  secondaryColor?: string;
  opacity?: number;
}> = ({
  size,
  rotationDeg,
  color = "#FBBF24",
  secondaryColor = "#38BDF8",
  opacity = 0.85,
}) => {
  const r = size * 0.38;
  const cx = size / 2;
  const cy = size / 2;
  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      style={{
        opacity,
        transform: `rotate(${rotationDeg}deg)`,
        filter: `drop-shadow(0 0 12px ${color})`,
      }}
    >
      <circle
        cx={cx}
        cy={cy}
        r={r}
        fill="none"
        stroke={color}
        strokeWidth={Math.max(2, size * 0.015)}
        strokeDasharray="18 10"
        opacity={0.75}
      />
      <circle
        cx={cx}
        cy={cy}
        r={r * 0.78}
        fill="none"
        stroke={secondaryColor}
        strokeWidth={Math.max(1.5, size * 0.01)}
        strokeDasharray="8 14"
        opacity={0.55}
      />
      {Array.from({ length: 10 }).map((_, i) => {
        const angle = (i * 36 * Math.PI) / 180;
        const rx = cx + Math.cos(angle) * r;
        const ry = cy + Math.sin(angle) * r;
        const ringColor = i % 2 === 0 ? color : secondaryColor;
        return (
          <g key={i}>
            <circle
              cx={rx}
              cy={ry}
              r={size * 0.055}
              fill="none"
              stroke={ringColor}
              strokeWidth={Math.max(2.5, size * 0.018)}
            />
            <circle
              cx={rx}
              cy={ry}
              r={size * 0.022}
              fill="#FFFBEB"
              opacity={0.85}
            />
          </g>
        );
      })}
    </svg>
  );
};

const TenRingsTransitionOverlay: React.FC<{ isPortrait?: boolean }> = ({
  isPortrait = false,
}) => {
  const frame = useCurrentFrame();
  if (frame > 16) return null;

  const progress = interpolate(frame, [0, 14], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const flashOpacity = interpolate(frame, [0, 4, 14], [0.82, 0.45, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const ringScale = interpolate(progress, [0, 1], [0.25, isPortrait ? 2.4 : 2.8]);
  const ringRot = interpolate(progress, [0, 1], [0, 145]);

  return (
    <AbsoluteFill
      style={{
        pointerEvents: "none",
        justifyContent: "center",
        alignItems: "center",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(circle, rgba(251,191,36,0.42) 0%, rgba(56,189,248,0.2) 45%, rgba(0,0,0,0) 78%)",
          opacity: flashOpacity,
        }}
      />
      <div style={{ transform: `scale(${ringScale})`, opacity: flashOpacity }}>
        <TenRingsHaloSVG
          size={isPortrait ? 560 : 680}
          rotationDeg={ringRot}
          color="#FBBF24"
          secondaryColor="#38BDF8"
          opacity={1}
        />
      </div>
    </AbsoluteFill>
  );
};

// ============================================================================
// LOWER THIRD (TEN RINGS GOLD-INK STYLE)
// ============================================================================
const TenRingsLowerThird: React.FC<{ label: string; title: string }> = ({
  label,
  title,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame, fps, config: { damping: 14, stiffness: 160 } });
  const exit = interpolate(frame, [115, 138], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  if (exit <= 0.01) return null;

  return (
    <div
      style={{
        position: "absolute",
        left: 56,
        top: 48,
        transform: `translateX(${interpolate(enter, [0, 1], [-120, 0])}px)`,
        opacity: enter * exit,
        display: "flex",
        alignItems: "center",
        gap: 16,
        backgroundColor: "#0B0F17",
        border: "4px solid #09090B",
        outline: "3px solid #FBBF24",
        boxShadow: "8px 8px 0px #09090B",
        padding: "12px 24px 12px 16px",
        zIndex: 40,
      }}
    >
      <TenRingsHaloSVG size={52} rotationDeg={frame * 2.2} />
      <div style={{ display: "flex", flexDirection: "column" }}>
        <span
          style={{
            fontFamily: "Inter, system-ui, sans-serif",
            fontSize: 15,
            fontWeight: 900,
            letterSpacing: "0.14em",
            color: "#FBBF24",
            textTransform: "uppercase",
          }}
        >
          {label}
        </span>
        <span
          style={{
            fontFamily: "Inter, system-ui, sans-serif",
            fontSize: 26,
            fontWeight: 900,
            color: "#FFFFFF",
            lineHeight: 1.15,
          }}
        >
          {title}
        </span>
      </div>
    </div>
  );
};

// ============================================================================
// PERSON MENTION PHOTO POP-UP (JONATHAN HICKMAN)
// ============================================================================
const PersonMentionPopUp: React.FC<{
  image: string;
  name: string;
  role: string;
}> = ({ image, name, role }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame, fps, config: { damping: 12, stiffness: 150 } });
  const exit = interpolate(frame, [155, 180], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  if (exit <= 0.01) return null;

  return (
    <div
      style={{
        position: "absolute",
        right: 56,
        top: 52,
        transform: `translateX(${interpolate(enter, [0, 1], [140, 0])}px) rotate(1.2deg)`,
        opacity: enter * exit,
        display: "flex",
        alignItems: "center",
        gap: 18,
        backgroundColor: "#FBF8F1",
        border: "5px solid #09090B",
        boxShadow: "10px 10px 0px #09090B",
        padding: "14px 24px 14px 14px",
        zIndex: 45,
      }}
    >
      <div
        style={{
          width: 96,
          height: 96,
          border: "4px solid #09090B",
          overflow: "hidden",
          flexShrink: 0,
          backgroundColor: "#111827",
        }}
      >
        <Img
          src={staticFile(image)}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "center 18%",
          }}
        />
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
        <div
          style={{
            display: "inline-block",
            alignSelf: "flex-start",
            backgroundColor: "#FBBF24",
            border: "2px solid #09090B",
            padding: "2px 10px",
            fontFamily: "Inter, system-ui, sans-serif",
            fontSize: 13,
            fontWeight: 900,
            color: "#09090B",
            letterSpacing: "0.1em",
          }}
        >
          KREATOR KOMIK
        </div>
        <div
          style={{
            fontFamily: "Inter, system-ui, sans-serif",
            fontSize: 28,
            fontWeight: 900,
            color: "#09090B",
            lineHeight: 1.1,
          }}
        >
          {name}
        </div>
        <div
          style={{
            fontFamily: "Inter, system-ui, sans-serif",
            fontSize: 17,
            fontWeight: 700,
            color: "#334155",
          }}
        >
          {role}
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// TEN RINGS SUBTITLES (LANDSCAPE BOTTOM-CENTER & PORTRAIT AUTO-DODGE)
// ============================================================================
const TenRingsLandscapeSubtitle: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const active = SHANG_CHI_LANDSCAPE_DATA.subtitles.find(
    (s) => t >= s.startSec && t <= s.endSec + 0.12
  );
  if (!active) return null;

  const localF = Math.max(0, Math.round((t - active.startSec) * fps));
  const rise = spring({
    frame: localF,
    fps,
    config: { damping: 16, stiffness: 220 },
  });
  const words = active.text.split(/\s+/);

  return (
    <div
      style={{
        position: "absolute",
        bottom: 44,
        left: 110,
        right: 110,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        pointerEvents: "none",
        zIndex: 50,
        transform: `translateY(${interpolate(rise, [0, 1], [14, 0])}px)`,
        opacity: interpolate(rise, [0, 1], [0.2, 1]),
      }}
    >
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: "6px 12px",
          backgroundColor: "rgba(9, 11, 18, 0.78)",
          borderBottom: "3px solid #FBBF24",
          padding: "10px 26px",
          borderRadius: 10,
          boxShadow: "0 10px 28px rgba(0,0,0,0.65)",
          maxWidth: 1480,
        }}
      >
        {words.map((w, idx) => {
          const isGold = TEN_RINGS_GOLD_REGEX.test(w);
          const isCyan = !isGold && TEN_RINGS_CYAN_REGEX.test(w);
          const color = isGold ? "#FDE047" : isCyan ? "#38BDF8" : "#FFFFFF";
          return (
            <span
              key={idx}
              style={{
                fontFamily: "Inter, 'Segoe UI', system-ui, sans-serif",
                fontSize: 40,
                fontWeight: 900,
                color,
                WebkitTextStroke: "5px #09090B",
                paintOrder: "stroke fill",
                textShadow: isGold
                  ? "0 0 16px rgba(251,191,36,0.75)"
                  : isCyan
                  ? "0 0 16px rgba(56,189,248,0.75)"
                  : "0 3px 10px rgba(0,0,0,0.85)",
                lineHeight: 1.2,
              }}
            >
              {w}
            </span>
          );
        })}
      </div>
    </div>
  );
};

const TenRingsPortraitWordCaption: React.FC<{ isInfographicActive: boolean }> = ({
  isInfographicActive,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const active = SHANG_CHI_PORTRAIT_DATA.words.find(
    (w) => t >= w.startSec && t <= w.endSec + 0.05
  );
  if (!active) return null;

  const localF = Math.max(0, Math.round((t - active.startSec) * fps));
  const pop = spring({
    frame: localF,
    fps,
    config: { damping: 11, stiffness: 260, mass: 0.6 },
  });

  const clean = active.text.toUpperCase();
  const isGold = TEN_RINGS_GOLD_REGEX.test(clean);
  const isCyan = !isGold && TEN_RINGS_CYAN_REGEX.test(clean);
  const color = isGold ? "#FDE047" : isCyan ? "#38BDF8" : "#FFFFFF";

  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        top: isInfographicActive ? "80%" : "50%",
        transform: `translateY(-50%) scale(${interpolate(pop, [0, 1], [0.72, 1.04])})`,
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        pointerEvents: "none",
        zIndex: 60,
      }}
    >
      {(isGold || isCyan) && (
        <div
          style={{
            position: "absolute",
            transform: `scale(${interpolate(pop, [0, 1], [0.4, 1.15])})`,
            opacity: interpolate(pop, [0, 1], [0.95, 0.35]),
          }}
        >
          <TenRingsHaloSVG
            size={280}
            rotationDeg={localF * 8}
            color={isGold ? "#FBBF24" : "#38BDF8"}
            secondaryColor={isGold ? "#F59E0B" : "#FDE047"}
            opacity={0.7}
          />
        </div>
      )}
      <span
        style={{
          fontFamily: "'Montserrat', Inter, system-ui, sans-serif",
          fontSize: clean.length > 10 ? 74 : 92,
          fontWeight: 900,
          letterSpacing: "0.02em",
          color,
          WebkitTextStroke: "14px #09090B",
          paintOrder: "stroke fill",
          textShadow: isGold
            ? "0 0 32px rgba(251,191,36,0.9), 0 8px 0 #09090B"
            : isCyan
            ? "0 0 32px rgba(56,189,248,0.9), 0 8px 0 #09090B"
            : "0 8px 0 #09090B",
          textAlign: "center",
          padding: "0 36px",
        }}
      >
        {clean}
      </span>
    </div>
  );
};

// ============================================================================
// BLURRED MOVING CLIP BACKDROP FOR INFOGRAPHICS
// ============================================================================
const BlurredClipBackdrop: React.FC<{
  clipFile: string;
  tint?: string;
}> = ({ clipFile, tint = "rgba(8, 12, 20, 0.72)" }) => {
  const frame = useCurrentFrame();
  const scale = interpolate(frame, [0, 450], [1.08, 1.16], {
    extrapolateRight: "clamp",
  });
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <Loop durationInFrames={CLIP_DURATION_FRAMES}>
        <OffthreadVideo
          src={staticFile(clipFile)}
          muted
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            transform: `scale(${scale})`,
            filter: "blur(14px) saturate(1.15)",
          }}
        />
      </Loop>
      <AbsoluteFill style={{ backgroundColor: tint }} />
    </AbsoluteFill>
  );
};

// ============================================================================
// FULL-SCREEN COMIC COVER SHOWCASE (NEW RULE — LANDSCAPE & PORTRAIT)
// ============================================================================
const FullScreenComicCover: React.FC<{
  coverImage: string;
  issueBadge: string;
  subtitleTag: string;
  isPortrait?: boolean;
}> = ({ coverImage, issueBadge, subtitleTag, isPortrait = false }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 14, stiffness: 150 } });
  const zoom = interpolate(frame, [0, Math.max(1, durationInFrames)], [1.02, 1.13], {
    extrapolateRight: "clamp",
  });
  const panY = interpolate(frame, [0, Math.max(1, durationInFrames)], [12, 34], {
    extrapolateRight: "clamp",
  });

  if (isPortrait) {
    // 100% FULL-SCREEN 9:16 COMIC COVER
    return (
      <AbsoluteFill style={{ backgroundColor: "#06080D", overflow: "hidden" }}>
        <Img
          src={staticFile(coverImage)}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: `center ${panY}%`,
            transform: `scale(${zoom})`,
          }}
        />
        <AbsoluteFill
          style={{
            background:
              "linear-gradient(180deg, rgba(0,0,0,0.45) 0%, rgba(0,0,0,0) 24%, rgba(0,0,0,0) 64%, rgba(0,0,0,0.72) 100%)",
          }}
        />
        <div
          style={{
            position: "absolute",
            top: 132,
            left: 44,
            transform: `scale(${pop}) rotate(-2deg)`,
            backgroundColor: "#FBBF24",
            border: "5px solid #09090B",
            boxShadow: "8px 8px 0 #09090B",
            padding: "10px 22px",
          }}
        >
          <div style={{ fontSize: 22, fontWeight: 900, color: "#09090B" }}>
            📖 {issueBadge}
          </div>
          <div style={{ fontSize: 16, fontWeight: 800, color: "#451A03" }}>
            {subtitleTag}
          </div>
        </div>
      </AbsoluteFill>
    );
  }

  // LANDSCAPE 16:9 FULL-SCREEN SHOWCASE (Full-Bleed Slow-Pan Cover Art + Sharp Framed Hero Cover)
  return (
    <AbsoluteFill style={{ backgroundColor: "#06080D", overflow: "hidden" }}>
      {/* Full-bleed comic cover filling entire 16:9 screen */}
      <Img
        src={staticFile(coverImage)}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          objectPosition: `center ${panY}%`,
          transform: `scale(${zoom * 1.06})`,
          filter: "brightness(0.45) blur(8px) saturate(1.25)",
        }}
      />
      <AbsoluteFill
        style={{
          justifyContent: "center",
          alignItems: "center",
          paddingBottom: 60,
        }}
      >
        <div
          style={{
            height: 920,
            aspectRatio: "0.66",
            border: "8px solid #09090B",
            outline: "4px solid #FBBF24",
            boxShadow: "0 28px 70px rgba(0,0,0,0.85)",
            overflow: "hidden",
            transform: `scale(${pop * interpolate(frame, [0, Math.max(1, durationInFrames)], [0.98, 1.05])})`,
          }}
        >
          <Img
            src={staticFile(coverImage)}
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
        </div>
      </AbsoluteFill>

      {/* Corner Issue Badge */}
      <div
        style={{
          position: "absolute",
          left: 64,
          bottom: 138,
          transform: `scale(${pop}) rotate(-1.5deg)`,
          backgroundColor: "#FBBF24",
          border: "5px solid #09090B",
          boxShadow: "9px 9px 0 #09090B",
          padding: "12px 26px",
        }}
      >
        <div style={{ fontSize: 28, fontWeight: 900, color: "#09090B" }}>
          📖 {issueBadge}
        </div>
        <div style={{ fontSize: 19, fontWeight: 800, color: "#451A03" }}>
          {subtitleTag}
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ============================================================================
// HANDCRAFTED LANDSCAPE INFOGRAPHICS (ALL 8 ANTI-MONOTONY TECHNIQUES)
// ============================================================================
const LandscapeInfographicCard: React.FC<{ kind: string; clipFile: string }> = ({
  kind,
  clipFile,
}) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 14, stiffness: 150 } });

  // FULL-SCREEN COMIC COVERS (Master of Kung Fu #1, Secret Wars #1, Time Runs Out)
  if (kind === "cover_master_kung_fu_full") {
    return (
      <FullScreenComicCover
        coverImage="shang-chi-secret-wars/cover_master_kung_fu.jpg"
        issueBadge="SECRET WARS: MASTER OF KUNG FU #1 (2015)"
        subtitleTag="DOMAIN: K'UN-LUN • BATTLEWORLD"
      />
    );
  }
  if (kind === "cover_secret_wars_full") {
    return (
      <FullScreenComicCover
        coverImage="shang-chi-secret-wars/cover_secret_wars.jpg"
        issueBadge="SECRET WARS #1 (2015)"
        subtitleTag="INCURSION TERAKHIR & LAHIRNYA BATTLEWORLD"
      />
    );
  }
  if (kind === "cover_time_runs_out_full") {
    return (
      <FullScreenComicCover
        coverImage="shang-chi-secret-wars/cover_time_runs_out.jpg"
        issueBadge="AVENGERS: TIME RUNS OUT (JONATHAN HICKMAN)"
        subtitleTag="SHANG-CHI & TIM UTAMA AVENGERS MENUJU SECRET WARS"
      />
    );
  }

  // TECHNIQUE #3: FULL-SCREEN KINETIC QUOTE PATTERN INTERRUPT
  if (kind === "kinetic_quote_tidak_ada" || kind === "kinetic_quote_doom") {
    const isDoom = kind === "kinetic_quote_doom";
    const slam = spring({ frame, fps, config: { damping: 10, stiffness: 220 } });
    return (
      <AbsoluteFill
        style={{
          backgroundColor: "#06080E",
          justifyContent: "center",
          alignItems: "center",
          overflow: "hidden",
        }}
      >
        <div style={{ position: "absolute", opacity: 0.32 }}>
          <TenRingsHaloSVG
            size={840}
            rotationDeg={frame * 3.5}
            color={isDoom ? "#4ADE80" : "#FBBF24"}
            secondaryColor={isDoom ? "#FBBF24" : "#38BDF8"}
          />
        </div>
        <div
          style={{
            transform: `scale(${interpolate(slam, [0, 1], [1.45, 1.0])})`,
            textAlign: "center",
            padding: "0 100px",
          }}
        >
          <div
            style={{
              fontSize: 34,
              fontWeight: 900,
              color: isDoom ? "#4ADE80" : "#38BDF8",
              letterSpacing: "0.22em",
              marginBottom: 16,
            }}
          >
            {isDoom ? "SLOGAN PROFIL RESMI MARVEL" : "ADA FRAME SHANG-CHI TEWAS?"}
          </div>
          <div
            style={{
              fontFamily: "Inter, sans-serif",
              fontSize: isDoom ? 112 : 148,
              fontWeight: 900,
              color: isDoom ? "#FDE047" : "#FFFFFF",
              WebkitTextStroke: "10px #09090B",
              paintOrder: "stroke fill",
              textShadow: isDoom
                ? "0 0 42px rgba(74,222,128,0.65)"
                : "0 0 42px rgba(251,191,36,0.75)",
              lineHeight: 1.02,
            }}
          >
            {isDoom ? "ALL HAIL GOD EMPEROR DOOM" : "TIDAK ADA."}
          </div>
        </div>
      </AbsoluteFill>
    );
  }

  // TECHNIQUE #1: SPLIT-SCREEN "FILM vs KOMIK" (50:50)
  if (kind === "split_film_vs_comic") {
    const coverZoom = interpolate(frame, [0, Math.max(1, durationInFrames)], [1.04, 1.16]);
    return (
      <AbsoluteFill style={{ flexDirection: "row", overflow: "hidden" }}>
        {/* Left 50%: MCU Movie Clip */}
        <div style={{ width: "50%", height: "100%", position: "relative", overflow: "hidden" }}>
          <Loop durationInFrames={CLIP_DURATION_FRAMES}>
            <OffthreadVideo
              src={staticFile("shang-chi-secret-wars/clip_07.mp4")}
              muted
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
            />
          </Loop>
          <div
            style={{
              position: "absolute",
              top: 64,
              left: 44,
              backgroundColor: "#FBBF24",
              border: "5px solid #09090B",
              boxShadow: "7px 7px 0 #09090B",
              padding: "10px 24px",
              fontSize: 28,
              fontWeight: 900,
              color: "#09090B",
              transform: `scale(${pop}) rotate(-1.5deg)`,
            }}
          >
            MCU: 10 GELANG LENGAN
          </div>
        </div>

        {/* Right 50%: Comic Mandarin 10 Finger Rings */}
        <div style={{ width: "50%", height: "100%", position: "relative", overflow: "hidden", backgroundColor: "#09090B" }}>
          <Img
            src={staticFile("shang-chi-secret-wars/cover_mandarin.jpg")}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "center 22%",
              transform: `scale(${coverZoom})`,
            }}
          />
          <div
            style={{
              position: "absolute",
              top: 64,
              right: 44,
              backgroundColor: "#0284C7",
              border: "5px solid #09090B",
              boxShadow: "7px 7px 0 #09090B",
              padding: "10px 24px",
              fontSize: 28,
              fontWeight: 900,
              color: "#FFFFFF",
              transform: `scale(${pop}) rotate(1.5deg)`,
            }}
          >
            KOMIK: 10 CINCIN JARI MAKLUAN
          </div>
        </div>

        {/* Glowing Center Divider + VS Badge */}
        <div
          style={{
            position: "absolute",
            left: "50%",
            top: 0,
            bottom: 0,
            width: 10,
            marginLeft: -5,
            backgroundColor: "#FBBF24",
            boxShadow: "0 0 24px #FBBF24",
            zIndex: 20,
          }}
        />
        <div
          style={{
            position: "absolute",
            left: "50%",
            top: "50%",
            transform: `translate(-50%, -50%) scale(${pop})`,
            width: 104,
            height: 104,
            borderRadius: "50%",
            backgroundColor: "#FBBF24",
            border: "6px solid #09090B",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            fontSize: 38,
            fontWeight: 900,
            color: "#09090B",
            zIndex: 25,
          }}
        >
          VS
        </div>
      </AbsoluteFill>
    );
  }

  // TECHNIQUE #2: FREEZE-FRAME + RED MARKER CIRCLE & ARROW CALLOUT
  if (kind === "freeze_beacon_detail") {
    const draw = interpolate(frame, [8, 42], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    const circleLen = 760;
    return (
      <AbsoluteFill style={{ backgroundColor: "#06080D", overflow: "hidden" }}>
        <Img
          src={staticFile("shang-chi-secret-wars/still_beacon.jpg")}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            transform: `scale(${interpolate(frame, [0, Math.max(1, durationInFrames)], [1.02, 1.09])})`,
            filter: "saturate(0.65) brightness(0.78) contrast(1.12)",
          }}
        />
        <svg
          width={1920}
          height={1080}
          viewBox="0 0 1920 1080"
          style={{ position: "absolute", inset: 0 }}
        >
          {/* Animated Hand-Drawn Red Marker Circle over glowing beacon hologram */}
          <ellipse
            cx={1520}
            cy={560}
            rx={170}
            ry={145}
            fill="none"
            stroke="#EF4444"
            strokeWidth={12}
            strokeLinecap="round"
            strokeDasharray={circleLen}
            strokeDashoffset={circleLen * (1 - draw)}
            style={{ filter: "drop-shadow(0 0 14px rgba(239,68,68,0.8))" }}
          />
          {/* Arrow pointing to circle */}
          <path
            d="M 1110 340 Q 1290 360 1370 465"
            fill="none"
            stroke="#FDE047"
            strokeWidth={9}
            strokeLinecap="round"
            strokeDasharray={420}
            strokeDashoffset={420 * (1 - draw)}
          />
        </svg>

        <div
          style={{
            position: "absolute",
            left: 560,
            top: 250,
            transform: `scale(${pop}) rotate(-1.5deg)`,
            backgroundColor: "#FAF7F0",
            border: "6px solid #09090B",
            boxShadow: "10px 10px 0 #09090B",
            padding: "20px 30px",
          }}
        >
          <div style={{ fontSize: 19, fontWeight: 900, color: "#DC2626", letterSpacing: "0.1em" }}>
            DETAIL POST-CREDITS 2021
          </div>
          <div style={{ fontSize: 36, fontWeight: 900, color: "#09090B", marginTop: 4 }}>
            SINYAL BEACON TEN RINGS AKTIF!
          </div>
        </div>
      </AbsoluteFill>
    );
  }

  // TECHNIQUE #6: INTERACTIVE SCROLLING TIMELINE (2021 -> 2026 -> DES 2027)
  if (kind === "scrolling_timeline") {
    const panX = interpolate(frame, [0, Math.max(1, durationInFrames)], [220, -260], {
      extrapolateRight: "clamp",
    });
    const nodes = [
      { year: "2021", title: "SHANG-CHI & TEN RINGS", desc: "Sinyal beacon misterius aktif di Sanctum Sanctorum", accent: "#FBBF24", img: "shang-chi-secret-wars/char_shangchi.jpg" },
      { year: "2026", title: "AVENGERS: DOOMSDAY", desc: "Menahan incursion Earth-616 & Earth-828 tanpa frame gugur", accent: "#38BDF8", img: "shang-chi-secret-wars/cover_secret_wars.jpg" },
      { year: "DES 2027", title: "AVENGERS: SECRET WARS", desc: "Lokasi resmi di Battleworld di bawah God Emperor Doom", accent: "#EF4444", img: "shang-chi-secret-wars/char_doom.jpg" },
    ];
    return (
      <AbsoluteFill>
        <BlurredClipBackdrop clipFile={clipFile} tint="rgba(8, 12, 20, 0.84)" />
        <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", paddingBottom: 110 }}>
          <div
            style={{
              backgroundColor: "#FBBF24",
              border: "5px solid #09090B",
              boxShadow: "8px 8px 0 #09090B",
              padding: "10px 32px",
              marginBottom: 56,
              fontSize: 30,
              fontWeight: 900,
              color: "#09090B",
            }}
          >
            KRONOLOGI NASIB SHANG-CHI (2021 → 2027)
          </div>

          <div
            style={{
              position: "relative",
              display: "flex",
              gap: 64,
              transform: `translateX(${panX}px)`,
              alignItems: "center",
            }}
          >
            {/* Connecting golden track line */}
            <div
              style={{
                position: "absolute",
                left: 60,
                right: 60,
                top: "50%",
                height: 8,
                backgroundColor: "#FBBF24",
                zIndex: 0,
              }}
            />
            {nodes.map((n) => (
              <div
                key={n.year}
                style={{
                  position: "relative",
                  zIndex: 2,
                  width: 470,
                  backgroundColor: "#FAF7F0",
                  border: "6px solid #09090B",
                  boxShadow: "12px 12px 0 #09090B",
                  padding: "24px 26px",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 18, marginBottom: 16 }}>
                  <div
                    style={{
                      width: 84,
                      height: 84,
                      border: "4px solid #09090B",
                      overflow: "hidden",
                      flexShrink: 0,
                    }}
                  >
                    <Img
                      src={staticFile(n.img)}
                      style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center 18%" }}
                    />
                  </div>
                  <div>
                    <div
                      style={{
                        display: "inline-block",
                        backgroundColor: n.accent,
                        border: "3px solid #09090B",
                        padding: "3px 14px",
                        fontSize: 24,
                        fontWeight: 900,
                        color: "#09090B",
                      }}
                    >
                      {n.year}
                    </div>
                    <div style={{ fontSize: 25, fontWeight: 900, color: "#09090B", marginTop: 6 }}>
                      {n.title}
                    </div>
                  </div>
                </div>
                <div style={{ fontSize: 22, fontWeight: 700, color: "#334155", lineHeight: 1.35 }}>
                  {n.desc}
                </div>
              </div>
            ))}
          </div>
        </AbsoluteFill>
      </AbsoluteFill>
    );
  }

  // DETECTIVE EVIDENCE BOARD (Verified Character Polaroids)
  if (kind === "detective_status") {
    const cards = [
      { name: "THOR", dead: true, rot: -2.5, img: "shang-chi-secret-wars/char_thor.jpg", pos: "center 18%" },
      { name: "CYCLOPS", dead: true, rot: 1.8, img: "shang-chi-secret-wars/char_cyclops.jpg", pos: "center 28%" },
      { name: "ANT-MAN", dead: true, rot: -1.6, img: "shang-chi-secret-wars/char_antman.jpg", pos: "center 20%" },
      { name: "SHANG-CHI", dead: false, rot: 2.2, img: "shang-chi-secret-wars/char_shangchi.jpg", pos: "center 12%" },
    ];
    return (
      <AbsoluteFill>
        <BlurredClipBackdrop clipFile={clipFile} tint="rgba(22, 36, 29, 0.84)" />
        <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", padding: "70px 80px 130px" }}>
          <div
            style={{
              backgroundColor: "#FBBF24",
              border: "5px solid #09090B",
              boxShadow: "8px 8px 0 #09090B",
              padding: "10px 30px",
              marginBottom: 42,
              transform: `rotate(-1deg) scale(${pop})`,
              fontSize: 32,
              fontWeight: 900,
              color: "#09090B",
              letterSpacing: "0.08em",
            }}
          >
            PAPARAN BUKTI • STATUS KARAKTER DI AVENGERS: DOOMSDAY
          </div>

          <div style={{ display: "flex", gap: 38, alignItems: "center" }}>
            {cards.map((c, idx) => {
              const s = spring({ frame: Math.max(0, frame - idx * 8), fps, config: { damping: 13, stiffness: 160 } });
              return (
                <div
                  key={c.name}
                  style={{
                    position: "relative",
                    width: 340,
                    backgroundColor: "#F2EFE7",
                    padding: "18px 18px 34px",
                    boxShadow: "0 20px 38px rgba(0,0,0,0.55)",
                    transform: `scale(${s}) rotate(${c.rot}deg)`,
                    border: c.dead ? "3px solid #D6D3C9" : "5px solid #FBBF24",
                  }}
                >
                  <div
                    style={{
                      position: "absolute",
                      top: -14,
                      left: "50%",
                      transform: "translateX(-50%)",
                      width: 28,
                      height: 28,
                      borderRadius: "50%",
                      background: "radial-gradient(circle at 35% 35%, #FCA5A5, #B91C1C)",
                      border: "3px solid #450A0A",
                      zIndex: 5,
                    }}
                  />
                  <div style={{ width: "100%", height: 230, overflow: "hidden", backgroundColor: "#111", border: "2px solid #27272A" }}>
                    <Img
                      src={staticFile(c.img)}
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                        objectPosition: c.pos,
                        filter: c.dead ? "grayscale(100%) contrast(1.15)" : "contrast(1.08) saturate(1.18)",
                      }}
                    />
                  </div>
                  <div style={{ marginTop: 18, fontFamily: "Georgia, serif", fontStyle: "italic", fontSize: 30, fontWeight: 900, color: "#18181B", textAlign: "center" }}>
                    {c.name}
                  </div>
                  <div
                    style={{
                      position: "absolute",
                      bottom: 84,
                      left: "50%",
                      transform: `translateX(-50%) rotate(${c.dead ? -11 : -6}deg)`,
                      border: `4px double ${c.dead ? "#B91C1C" : "#1D4ED8"}`,
                      backgroundColor: c.dead ? "rgba(254,226,226,0.92)" : "rgba(254,243,199,0.96)",
                      color: c.dead ? "#B91C1C" : "#1D4ED8",
                      padding: "6px 14px",
                      fontSize: 20,
                      fontWeight: 900,
                      whiteSpace: "nowrap",
                      zIndex: 8,
                    }}
                  >
                    {c.dead ? "GUGUR" : "MISTERI / ?"}
                  </div>
                </div>
              );
            })}
          </div>
        </AbsoluteFill>
      </AbsoluteFill>
    );
  }

  // TECHNIQUE #4: CROSS-MOVIE CHARACTER CUTAWAY LINEUP (Real Verified Portraits!)
  if (kind === "four_heroes_lineup") {
    const heroes = [
      { name: "SHANG-CHI", role: "TEN RINGS", img: "shang-chi-secret-wars/char_shangchi.jpg", pos: "center 12%", accent: "#FBBF24" },
      { name: "NAMOR", role: "RAJA TALOKAN", img: "shang-chi-secret-wars/char_namor.jpg", pos: "center 15%", accent: "#38BDF8" },
      { name: "MAGNETO", role: "MEDAN MAGNET", img: "shang-chi-secret-wars/char_magneto.jpg", pos: "center 18%", accent: "#EF4444" },
      { name: "SENTRY", role: "ENTITAS TERKUAT", img: "shang-chi-secret-wars/char_sentry.jpg", pos: "center 14%", accent: "#F59E0B" },
    ];
    return (
      <AbsoluteFill>
        <BlurredClipBackdrop clipFile={clipFile} tint="rgba(8, 12, 22, 0.84)" />
        <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", padding: "60px 80px 130px" }}>
          <div
            style={{
              backgroundColor: "#38BDF8",
              border: "5px solid #09090B",
              boxShadow: "8px 8px 0 #09090B",
              padding: "10px 32px",
              marginBottom: 42,
              fontSize: 30,
              fontWeight: 900,
              color: "#09090B",
              transform: `scale(${pop})`,
            }}
          >
            GARIS DEPAN PENAHAN INCURSION • 4 KARAKTER LINTAS SEMESTA
          </div>

          <div style={{ display: "flex", gap: 32 }}>
            {heroes.map((h, i) => {
              const hs = spring({ frame: Math.max(0, frame - i * 8), fps, config: { damping: 12, stiffness: 165 } });
              return (
                <div
                  key={h.name}
                  style={{
                    width: 350,
                    backgroundColor: "#FAF7F0",
                    border: "6px solid #09090B",
                    boxShadow: "11px 11px 0 #09090B",
                    transform: `scale(${hs}) rotate(${i % 2 === 0 ? -1.4 : 1.4}deg)`,
                    overflow: "hidden",
                  }}
                >
                  <div style={{ width: "100%", height: 340, backgroundColor: "#0F172A", overflow: "hidden" }}>
                    <Img
                      src={staticFile(h.img)}
                      style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: h.pos }}
                    />
                  </div>
                  <div style={{ backgroundColor: h.accent, borderTop: "5px solid #09090B", padding: "14px 18px", textAlign: "center" }}>
                    <div style={{ fontSize: 30, fontWeight: 900, color: "#09090B" }}>{h.name}</div>
                    <div style={{ fontSize: 17, fontWeight: 900, color: "#1E293B", letterSpacing: "0.08em" }}>{h.role}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </AbsoluteFill>
      </AbsoluteFill>
    );
  }

  // COSMIC INCURSION PLANETS
  if (kind === "incursion_planets") {
    const collide = interpolate(frame, [0, 120], [0, 1], { extrapolateRight: "clamp" });
    const shift = interpolate(collide, [0, 1], [160, 42]);
    return (
      <AbsoluteFill>
        <BlurredClipBackdrop clipFile={clipFile} tint="rgba(6, 10, 20, 0.82)" />
        <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", paddingBottom: 100 }}>
          <div style={{ fontSize: 26, fontWeight: 900, color: "#38BDF8", letterSpacing: "0.18em", marginBottom: 18 }}>
            INCURSION TABRAKAN DUA SEMESTA
          </div>
          <div style={{ position: "relative", width: 1180, height: 420, display: "flex", justifyContent: "center", alignItems: "center" }}>
            <div
              style={{
                width: 310,
                height: 310,
                borderRadius: "50%",
                background: "radial-gradient(circle at 35% 35%, #38BDF8, #1D4ED8 60%, #090D1C 100%)",
                border: "5px solid #93C5FD",
                boxShadow: "0 0 60px rgba(56,189,248,0.65)",
                transform: `translateX(${-shift}px)`,
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <span style={{ fontSize: 38, fontWeight: 900, color: "#FFF" }}>EARTH-616</span>
              <span style={{ fontSize: 19, fontWeight: 700, color: "#DBEAFE" }}>BUMI UTAMA MCU</span>
            </div>
            <div style={{ position: "absolute", zIndex: 5 }}>
              <TenRingsHaloSVG size={280} rotationDeg={frame * 2.5} />
            </div>
            <div
              style={{
                width: 310,
                height: 310,
                borderRadius: "50%",
                background: "radial-gradient(circle at 65% 35%, #FBBF24, #D97706 60%, #1C1104 100%)",
                border: "5px solid #FDE68A",
                boxShadow: "0 0 60px rgba(251,191,36,0.65)",
                transform: `translateX(${shift}px)`,
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <span style={{ fontSize: 38, fontWeight: 900, color: "#FFF" }}>EARTH-828</span>
              <span style={{ fontSize: 19, fontWeight: 700, color: "#FEF3C7" }}>SEMESTA FANTASTIC FOUR</span>
            </div>
          </div>
        </AbsoluteFill>
      </AbsoluteFill>
    );
  }

  // TECHNIQUE #5: SOCIAL POST + ANIMATED YELLOW HIGHLIGHTER SWIPE + DOCTOR DOOM PORTRAIT
  if (kind === "battleworld_ig") {
    const highlightW = interpolate(frame, [18, 52], [0, 100], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    return (
      <AbsoluteFill>
        <BlurredClipBackdrop clipFile={clipFile} tint="rgba(12, 10, 18, 0.82)" />
        <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", paddingBottom: 100 }}>
          <div
            style={{
              width: 1220,
              backgroundColor: "#FAF7F0",
              border: "6px solid #09090B",
              boxShadow: "14px 14px 0 #09090B",
              padding: "40px 50px",
              transform: `scale(${pop}) rotate(-0.8deg)`,
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: "4px solid #09090B", paddingBottom: 18, marginBottom: 28 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                <div style={{ backgroundColor: "#DC2626", color: "#FFF", border: "3px solid #09090B", padding: "6px 18px", fontSize: 20, fontWeight: 900 }}>
                  UPDATE PROFIL INSTAGRAM MARVEL
                </div>
                <span style={{ fontSize: 24, fontWeight: 900, color: "#09090B" }}>@SHANGCHI • @YELENABELOVA</span>
              </div>
              <span style={{ fontSize: 22, fontWeight: 900, color: "#B45309" }}>SECRET WARS • DES 2027</span>
            </div>

            <div style={{ display: "flex", gap: 40, alignItems: "center" }}>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 20, fontWeight: 900, color: "#64748B", letterSpacing: "0.14em" }}>LOKASI TERCATAT:</div>
                <div style={{ fontSize: 76, fontWeight: 900, color: "#09090B", lineHeight: 1.05, marginTop: 4 }}>BATTLEWORLD</div>

                {/* Animated Yellow Stabilo Highlighter */}
                <div style={{ position: "relative", display: "inline-block", marginTop: 22, padding: "10px 22px", border: "4px solid #09090B" }}>
                  <div
                    style={{
                      position: "absolute",
                      left: 0,
                      top: 0,
                      bottom: 0,
                      width: `${highlightW}%`,
                      backgroundColor: "#FDE047",
                      zIndex: 0,
                    }}
                  />
                  <span style={{ position: "relative", zIndex: 1, fontSize: 32, fontWeight: 900, color: "#09090B", fontStyle: "italic" }}>
                    &ldquo;ALL HAIL GOD EMPEROR DOOM&rdquo;
                  </span>
                </div>
              </div>

              <div style={{ width: 240, height: 300, border: "5px solid #09090B", boxShadow: "8px 8px 0 #09090B", overflow: "hidden", flexShrink: 0 }}>
                <Img src={staticFile("shang-chi-secret-wars/char_doom.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center 18%" }} />
              </div>
            </div>
          </div>
        </AbsoluteFill>
      </AbsoluteFill>
    );
  }

  // QUANTUM BANDS LINK (Cross-Movie Cutaway: Shang-Chi vs Kamala Khan!)
  if (kind === "quantum_bands_link") {
    return (
      <AbsoluteFill>
        <BlurredClipBackdrop clipFile={clipFile} tint="rgba(10, 12, 24, 0.84)" />
        <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", padding: "60px 90px 130px" }}>
          <div style={{ backgroundColor: "#FBBF24", border: "5px solid #09090B", boxShadow: "8px 8px 0 #09090B", padding: "10px 30px", marginBottom: 40, fontSize: 30, fontWeight: 900, color: "#09090B" }}>
            TEORI KONEKSI ARTEFAK KOSMIK MCU
          </div>
          <div style={{ display: "flex", gap: 44, alignItems: "center" }}>
            {[
              { name: "TEN RINGS", owner: "SHANG-CHI", desc: "Gelang kuno pemancar sinyal beacon misterius", img: "shang-chi-secret-wars/char_shangchi.jpg", accent: "#FBBF24" },
              { name: "QUANTUM BANDS", owner: "KAMALA KHAN (MS. MARVEL)", desc: "Artefak kosmik pembuka celah dimensi", img: "shang-chi-secret-wars/char_kamala.jpg", accent: "#38BDF8" },
            ].map((item, idx) => (
              <div
                key={item.name}
                style={{
                  width: 560,
                  backgroundColor: "#FAF7F0",
                  border: "6px solid #09090B",
                  boxShadow: "12px 12px 0 #09090B",
                  display: "flex",
                  alignItems: "center",
                  gap: 24,
                  padding: 24,
                  transform: `scale(${pop}) rotate(${idx === 0 ? -1.2 : 1.2}deg)`,
                }}
              >
                <div style={{ width: 170, height: 220, border: "4px solid #09090B", overflow: "hidden", flexShrink: 0 }}>
                  <Img src={staticFile(item.img)} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center 14%" }} />
                </div>
                <div>
                  <div style={{ display: "inline-block", backgroundColor: item.accent, border: "3px solid #09090B", padding: "4px 14px", fontSize: 18, fontWeight: 900, color: "#09090B" }}>
                    {item.owner}
                  </div>
                  <div style={{ fontSize: 34, fontWeight: 900, color: "#09090B", marginTop: 10 }}>{item.name}</div>
                  <div style={{ fontSize: 22, fontWeight: 700, color: "#334155", marginTop: 8, lineHeight: 1.35 }}>{item.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </AbsoluteFill>
      </AbsoluteFill>
    );
  }

  // BEACON 3 FACTS / ROADMAP
  if (kind === "beacon_3facts" || kind === "roadmap_overview") {
    const isBeacon = kind === "beacon_3facts";
    const heading = isBeacon ? "MISTERI SINYAL TEN RINGS (POST-CREDITS 2021)" : "PETA BEDAH NASIB SHANG-CHI";
    const items = isBeacon
      ? [
          { num: "01", title: "USIA > 1.000 TAHUN", desc: "Jauh lebih tua dari catatan sejarah modern", accent: "#FBBF24" },
          { num: "02", title: "MATERIAL TAK DIKENAL", desc: "Bukan Vibranium, Asgard, atau sihir Kamar-Taj", accent: "#38BDF8" },
          { num: "03", title: "SINYAL BEACON AKTIF", desc: "Memancar tepat saat Shang-Chi memakainya", accent: "#F97316" },
        ]
      : [
          { num: "01", title: "BABAK AKHIR DOOMSDAY", desc: "Menahan tabrakan Earth-616 & Earth-828", accent: "#FBBF24" },
          { num: "02", title: "BUKTI BATTLEWORLD", desc: "Perubahan profil resmi & sinyal Ten Rings", accent: "#38BDF8" },
          { num: "03", title: "MASTER OF KUNG FU", desc: "Cetak biru peran Shang-Chi di Secret Wars", accent: "#EF4444" },
        ];
    return (
      <AbsoluteFill>
        <BlurredClipBackdrop clipFile={clipFile} tint="rgba(8, 13, 22, 0.80)" />
        <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", padding: "60px 90px 130px" }}>
          <div style={{ backgroundColor: "#FBBF24", border: "5px solid #09090B", boxShadow: "8px 8px 0 #09090B", padding: "10px 32px", marginBottom: 44, fontSize: 30, fontWeight: 900, color: "#09090B", transform: `scale(${pop})` }}>
            {heading}
          </div>
          <div style={{ display: "flex", gap: 34, width: "100%", maxWidth: 1580 }}>
            {items.map((it, idx) => {
              const s = spring({ frame: Math.max(0, frame - idx * 10), fps, config: { damping: 13, stiffness: 165 } });
              return (
                <div key={it.num} style={{ flex: 1, backgroundColor: "#FAF7F0", border: "5px solid #09090B", boxShadow: "10px 10px 0 #09090B", padding: "32px 28px", transform: `scale(${s}) rotate(${idx === 1 ? 1 : -1}deg)` }}>
                  <div style={{ display: "inline-block", backgroundColor: it.accent, border: "4px solid #09090B", padding: "6px 18px", fontSize: 32, fontWeight: 900, color: "#09090B", marginBottom: 20 }}>
                    {it.num}
                  </div>
                  <div style={{ fontSize: 32, fontWeight: 900, color: "#09090B", lineHeight: 1.15, marginBottom: 14 }}>{it.title}</div>
                  <div style={{ fontSize: 23, fontWeight: 700, color: "#334155", lineHeight: 1.35 }}>{it.desc}</div>
                </div>
              );
            })}
          </div>
        </AbsoluteFill>
      </AbsoluteFill>
    );
  }

  // MCU vs KOMIK TABLE
  if (kind === "mcu_vs_comic") {
    return (
      <AbsoluteFill>
        <BlurredClipBackdrop clipFile={clipFile} tint="rgba(12, 10, 16, 0.80)" />
        <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", padding: "60px 100px 130px" }}>
          <div style={{ backgroundColor: "#FFFFFF", border: "5px solid #09090B", boxShadow: "8px 8px 0 #09090B", padding: "10px 34px", marginBottom: 38, fontSize: 32, fontWeight: 900, color: "#09090B", transform: `scale(${pop})` }}>
            PERBANDINGAN • MCU vs KOMIK MARVEL
          </div>
          <div style={{ display: "flex", gap: 38, width: "100%", maxWidth: 1520 }}>
            <div style={{ flex: 1, backgroundColor: "#FEF3C7", border: "6px solid #09090B", boxShadow: "12px 12px 0 #09090B", padding: "34px 36px", transform: `rotate(-1deg) scale(${pop})` }}>
              <div style={{ backgroundColor: "#F59E0B", border: "4px solid #09090B", padding: "8px 22px", display: "inline-block", fontSize: 30, fontWeight: 900, color: "#09090B", marginBottom: 24 }}>
                VERSI MCU (FILM)
              </div>
              {["10 Gelang Energi di Lengan", "Dipakai Wenwu lalu Shang-Chi", "Memancarkan Sinyal Beacon Misterius", "Sejajar Namor, Magneto & Sentry"].map((row, idx) => (
                <div key={idx} style={{ fontSize: 27, fontWeight: 800, color: "#09090B", padding: "14px 0", borderBottom: idx < 3 ? "3px dashed #09090B" : "none" }}>
                  ▸ {row}
                </div>
              ))}
            </div>
            <div style={{ flex: 1, backgroundColor: "#E0F2FE", border: "6px solid #09090B", boxShadow: "12px 12px 0 #09090B", padding: "34px 36px", transform: `rotate(1deg) scale(${pop})` }}>
              <div style={{ backgroundColor: "#0284C7", border: "4px solid #09090B", padding: "8px 22px", display: "inline-block", fontSize: 30, fontWeight: 900, color: "#FFFFFF", marginBottom: 24 }}>
                VERSI KOMIK MARVEL
              </div>
              {["10 Cincin Jari Alien Ras Naga Makluan", "Senjata Klasik The Mandarin", "Tiap Cincin Punya Elemen Spesifik", "Era Avengers Hickman: Kloning Kosmik"].map((row, idx) => (
                <div key={idx} style={{ fontSize: 27, fontWeight: 800, color: "#09090B", padding: "14px 0", borderBottom: idx < 3 ? "3px dashed #09090B" : "none" }}>
                  ▸ {row}
                </div>
              ))}
            </div>
          </div>
        </AbsoluteFill>
      </AbsoluteFill>
    );
  }

  // K'UN-LUN SCROLL
  if (kind === "kunlun_scroll" || kind === "wenwu_rebellion") {
    return (
      <AbsoluteFill>
        <BlurredClipBackdrop clipFile={clipFile} tint="rgba(26, 16, 10, 0.80)" />
        <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", padding: "60px 100px 130px" }}>
          <div style={{ width: 1320, backgroundColor: "#F5E6CA", borderRadius: 34, border: "7px solid #3E2723", boxShadow: "inset 0 8px 0 rgba(255,255,255,0.5), 0 26px 50px rgba(0,0,0,0.65)", padding: "46px 58px", transform: `scale(${pop})`, display: "flex", gap: 44, alignItems: "center" }}>
            <div style={{ flex: 1 }}>
              <div style={{ display: "flex", gap: 16, marginBottom: 22 }}>
                <span style={{ backgroundColor: "#B91C1C", color: "#FEF3C7", borderRadius: 999, padding: "8px 22px", fontSize: 20, fontWeight: 900 }}>DOMAIN: K&apos;UN-LUN</span>
                <span style={{ backgroundColor: "#D97706", color: "#FFF", borderRadius: 999, padding: "8px 22px", fontSize: 20, fontWeight: 900 }}>MASTER OF KUNG FU #1–4 (2015)</span>
              </div>
              <div style={{ fontFamily: "Georgia, serif", fontSize: 54, fontWeight: 900, color: "#29180D", lineHeight: 1.12, marginBottom: 18 }}>
                {kind === "kunlun_scroll" ? "Cetak Biru Shang-Chi di Battleworld" : "Varian Wenwu vs Pemberontakan Shang-Chi"}
              </div>
              <div style={{ fontSize: 27, fontWeight: 700, color: "#4B2E1E", lineHeight: 1.45 }}>
                {kind === "kunlun_scroll"
                  ? "Di Battleworld, God Emperor Doom menciptakan wilayah persilatan klasik K'un-Lun—dipimpin sang kaisar Zheng Zu, sementara Shang-Chi bangkit memimpin para murid tersisih."
                  : "Di Avengers: Secret Wars, Battleworld bisa mempertemukan Shang-Chi dengan varian Wenwu sekaligus menjadikan Ten Rings senjata penembus batas domain Doom."}
              </div>
            </div>
            <div style={{ width: 250, height: 375, border: "5px solid #3E2723", boxShadow: "10px 10px 0 rgba(41,24,13,0.45)", overflow: "hidden", flexShrink: 0 }}>
              <Img src={staticFile("shang-chi-secret-wars/cover_master_kung_fu.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            </div>
          </div>
        </AbsoluteFill>
      </AbsoluteFill>
    );
  }

  // OUTRO DEBATE CARD
  return (
    <AbsoluteFill>
      <BlurredClipBackdrop clipFile={clipFile} tint="rgba(10, 10, 14, 0.78)" />
      <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", paddingBottom: 100 }}>
        <div style={{ position: "relative", width: 1360, backgroundColor: "#FAF7F0", border: "7px solid #09090B", boxShadow: "16px 16px 0 #09090B", padding: "46px 56px", transform: `scale(${pop})`, textAlign: "center" }}>
          <div style={{ display: "inline-block", backgroundColor: "#FBBF24", border: "4px solid #09090B", boxShadow: "6px 6px 0 #09090B", padding: "6px 26px", fontSize: 22, fontWeight: 900, color: "#09090B", letterSpacing: "0.14em", marginBottom: 18, transform: "rotate(-1.2deg)" }}>
            PREDIKSI AVENGERS: SECRET WARS
          </div>
          <div style={{ fontSize: 48, fontWeight: 900, color: "#09090B", lineHeight: 1.15, marginBottom: 34 }}>
            Di Battleworld Nanti, Shang-Chi Bakal Jadi Apa?
          </div>
          <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: 32 }}>
            <div style={{ flex: 1, backgroundColor: "#0284C7", border: "5px solid #09090B", boxShadow: "9px 9px 0 #09090B", padding: "24px 28px", transform: "rotate(-1.5deg)" }}>
              <div style={{ fontSize: 18, fontWeight: 900, color: "#BAE6FD" }}>PILIHAN A</div>
              <div style={{ fontSize: 34, fontWeight: 900, color: "#FFFFFF" }}>SEKUTU DOOM</div>
            </div>
            <div style={{ width: 78, height: 78, borderRadius: "50%", backgroundColor: "#FBBF24", border: "5px solid #09090B", display: "flex", justifyContent: "center", alignItems: "center", fontSize: 28, fontWeight: 900, color: "#09090B", flexShrink: 0 }}>
              VS
            </div>
            <div style={{ flex: 1, backgroundColor: "#DC2626", border: "5px solid #09090B", boxShadow: "9px 9px 0 #09090B", padding: "24px 28px", transform: "rotate(1.5deg)" }}>
              <div style={{ fontSize: 18, fontWeight: 900, color: "#FECACA" }}>PILIHAN B</div>
              <div style={{ fontSize: 34, fontWeight: 900, color: "#FFFFFF" }}>PEMBERONTAK K&apos;UN-LUN</div>
            </div>
          </div>
          <div style={{ marginTop: 32, fontSize: 24, fontWeight: 900, color: "#334155", letterSpacing: "0.08em" }}>
            TULIS TEORI KALIAN DI KOLOM KOMENTAR &amp; SUBSCRIBE!
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ============================================================================
// PORTRAIT INFOGRAPHICS (FULL-SCREEN COMIC COVER + VERIFIED CUTAWAYS + AUTO-DODGE)
// ============================================================================
const PortraitInfographicCard: React.FC<{ kind: string; clipFile: string }> = ({
  kind,
  clipFile,
}) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 13, stiffness: 165 } });

  // FULL-SCREEN 9:16 COMIC COVER (Master of Kung Fu #1)
  if (kind === "cover_master_kung_fu_full") {
    return (
      <FullScreenComicCover
        coverImage="shang-chi-secret-wars/cover_master_kung_fu.jpg"
        issueBadge="MASTER OF KUNG FU #1 (2015)"
        subtitleTag="DOMAIN K'UN-LUN • BATTLEWORLD"
        isPortrait
      />
    );
  }

  // PORTRAIT KINETIC QUOTE PATTERN INTERRUPT
  if (kind === "kinetic_quote_tidak_ada") {
    const slam = spring({ frame, fps, config: { damping: 10, stiffness: 220 } });
    return (
      <AbsoluteFill style={{ backgroundColor: "#06080E", justifyContent: "center", alignItems: "center", paddingBottom: 380 }}>
        <div style={{ position: "absolute", opacity: 0.35 }}>
          <TenRingsHaloSVG size={620} rotationDeg={frame * 4} />
        </div>
        <div style={{ transform: `scale(${interpolate(slam, [0, 1], [1.4, 1])})`, textAlign: "center", padding: "0 48px" }}>
          <div style={{ fontSize: 30, fontWeight: 900, color: "#38BDF8", letterSpacing: "0.16em", marginBottom: 14 }}>
            ADA FRAME SHANG-CHI TEWAS?
          </div>
          <div style={{ fontSize: 120, fontWeight: 900, color: "#FDE047", WebkitTextStroke: "10px #09090B", paintOrder: "stroke fill", lineHeight: 1.0 }}>
            TIDAK ADA!
          </div>
        </div>
      </AbsoluteFill>
    );
  }

  // PORTRAIT FREEZE-FRAME + RED MARKER CIRCLE
  if (kind === "freeze_beacon_detail") {
    const draw = interpolate(frame, [6, 36], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
    return (
      <AbsoluteFill style={{ backgroundColor: "#06080D", overflow: "hidden" }}>
        <Img
          src={staticFile("shang-chi-secret-wars/still_beacon.jpg")}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "78% 45%",
            transform: `scale(${interpolate(frame, [0, Math.max(1, durationInFrames)], [1.04, 1.12])})`,
            filter: "saturate(0.75) brightness(0.78)",
          }}
        />
        <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
          <ellipse
            cx={680}
            cy={760}
            rx={220}
            ry={190}
            fill="none"
            stroke="#EF4444"
            strokeWidth={14}
            strokeDasharray={1300}
            strokeDashoffset={1300 * (1 - draw)}
          />
        </svg>
        <div style={{ position: "absolute", top: 210, left: 56, right: 56, backgroundColor: "#FAF7F0", border: "5px solid #09090B", boxShadow: "9px 9px 0 #09090B", padding: "18px 24px", transform: `scale(${pop}) rotate(-1deg)` }}>
          <div style={{ fontSize: 20, fontWeight: 900, color: "#DC2626" }}>MISTERI POST-CREDITS 2021</div>
          <div style={{ fontSize: 34, fontWeight: 900, color: "#09090B", marginTop: 4 }}>SINYAL BEACON TEN RINGS AKTIF!</div>
        </div>
      </AbsoluteFill>
    );
  }

  // PORTRAIT 4-HERO CROSS-MOVIE CUTAWAY GRID
  if (kind === "four_heroes_lineup") {
    const heroes = [
      { name: "SHANG-CHI", img: "shang-chi-secret-wars/char_shangchi.jpg", pos: "center 12%", bg: "#FBBF24" },
      { name: "NAMOR", img: "shang-chi-secret-wars/char_namor.jpg", pos: "center 15%", bg: "#38BDF8" },
      { name: "MAGNETO", img: "shang-chi-secret-wars/char_magneto.jpg", pos: "center 18%", bg: "#EF4444" },
      { name: "SENTRY", img: "shang-chi-secret-wars/char_sentry.jpg", pos: "center 14%", bg: "#F59E0B" },
    ];
    return (
      <AbsoluteFill>
        <BlurredClipBackdrop clipFile={clipFile} tint="rgba(8, 12, 22, 0.84)" />
        <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", padding: "120px 56px 430px" }}>
          <div style={{ backgroundColor: "#38BDF8", border: "5px solid #09090B", boxShadow: "7px 7px 0 #09090B", padding: "8px 24px", marginBottom: 24, fontSize: 26, fontWeight: 900, color: "#09090B" }}>
            PENAHAN INCURSION EARTH-616 &amp; 828
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 22, width: "100%" }}>
            {heroes.map((h, i) => (
              <div key={h.name} style={{ backgroundColor: "#FAF7F0", border: "5px solid #09090B", boxShadow: "8px 8px 0 #09090B", overflow: "hidden", transform: `scale(${pop}) rotate(${i % 2 === 0 ? -1 : 1}deg)` }}>
                <div style={{ height: 270, overflow: "hidden", backgroundColor: "#0F172A" }}>
                  <Img src={staticFile(h.img)} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: h.pos }} />
                </div>
                <div style={{ backgroundColor: h.bg, borderTop: "4px solid #09090B", padding: "10px 12px", textAlign: "center", fontSize: 26, fontWeight: 900, color: "#09090B" }}>
                  {h.name}
                </div>
              </div>
            ))}
          </div>
        </AbsoluteFill>
      </AbsoluteFill>
    );
  }

  // PORTRAIT DETECTIVE STATUS (Verified 2x2 Polaroids)
  if (kind === "detective_status") {
    const cards = [
      { name: "THOR", dead: true, img: "shang-chi-secret-wars/char_thor.jpg", pos: "center 18%" },
      { name: "CYCLOPS", dead: true, img: "shang-chi-secret-wars/char_cyclops.jpg", pos: "center 28%" },
      { name: "ANT-MAN", dead: true, img: "shang-chi-secret-wars/char_antman.jpg", pos: "center 20%" },
      { name: "SHANG-CHI", dead: false, img: "shang-chi-secret-wars/char_shangchi.jpg", pos: "center 12%" },
    ];
    return (
      <AbsoluteFill>
        <BlurredClipBackdrop clipFile={clipFile} tint="rgba(22, 36, 29, 0.84)" />
        <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", padding: "120px 56px 430px" }}>
          <div style={{ backgroundColor: "#FBBF24", border: "5px solid #09090B", boxShadow: "7px 7px 0 #09090B", padding: "8px 24px", marginBottom: 24, fontSize: 26, fontWeight: 900, color: "#09090B" }}>
            STATUS DI AVENGERS: DOOMSDAY
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24, width: "100%" }}>
            {cards.map((c, idx) => (
              <div key={c.name} style={{ position: "relative", backgroundColor: "#F2EFE7", padding: "12px 12px 24px", border: c.dead ? "3px solid #D6D3C9" : "5px solid #FBBF24", boxShadow: "0 14px 28px rgba(0,0,0,0.5)", transform: `scale(${pop}) rotate(${idx % 2 === 0 ? -1.5 : 1.5}deg)` }}>
                <div style={{ height: 220, overflow: "hidden", border: "2px solid #27272A" }}>
                  <Img src={staticFile(c.img)} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: c.pos, filter: c.dead ? "grayscale(100%)" : "none" }} />
                </div>
                <div style={{ marginTop: 12, fontFamily: "Georgia, serif", fontStyle: "italic", fontSize: 26, fontWeight: 900, color: "#18181B", textAlign: "center" }}>
                  {c.name}
                </div>
                <div style={{ position: "absolute", bottom: 64, left: "50%", transform: "translateX(-50%) rotate(-8deg)", border: `3px double ${c.dead ? "#B91C1C" : "#1D4ED8"}`, backgroundColor: c.dead ? "rgba(254,226,226,0.94)" : "rgba(254,243,199,0.96)", color: c.dead ? "#B91C1C" : "#1D4ED8", padding: "4px 12px", fontSize: 18, fontWeight: 900, whiteSpace: "nowrap" }}>
                  {c.dead ? "GUGUR" : "MISTERI / ?"}
                </div>
              </div>
            ))}
          </div>
        </AbsoluteFill>
      </AbsoluteFill>
    );
  }

  // PORTRAIT BATTLEWORLD IG + ANIMATED HIGHLIGHTER
  if (kind === "battleworld_ig") {
    const highlightW = interpolate(frame, [14, 44], [0, 100], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
    return (
      <AbsoluteFill>
        <BlurredClipBackdrop clipFile={clipFile} tint="rgba(10, 12, 22, 0.80)" />
        <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", padding: "120px 56px 430px" }}>
          <div style={{ width: "100%", backgroundColor: "#FAF7F0", border: "6px solid #09090B", boxShadow: "12px 12px 0 #09090B", padding: "32px 30px", transform: `scale(${pop}) rotate(-1deg)`, textAlign: "center" }}>
            <div style={{ display: "inline-block", backgroundColor: "#DC2626", color: "#FFF", border: "3px solid #09090B", padding: "6px 18px", fontSize: 20, fontWeight: 900, marginBottom: 16 }}>
              PROFIL INSTAGRAM RESMI MARVEL
            </div>
            <div style={{ fontSize: 24, fontWeight: 800, color: "#475569" }}>LOKASI SHANG-CHI DIUBAH KE:</div>
            <div style={{ fontSize: 66, fontWeight: 900, color: "#09090B", margin: "6px 0 18px" }}>BATTLEWORLD</div>
            <div style={{ position: "relative", border: "4px solid #09090B", padding: "12px 16px" }}>
              <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: `${highlightW}%`, backgroundColor: "#FDE047" }} />
              <span style={{ position: "relative", zIndex: 1, fontSize: 28, fontWeight: 900, color: "#09090B", fontStyle: "italic" }}>
                &ldquo;ALL HAIL GOD EMPEROR DOOM&rdquo;
              </span>
            </div>
            <div style={{ marginTop: 20, fontSize: 24, fontWeight: 900, color: "#0284C7" }}>
              AVENGERS: SECRET WARS • DESEMBER 2027
            </div>
          </div>
        </AbsoluteFill>
      </AbsoluteFill>
    );
  }

  // PORTRAIT OUTRO DEBATE
  return (
    <AbsoluteFill>
      <BlurredClipBackdrop clipFile={clipFile} tint="rgba(10, 10, 16, 0.78)" />
      <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", padding: "120px 56px 430px" }}>
        <div style={{ width: "100%", backgroundColor: "#FAF7F0", border: "6px solid #09090B", boxShadow: "12px 12px 0 #09090B", padding: "36px 32px", transform: `scale(${pop})`, textAlign: "center" }}>
          <div style={{ display: "inline-block", backgroundColor: "#FBBF24", border: "4px solid #09090B", padding: "6px 20px", fontSize: 20, fontWeight: 900, color: "#09090B", marginBottom: 16 }}>
            TEORI SECRET WARS
          </div>
          <div style={{ fontSize: 40, fontWeight: 900, color: "#09090B", lineHeight: 1.18, marginBottom: 26 }}>
            Nasib Shang-Chi di Battleworld?
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
            <div style={{ backgroundColor: "#0284C7", border: "5px solid #09090B", boxShadow: "7px 7px 0 #09090B", padding: "18px 20px", color: "#FFF", fontSize: 30, fontWeight: 900, transform: "rotate(-1.2deg)" }}>
              SEKUTU DOOM
            </div>
            <div style={{ backgroundColor: "#DC2626", border: "5px solid #09090B", boxShadow: "7px 7px 0 #09090B", padding: "18px 20px", color: "#FFF", fontSize: 30, fontWeight: 900, transform: "rotate(1.2deg)" }}>
              PEMBERONTAK K&apos;UN-LUN
            </div>
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ============================================================================
// MAIN LANDSCAPE COMPOSITION (1920 x 1080, 30fps, ~10.5 min)
// ============================================================================
export const ShangChiSecretWarsLandscape: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const progressPct = (frame / Math.max(1, durationInFrames - 1)) * 100;
  const hickmanFrom = Math.round(SHANG_CHI_LANDSCAPE_DATA.hickmanStartSec * fps);

  return (
    <AbsoluteFill style={{ backgroundColor: "#05070C" }}>
      <Audio src={staticFile(SHANG_CHI_LANDSCAPE_DATA.audioFile)} />

      {SHANG_CHI_LANDSCAPE_DATA.segments.map((seg, idx) => (
        <Sequence key={idx} from={seg.fromFrame} durationInFrames={seg.durationInFrames}>
          {seg.type === "clip" ? (
            <LandscapeClipLayer
              clipFile={seg.clipFile}
              zoomDir={seg.zoomDir === "out" ? "out" : "in"}
              panDir={seg.panDir === "left" ? "left" : seg.panDir === "right" ? "right" : "center"}
              duration={seg.durationInFrames}
              moodFilter={SECTION_MOOD_FILTER[seg.sectionId] || "contrast(1.06) saturate(1.12)"}
            />
          ) : (
            <LandscapeInfographicCard
              kind={seg.infoKind || "detective_status"}
              clipFile={seg.clipFile}
            />
          )}
          {seg.ringTransition && <TenRingsTransitionOverlay />}
        </Sequence>
      ))}

      {SHANG_CHI_LANDSCAPE_DATA.sections.map((sec) => (
        <Sequence key={sec.id} from={Math.round(sec.startSec * fps)} durationInFrames={142}>
          <TenRingsLowerThird label={sec.chapterLabel} title={sec.chapterTitle} />
        </Sequence>
      ))}

      <Sequence from={hickmanFrom} durationInFrames={185}>
        <PersonMentionPopUp
          image="shang-chi-secret-wars/jonathan_hickman.jpg"
          name="Jonathan Hickman"
          role="Penulis Avengers & Secret Wars (2015)"
        />
      </Sequence>

      <AbsoluteFill
        style={{
          background: "radial-gradient(circle, rgba(0,0,0,0) 56%, rgba(0,0,0,0.48) 100%)",
          pointerEvents: "none",
        }}
      />

      <TenRingsLandscapeSubtitle />

      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 5, backgroundColor: "rgba(255,255,255,0.12)", zIndex: 60 }}>
        <div style={{ width: `${progressPct}%`, height: "100%", background: "linear-gradient(90deg, #38BDF8 0%, #FBBF24 70%, #F97316 100%)" }} />
      </div>
    </AbsoluteFill>
  );
};

const LandscapeClipLayer: React.FC<{
  clipFile: string;
  zoomDir: "in" | "out";
  panDir: "left" | "right" | "center";
  duration: number;
  moodFilter: string;
}> = ({ clipFile, zoomDir, panDir, duration, moodFilter }) => {
  const frame = useCurrentFrame();
  const scale = interpolate(frame, [0, Math.max(1, duration)], zoomDir === "in" ? [1.04, 1.12] : [1.12, 1.04], { extrapolateRight: "clamp" });
  const tx = interpolate(frame, [0, Math.max(1, duration)], panDir === "left" ? [16, -16] : panDir === "right" ? [-16, 16] : [0, 0], { extrapolateRight: "clamp" });
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <Loop durationInFrames={CLIP_DURATION_FRAMES}>
        <OffthreadVideo
          src={staticFile(clipFile)}
          muted
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            transform: `scale(${scale}) translateX(${tx}px)`,
            filter: moodFilter,
          }}
        />
      </Loop>
    </AbsoluteFill>
  );
};

// ============================================================================
// MAIN PORTRAIT COMPOSITION (1080 x 1920, 30fps, ~68s)
// ============================================================================
export const ShangChiSecretWarsPortrait: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const activeSeg = SHANG_CHI_PORTRAIT_DATA.segments.find(
    (s) => frame >= s.fromFrame && frame < s.fromFrame + s.durationInFrames
  );
  const isInfographicActive = activeSeg?.type === "infographic";
  const progressPct = (frame / Math.max(1, durationInFrames - 1)) * 100;

  return (
    <AbsoluteFill style={{ backgroundColor: "#05070C" }}>
      <Audio src={staticFile(SHANG_CHI_PORTRAIT_DATA.audioFile)} />

      {SHANG_CHI_PORTRAIT_DATA.segments.map((seg, idx) => (
        <Sequence key={idx} from={seg.fromFrame} durationInFrames={seg.durationInFrames}>
          {seg.type === "clip" ? (
            <PortraitPanningClip
              clipFile={seg.clipFile}
              panFrom={seg.panFrom ?? 25}
              panTo={seg.panTo ?? 75}
              duration={seg.durationInFrames}
            />
          ) : (
            <PortraitInfographicCard
              kind={seg.infoKind || "detective_status"}
              clipFile={seg.clipFile}
            />
          )}
          {seg.ringTransition && <TenRingsTransitionOverlay isPortrait />}
        </Sequence>
      ))}

      <div style={{ position: "absolute", top: 52, left: 0, right: 0, display: "flex", justifyContent: "center", pointerEvents: "none", zIndex: 50 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12, backgroundColor: "rgba(9, 11, 18, 0.85)", border: "3px solid #FBBF24", boxShadow: "5px 5px 0 #09090B", padding: "8px 22px" }}>
          <TenRingsHaloSVG size={32} rotationDeg={frame * 2.5} />
          <span style={{ fontFamily: "Inter, sans-serif", fontSize: 22, fontWeight: 900, color: "#FDE047", letterSpacing: "0.1em" }}>
            SHANG-CHI • SECRET WARS
          </span>
        </div>
      </div>

      <TenRingsPortraitWordCaption isInfographicActive={isInfographicActive} />

      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 8, backgroundColor: "rgba(255,255,255,0.14)", zIndex: 70 }}>
        <div style={{ width: `${progressPct}%`, height: "100%", background: "linear-gradient(90deg, #38BDF8 0%, #FBBF24 70%, #F97316 100%)" }} />
      </div>
    </AbsoluteFill>
  );
};

const PortraitPanningClip: React.FC<{
  clipFile: string;
  panFrom: number;
  panTo: number;
  duration: number;
}> = ({ clipFile, panFrom, panTo, duration }) => {
  const frame = useCurrentFrame();
  const objX = interpolate(frame, [0, Math.max(1, duration)], [panFrom, panTo], { extrapolateRight: "clamp" });
  const scale = interpolate(frame, [0, Math.max(1, duration)], [1.08, 1.16], { extrapolateRight: "clamp" });
  const tilt = Math.sin(frame * 0.04) * 0.55;

  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <Loop durationInFrames={CLIP_DURATION_FRAMES}>
        <OffthreadVideo
          src={staticFile(clipFile)}
          muted
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: `${objX}% 45%`,
            transform: `scale(${scale}) rotate(${tilt}deg)`,
            filter: "contrast(1.08) saturate(1.15)",
          }}
        />
      </Loop>
      <AbsoluteFill
        style={{
          background: "linear-gradient(180deg, rgba(0,0,0,0.45) 0%, rgba(0,0,0,0.08) 35%, rgba(0,0,0,0.08) 68%, rgba(0,0,0,0.58) 100%)",
        }}
      />
    </AbsoluteFill>
  );
};

// ============================================================================
// YOUTUBE THUMBNAIL (1280 x 720 STILL)
// ============================================================================
export const ShangChiSecretWarsThumbnail: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#07090F", overflow: "hidden" }}>
      <Img
        src={staticFile("shang-chi-secret-wars/char_shangchi.jpg")}
        style={{
          position: "absolute",
          right: 0,
          top: 0,
          width: "56%",
          height: "100%",
          objectFit: "cover",
          objectPosition: "center 10%",
          filter: "contrast(1.12) saturate(1.18)",
        }}
      />
      <AbsoluteFill
        style={{
          background: "linear-gradient(90deg, rgba(6,9,18,0.94) 0%, rgba(6,9,18,0.72) 48%, rgba(6,9,18,0.18) 100%)",
        }}
      />
      <div style={{ position: "absolute", right: 16, top: 210 }}>
        <TenRingsHaloSVG size={460} rotationDeg={18} color="#FBBF24" secondaryColor="#38BDF8" opacity={0.55} />
      </div>

      <div style={{ position: "absolute", left: 56, top: 72, bottom: 72, width: 720, display: "flex", flexDirection: "column", justifyContent: "center", gap: 18 }}>
        <div style={{ alignSelf: "flex-start", backgroundColor: "#DC2626", border: "5px solid #09090B", boxShadow: "7px 7px 0 #09090B", padding: "8px 24px", fontSize: 28, fontWeight: 900, color: "#FFFFFF", letterSpacing: "0.08em", transform: "rotate(-2deg)" }}>
          BUKTI BARU BATTLEWORLD!
        </div>
        <div style={{ fontSize: 96, fontWeight: 900, lineHeight: 0.96, color: "#FDE047", WebkitTextStroke: "10px #09090B", paintOrder: "stroke fill", textShadow: "0 10px 0 #09090B" }}>
          SHANG-CHI
          <br />
          <span style={{ color: "#FFFFFF" }}>MASIH HIDUP?!</span>
        </div>
        <div style={{ alignSelf: "flex-start", backgroundColor: "#FBBF24", border: "5px solid #09090B", boxShadow: "8px 8px 0 #09090B", padding: "10px 26px", fontSize: 32, fontWeight: 900, color: "#09090B", marginTop: 8 }}>
          TEN RINGS → SECRET WARS 2027
        </div>
      </div>
    </AbsoluteFill>
  );
};
