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
import { NARUTO_SHADOW_DATA } from "./data/narutoShadowRisingData";

const CLIP_DURATION_FRAMES = 112;

const NARUTO_ORANGE_REGEX =
  /NARUTO|SHADOW|RISING|KISHIMOTO|HOKAGE|HASHIRAMA|KONOHA|SHINOBI|JUTSU|TERLARANG|KINDAN|TIM|TUJUH|2027|JUMP|FESTA|KURAMA/i;
const RASENGAN_CYAN_REGEX =
  /SASUKE|SAKURA|BORUTO|MANGA|CHAPTER|699|700|LIVE-ACTION|CRETTON|MADARA|BAYANGAN|SKETSA|PERANG|KAGUYA|LIONSGATE|SONY/i;

const SECTION_MOOD_FILTER: Record<string, string> = {
  n1_hook: "contrast(1.12) saturate(1.08)",
  n2_timeline: "contrast(1.10) sepia(0.12)",
  n3_trailer: "contrast(1.18) brightness(0.95)",
  n4_hashirama: "contrast(1.12) sepia(0.18) saturate(1.1)",
  n5_liveaction: "contrast(1.08) saturate(1.15)",
  n6_outro: "contrast(1.12) saturate(1.12)",
};

// ============================================================================
// NARUTO SHURIKEN / CHAKRA SPIRAL SVG & TRANSITION
// ============================================================================
const ChakraShurikenSVG: React.FC<{
  size: number;
  rotationDeg: number;
  primary?: string;
  secondary?: string;
  opacity?: number;
}> = ({
  size,
  rotationDeg,
  primary = "#F97316",
  secondary = "#38BDF8",
  opacity = 0.9,
}) => {
  const cx = size / 2;
  const cy = size / 2;
  const r = size * 0.4;
  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      style={{
        opacity,
        transform: `rotate(${rotationDeg}deg)`,
        filter: `drop-shadow(0 0 14px ${primary})`,
      }}
    >
      {/* Outer Rasengan/Chakra spiral dashed rings */}
      <circle
        cx={cx}
        cy={cy}
        r={r}
        fill="none"
        stroke={primary}
        strokeWidth={Math.max(3, size * 0.018)}
        strokeDasharray="28 12"
      />
      <circle
        cx={cx}
        cy={cy}
        r={r * 0.72}
        fill="none"
        stroke={secondary}
        strokeWidth={Math.max(2, size * 0.014)}
        strokeDasharray="16 10"
      />
      {/* 4-Blade Fuma Shuriken */}
      {[0, 90, 180, 270].map((deg) => (
        <path
          key={deg}
          d={`M ${cx} ${cy - r * 0.22} Q ${cx + r * 0.25} ${cy - r * 0.55} ${cx} ${cy - r * 0.98} Q ${cx - r * 0.16} ${cy - r * 0.55} ${cx - r * 0.22} ${cy - r * 0.22} Z`}
          fill={deg % 180 === 0 ? primary : secondary}
          stroke="#09090B"
          strokeWidth={Math.max(2, size * 0.01)}
          transform={`rotate(${deg} ${cx} ${cy})`}
          opacity={0.92}
        />
      ))}
      <circle cx={cx} cy={cy} r={r * 0.17} fill="#09090B" stroke="#FFFBEB" strokeWidth={Math.max(2, size * 0.014)} />
    </svg>
  );
};

const ShurikenMangaTransition: React.FC<{ isPortrait?: boolean }> = ({
  isPortrait = false,
}) => {
  const frame = useCurrentFrame();
  if (frame > 15) return null;
  const p = interpolate(frame, [0, 14], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const opacity = interpolate(frame, [0, 4, 14], [0.88, 0.5, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const scale = interpolate(p, [0, 1], [0.3, isPortrait ? 2.5 : 3.0]);
  const rot = interpolate(p, [0, 1], [0, 220]);

  return (
    <AbsoluteFill style={{ pointerEvents: "none", justifyContent: "center", alignItems: "center", overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(circle, rgba(249,115,22,0.45) 0%, rgba(56,189,248,0.22) 48%, rgba(0,0,0,0) 78%)",
          opacity,
        }}
      />
      <div style={{ transform: `scale(${scale})`, opacity }}>
        <ChakraShurikenSVG size={isPortrait ? 520 : 640} rotationDeg={rot} />
      </div>
    </AbsoluteFill>
  );
};

// ============================================================================
// LOWER THIRD & PERSON MENTION POP-UP (MANGA INK STYLE)
// ============================================================================
const ShinobiLowerThird: React.FC<{ label: string; title: string }> = ({ label, title }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame, fps, config: { damping: 14, stiffness: 165 } });
  const exit = interpolate(frame, [115, 138], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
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
        outline: "3px solid #F97316",
        boxShadow: "8px 8px 0px #09090B",
        padding: "12px 24px 12px 16px",
        zIndex: 40,
      }}
    >
      <ChakraShurikenSVG size={52} rotationDeg={frame * 3.2} />
      <div style={{ display: "flex", flexDirection: "column" }}>
        <span style={{ fontFamily: "Inter, sans-serif", fontSize: 15, fontWeight: 900, letterSpacing: "0.14em", color: "#FB923C", textTransform: "uppercase" }}>
          {label}
        </span>
        <span style={{ fontFamily: "Inter, sans-serif", fontSize: 26, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.15 }}>
          {title}
        </span>
      </div>
    </div>
  );
};

const PersonMentionPopUp: React.FC<{
  image: string;
  tag: string;
  name: string;
  role: string;
  isPortrait?: boolean;
}> = ({ image, tag, name, role, isPortrait = false }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame, fps, config: { damping: 12, stiffness: 155 } });
  const exit = interpolate(frame, [145, 170], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  if (exit <= 0.01) return null;

  return (
    <div
      style={{
        position: "absolute",
        right: isPortrait ? 36 : 56,
        top: isPortrait ? 132 : 52,
        transform: `translateX(${interpolate(enter, [0, 1], [140, 0])}px) rotate(1.2deg)`,
        opacity: enter * exit,
        display: "flex",
        alignItems: "center",
        gap: 16,
        backgroundColor: "#FAF7F0",
        border: "5px solid #09090B",
        boxShadow: "9px 9px 0px #09090B",
        padding: isPortrait ? "10px 18px 10px 10px" : "14px 24px 14px 14px",
        zIndex: 55,
      }}
    >
      <div style={{ width: isPortrait ? 76 : 96, height: isPortrait ? 76 : 96, border: "4px solid #09090B", overflow: "hidden", flexShrink: 0, backgroundColor: "#111827" }}>
        <Img src={staticFile(image)} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center 18%" }} />
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 3 }}>
        <div style={{ display: "inline-block", alignSelf: "flex-start", backgroundColor: "#F97316", border: "2px solid #09090B", padding: "2px 10px", fontSize: isPortrait ? 12 : 13, fontWeight: 900, color: "#FFFFFF", letterSpacing: "0.08em" }}>
          {tag}
        </div>
        <div style={{ fontSize: isPortrait ? 22 : 28, fontWeight: 900, color: "#09090B", lineHeight: 1.1 }}>{name}</div>
        <div style={{ fontSize: isPortrait ? 14 : 17, fontWeight: 700, color: "#334155" }}>{role}</div>
      </div>
    </div>
  );
};

// ============================================================================
// NARUTO & MANGA SUBTITLES (LANDSCAPE BOTTOM-CENTER & PORTRAIT AUTO-DODGE)
// ============================================================================
const NarutoLandscapeSubtitle: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const active = NARUTO_SHADOW_DATA.landscape.subtitles.find((s) => t >= s.startSec && t <= s.endSec + 0.12);
  if (!active) return null;

  const localF = Math.max(0, Math.round((t - active.startSec) * fps));
  const rise = spring({ frame: localF, fps, config: { damping: 16, stiffness: 220 } });
  const words = active.text.split(/\s+/);

  return (
    <div
      style={{
        position: "absolute",
        bottom: 44,
        left: 110,
        right: 110,
        display: "flex",
        justifyContent: "center",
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
          backgroundColor: "rgba(9, 11, 18, 0.82)",
          borderBottom: "4px solid #F97316",
          padding: "10px 26px",
          borderRadius: 10,
          boxShadow: "0 10px 28px rgba(0,0,0,0.65)",
          maxWidth: 1480,
        }}
      >
        {words.map((w, idx) => {
          const isOrange = NARUTO_ORANGE_REGEX.test(w);
          const isCyan = !isOrange && RASENGAN_CYAN_REGEX.test(w);
          const color = isOrange ? "#FB923C" : isCyan ? "#38BDF8" : "#FFFFFF";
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
                textShadow: isOrange
                  ? "0 0 18px rgba(249,115,22,0.8)"
                  : isCyan
                  ? "0 0 18px rgba(56,189,248,0.8)"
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

const NarutoPortraitWordCaption: React.FC<{ isInfographicActive: boolean }> = ({
  isInfographicActive,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const active = NARUTO_SHADOW_DATA.portrait.words.find((w) => t >= w.startSec && t <= w.endSec + 0.04);
  if (!active) return null;

  const localF = Math.max(0, Math.round((t - active.startSec) * fps));
  const pop = spring({ frame: localF, fps, config: { damping: 11, stiffness: 260, mass: 0.6 } });
  const clean = active.text.toUpperCase();
  const isOrange = NARUTO_ORANGE_REGEX.test(clean);
  const isCyan = !isOrange && RASENGAN_CYAN_REGEX.test(clean);
  const color = isOrange ? "#FB923C" : isCyan ? "#38BDF8" : "#FFFFFF";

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
      {(isOrange || isCyan) && (
        <div style={{ position: "absolute", transform: `scale(${interpolate(pop, [0, 1], [0.4, 1.15])})`, opacity: interpolate(pop, [0, 1], [0.95, 0.35]) }}>
          <ChakraShurikenSVG size={260} rotationDeg={localF * 10} primary={isOrange ? "#F97316" : "#38BDF8"} secondary={isOrange ? "#FDE047" : "#F97316"} opacity={0.75} />
        </div>
      )}
      <span
        style={{
          fontFamily: "'Montserrat', Inter, system-ui, sans-serif",
          fontSize: clean.length > 10 ? 72 : 90,
          fontWeight: 900,
          color,
          WebkitTextStroke: "14px #09090B",
          paintOrder: "stroke fill",
          textShadow: isOrange
            ? "0 0 32px rgba(249,115,22,0.9), 0 8px 0 #09090B"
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
// BLURRED CLIP BACKDROP & FULL-SCREEN MANGA COVER
// ============================================================================
const BlurredClipBackdrop: React.FC<{ clipFile: string; tint?: string }> = ({
  clipFile,
  tint = "rgba(9, 12, 18, 0.78)",
}) => {
  const frame = useCurrentFrame();
  const scale = interpolate(frame, [0, 450], [1.08, 1.16], { extrapolateRight: "clamp" });
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <Loop durationInFrames={CLIP_DURATION_FRAMES}>
        <OffthreadVideo
          src={staticFile(clipFile)}
          muted
          style={{ width: "100%", height: "100%", objectFit: "cover", transform: `scale(${scale})`, filter: "blur(14px) contrast(1.1)" }}
        />
      </Loop>
      <AbsoluteFill style={{ backgroundColor: tint }} />
    </AbsoluteFill>
  );
};

const FullScreenMangaCover: React.FC<{
  coverImage: string;
  issueBadge: string;
  subtitleTag: string;
  isPortrait?: boolean;
}> = ({ coverImage, issueBadge, subtitleTag, isPortrait = false }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 14, stiffness: 150 } });
  const zoom = interpolate(frame, [0, Math.max(1, durationInFrames)], [1.02, 1.12], { extrapolateRight: "clamp" });

  if (isPortrait) {
    return (
      <AbsoluteFill style={{ backgroundColor: "#06080D", overflow: "hidden" }}>
        <Img src={staticFile(coverImage)} style={{ width: "100%", height: "100%", objectFit: "cover", transform: `scale(${zoom})` }} />
        <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,0.45) 0%, rgba(0,0,0,0) 24%, rgba(0,0,0,0) 64%, rgba(0,0,0,0.75) 100%)" }} />
        <div style={{ position: "absolute", top: 132, left: 44, transform: `scale(${pop}) rotate(-2deg)`, backgroundColor: "#F97316", border: "5px solid #09090B", boxShadow: "8px 8px 0 #09090B", padding: "10px 22px" }}>
          <div style={{ fontSize: 22, fontWeight: 900, color: "#FFFFFF" }}>📖 {issueBadge}</div>
          <div style={{ fontSize: 16, fontWeight: 800, color: "#FFF7ED" }}>{subtitleTag}</div>
        </div>
      </AbsoluteFill>
    );
  }

  return (
    <AbsoluteFill style={{ backgroundColor: "#06080D", overflow: "hidden" }}>
      <Img src={staticFile(coverImage)} style={{ width: "100%", height: "100%", objectFit: "cover", transform: `scale(${zoom * 1.06})`, filter: "brightness(0.42) blur(8px) saturate(1.25)" }} />
      <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", paddingBottom: 60 }}>
        <div style={{ height: 910, aspectRatio: "0.66", border: "8px solid #09090B", outline: "4px solid #F97316", boxShadow: "0 28px 70px rgba(0,0,0,0.85)", overflow: "hidden", transform: `scale(${pop * interpolate(frame, [0, Math.max(1, durationInFrames)], [0.98, 1.05])})` }}>
          <Img src={staticFile(coverImage)} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        </div>
      </AbsoluteFill>
      <div style={{ position: "absolute", left: 64, bottom: 138, transform: `scale(${pop}) rotate(-1.5deg)`, backgroundColor: "#F97316", border: "5px solid #09090B", boxShadow: "9px 9px 0 #09090B", padding: "12px 26px" }}>
        <div style={{ fontSize: 28, fontWeight: 900, color: "#FFFFFF" }}>📖 {issueBadge}</div>
        <div style={{ fontSize: 19, fontWeight: 800, color: "#FFF7ED" }}>{subtitleTag}</div>
      </div>
    </AbsoluteFill>
  );
};

// ============================================================================
// LANDSCAPE INFOGRAPHICS (NARUTO & MANGA EDITION — ALL 8 ANTI-MONOTONY MODES)
// ============================================================================
const NarutoLandscapeInfographic: React.FC<{ kind: string; clipFile: string }> = ({
  kind,
  clipFile,
}) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 14, stiffness: 155 } });

  if (kind === "manga_cover_vol1") {
    return (
      <FullScreenMangaCover
        coverImage="naruto-shadow-rising/cover_naruto_vol1.jpg"
        issueBadge="NARUTO VOL. 1 → SHADOW RISING (2027)"
        subtitleTag="MASASHI KISHIMOTO KEMBALI MENULIS & MENGGAMBAR!"
      />
    );
  }
  if (kind === "manga_cover_vol72") {
    return (
      <FullScreenMangaCover
        coverImage="naruto-shadow-rising/cover_naruto_vol72.jpg"
        issueBadge="CELAH WAKTU: CHAPTER 699 → 700"
        subtitleTag="SEBELUM NARUTO RESMI JADI HOKAGE KETUJUH!"
      />
    );
  }

  // KINETIC QUOTES (Pattern Interrupt)
  if (kind === "kinetic_quote_era_emas" || kind === "kinetic_quote_shadow") {
    const isShadow = kind === "kinetic_quote_shadow";
    const slam = spring({ frame, fps, config: { damping: 10, stiffness: 220 } });
    return (
      <AbsoluteFill style={{ backgroundColor: "#06080E", justifyContent: "center", alignItems: "center", overflow: "hidden" }}>
        <div style={{ position: "absolute", opacity: 0.34 }}>
          <ChakraShurikenSVG size={820} rotationDeg={frame * 4} primary={isShadow ? "#EF4444" : "#F97316"} secondary="#38BDF8" />
        </div>
        <div style={{ transform: `scale(${interpolate(slam, [0, 1], [1.42, 1])})`, textAlign: "center", padding: "0 100px" }}>
          <div style={{ fontSize: 34, fontWeight: 900, color: "#38BDF8", letterSpacing: "0.2em", marginBottom: 14 }}>
            {isShadow ? "RAHASIA BERDIRINYA KONOHA" : "LATAR WAKTU RESMI MANGA"}
          </div>
          <div style={{ fontSize: isShadow ? 124 : 136, fontWeight: 900, color: "#FB923C", WebkitTextStroke: "10px #09090B", paintOrder: "stroke fill", textShadow: "0 0 42px rgba(249,115,22,0.75)", lineHeight: 1.02 }}>
            {isShadow ? "SHADOW RISING" : "CH. 699 → 700"}
          </div>
        </div>
      </AbsoluteFill>
    );
  }

  // FREEZE-FRAME + RED MARKER CIRCLE ON KANJI "KINDAN NO JUTSU"
  if (kind === "freeze_kanji_detail") {
    const draw = interpolate(frame, [8, 42], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
    return (
      <AbsoluteFill style={{ backgroundColor: "#0B0D12", overflow: "hidden" }}>
        <Loop durationInFrames={CLIP_DURATION_FRAMES}>
          <OffthreadVideo
            src={staticFile("naruto-shadow-rising/clip_06.mp4")}
            muted
            style={{ width: "100%", height: "100%", objectFit: "cover", filter: "contrast(1.15) brightness(0.88)" }}
          />
        </Loop>
        <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0 }}>
          <ellipse cx={960} cy={540} rx={360} ry={165} fill="none" stroke="#DC2626" strokeWidth={14} strokeLinecap="round" strokeDasharray={1700} strokeDashoffset={1700 * (1 - draw)} />
        </svg>
        <div style={{ position: "absolute", top: 96, right: 90, transform: `scale(${pop}) rotate(1.5deg)`, backgroundColor: "#FAF7F0", border: "6px solid #09090B", boxShadow: "10px 10px 0 #09090B", padding: "20px 30px" }}>
          <div style={{ fontSize: 19, fontWeight: 900, color: "#DC2626", letterSpacing: "0.1em" }}>KANJI KUNCI DI TRAILER</div>
          <div style={{ fontSize: 38, fontWeight: 900, color: "#09090B", marginTop: 4 }}>禁断の術 = JUTSU TERLARANG!</div>
        </div>
      </AbsoluteFill>
    );
  }

  // SCROLLING TIMELINE (CH 699 -> SHADOW RISING -> CH 700)
  if (kind === "scrolling_timeline_699_700") {
    const panX = interpolate(frame, [0, Math.max(1, durationInFrames)], [220, -240], { extrapolateRight: "clamp" });
    const nodes = [
      { tag: "CHAPTER 699", title: "AKHIR PERANG SHINOBI KE-4", desc: "Duel Naruto vs Sasuke selesai, era damai baru dimulai", accent: "#38BDF8", img: "naruto-shadow-rising/still_sasuke_sketch.jpg" },
      { tag: "SHADOW RISING (2027)", title: "MISI RAHASIA TIM 7", desc: "Mengungkap rahasia gelap Hashirama Senju & Jutsu Terlarang", accent: "#F97316", img: "naruto-shadow-rising/still_naruto_sketch.jpg" },
      { tag: "CHAPTER 700", title: "HOKAGE KETUJUH", desc: "Naruto resmi memimpin Konoha sebelum memasuki era Boruto", accent: "#FDE047", img: "naruto-shadow-rising/char_naruto.jpg" },
    ];
    return (
      <AbsoluteFill>
        <BlurredClipBackdrop clipFile={clipFile} tint="rgba(10, 12, 18, 0.84)" />
        <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", paddingBottom: 110 }}>
          <div style={{ backgroundColor: "#F97316", border: "5px solid #09090B", boxShadow: "8px 8px 0 #09090B", padding: "10px 32px", marginBottom: 52, fontSize: 30, fontWeight: 900, color: "#FFFFFF" }}>
            POSISI TIMELINE RESMI NARUTO: SHADOW RISING
          </div>
          <div style={{ position: "relative", display: "flex", gap: 60, transform: `translateX(${panX}px)`, alignItems: "center" }}>
            <div style={{ position: "absolute", left: 60, right: 60, top: "50%", height: 8, backgroundColor: "#F97316", zIndex: 0 }} />
            {nodes.map((n) => (
              <div key={n.tag} style={{ position: "relative", zIndex: 2, width: 480, backgroundColor: "#FAF7F0", border: "6px solid #09090B", boxShadow: "12px 12px 0 #09090B", padding: "24px 26px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 18, marginBottom: 14 }}>
                  <div style={{ width: 88, height: 88, border: "4px solid #09090B", overflow: "hidden", flexShrink: 0 }}>
                    <Img src={staticFile(n.img)} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center 18%" }} />
                  </div>
                  <div>
                    <div style={{ display: "inline-block", backgroundColor: n.accent, border: "3px solid #09090B", padding: "3px 14px", fontSize: 20, fontWeight: 900, color: "#09090B" }}>{n.tag}</div>
                    <div style={{ fontSize: 24, fontWeight: 900, color: "#09090B", marginTop: 6 }}>{n.title}</div>
                  </div>
                </div>
                <div style={{ fontSize: 22, fontWeight: 700, color: "#334155", lineHeight: 1.35 }}>{n.desc}</div>
              </div>
            ))}
          </div>
        </AbsoluteFill>
      </AbsoluteFill>
    );
  }

  // TEAM 7 + HASHIRAMA CROSS-CHARACTER LINEUP
  if (kind === "team7_hashirama_lineup") {
    const chars = [
      { name: "NARUTO", role: "CALON HOKAGE KE-7", img: "naruto-shadow-rising/char_naruto.jpg", accent: "#F97316" },
      { name: "SASUKE", role: "BAYANGAN KONOHA", img: "naruto-shadow-rising/char_sasuke.jpg", accent: "#38BDF8" },
      { name: "SAKURA", role: "NINJA MEDIS ELIT", img: "naruto-shadow-rising/char_sakura.jpg", accent: "#F472B6" },
      { name: "HASHIRAMA", role: "DEWA SHINOBI • HOKAGE 1", img: "naruto-shadow-rising/char_hashirama.jpg", accent: "#4ADE80" },
    ];
    return (
      <AbsoluteFill>
        <BlurredClipBackdrop clipFile={clipFile} tint="rgba(8, 12, 20, 0.84)" />
        <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", padding: "60px 80px 130px" }}>
          <div style={{ backgroundColor: "#F97316", border: "5px solid #09090B", boxShadow: "8px 8px 0 #09090B", padding: "10px 32px", marginBottom: 42, fontSize: 30, fontWeight: 900, color: "#FFFFFF" }}>
            REUNI TIM 7 • MENELUSURI RAHASIA HASHIRAMA SENJU
          </div>
          <div style={{ display: "flex", gap: 32 }}>
            {chars.map((c, i) => {
              const cs = spring({ frame: Math.max(0, frame - i * 8), fps, config: { damping: 12, stiffness: 165 } });
              return (
                <div key={c.name} style={{ width: 350, backgroundColor: "#FAF7F0", border: "6px solid #09090B", boxShadow: "11px 11px 0 #09090B", transform: `scale(${cs}) rotate(${i % 2 === 0 ? -1.4 : 1.4}deg)`, overflow: "hidden" }}>
                  <div style={{ width: "100%", height: 340, backgroundColor: "#0F172A", overflow: "hidden" }}>
                    <Img src={staticFile(c.img)} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center 16%" }} />
                  </div>
                  <div style={{ backgroundColor: c.accent, borderTop: "5px solid #09090B", padding: "14px 18px", textAlign: "center" }}>
                    <div style={{ fontSize: 30, fontWeight: 900, color: "#09090B" }}>{c.name}</div>
                    <div style={{ fontSize: 16, fontWeight: 900, color: "#1E293B" }}>{c.role}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </AbsoluteFill>
      </AbsoluteFill>
    );
  }

  // SPLIT-SCREEN 50:50 (TRAILER MANGA vs HASHIRAMA KONOHA SHADOW)
  if (kind === "split_konoha_shadow") {
    const zoom = interpolate(frame, [0, Math.max(1, durationInFrames)], [1.04, 1.15]);
    return (
      <AbsoluteFill style={{ flexDirection: "row", overflow: "hidden" }}>
        <div style={{ width: "50%", height: "100%", position: "relative", overflow: "hidden" }}>
          <Loop durationInFrames={CLIP_DURATION_FRAMES}>
            <OffthreadVideo src={staticFile("naruto-shadow-rising/clip_08.mp4")} muted style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          </Loop>
          <div style={{ position: "absolute", top: 64, left: 44, backgroundColor: "#F97316", border: "5px solid #09090B", boxShadow: "7px 7px 0 #09090B", padding: "10px 24px", fontSize: 28, fontWeight: 900, color: "#FFF", transform: `scale(${pop}) rotate(-1.5deg)` }}>
            GENERASI NARUTO &amp; SASUKE
          </div>
        </div>
        <div style={{ width: "50%", height: "100%", position: "relative", overflow: "hidden", backgroundColor: "#09090B" }}>
          <Img src={staticFile("naruto-shadow-rising/char_hashirama.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center 18%", transform: `scale(${zoom})` }} />
          <div style={{ position: "absolute", top: 64, right: 44, backgroundColor: "#4ADE80", border: "5px solid #09090B", boxShadow: "7px 7px 0 #09090B", padding: "10px 24px", fontSize: 28, fontWeight: 900, color: "#09090B", transform: `scale(${pop}) rotate(1.5deg)` }}>
            BAYANGAN ERA HASHIRAMA
          </div>
        </div>
        <div style={{ position: "absolute", left: "50%", top: 0, bottom: 0, width: 10, marginLeft: -5, backgroundColor: "#F97316", boxShadow: "0 0 24px #F97316", zIndex: 20 }} />
        <div style={{ position: "absolute", left: "50%", top: "50%", transform: `translate(-50%, -50%) scale(${pop})`, width: 104, height: 104, borderRadius: "50%", backgroundColor: "#F97316", border: "6px solid #09090B", display: "flex", justifyContent: "center", alignItems: "center", fontSize: 36, fontWeight: 900, color: "#FFF", zIndex: 25 }}>
          VS
        </div>
      </AbsoluteFill>
    );
  }

  // LIVE-ACTION DISPATCH + ANIMATED YELLOW STABILO HIGHLIGHTER
  if (kind === "liveaction_dispatch") {
    const highlightW = interpolate(frame, [16, 52], [0, 100], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
    return (
      <AbsoluteFill>
        <BlurredClipBackdrop clipFile={clipFile} tint="rgba(12, 10, 18, 0.82)" />
        <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", paddingBottom: 100 }}>
          <div style={{ width: 1260, backgroundColor: "#FAF7F0", border: "6px solid #09090B", boxShadow: "14px 14px 0 #09090B", padding: "40px 50px", transform: `scale(${pop}) rotate(-0.8deg)` }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: "4px solid #09090B", paddingBottom: 16, marginBottom: 26 }}>
              <div style={{ backgroundColor: "#DC2626", color: "#FFF", border: "3px solid #09090B", padding: "6px 18px", fontSize: 20, fontWeight: 900 }}>
                KABAR PRODUKSI • LIVE-ACTION NARUTO
              </div>
              <span style={{ fontSize: 22, fontWeight: 900, color: "#EA580C" }}>LIONSGATE × SONY PICTURES</span>
            </div>
            <div style={{ display: "flex", gap: 36, alignItems: "center" }}>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 22, fontWeight: 900, color: "#475569" }}>SUTRADARA: DESTIN DANIEL CRETTON (SHANG-CHI)</div>
                <div style={{ fontSize: 54, fontWeight: 900, color: "#09090B", lineHeight: 1.08, marginTop: 8 }}>
                  MEMICU LAHIRNYA SHADOW RISING!
                </div>
                <div style={{ position: "relative", display: "inline-block", marginTop: 22, padding: "10px 22px", border: "4px solid #09090B" }}>
                  <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: `${highlightW}%`, backgroundColor: "#FDE047" }} />
                  <span style={{ position: "relative", zIndex: 1, fontSize: 30, fontWeight: 900, color: "#09090B" }}>
                    SYUTING UTAMA: MUSIM SEMI 2027
                  </span>
                </div>
              </div>
              <div style={{ display: "flex", gap: 16 }}>
                <div style={{ width: 170, height: 220, border: "5px solid #09090B", overflow: "hidden" }}>
                  <Img src={staticFile("naruto-shadow-rising/person_kishimoto.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                </div>
                <div style={{ width: 170, height: 220, border: "5px solid #09090B", overflow: "hidden" }}>
                  <Img src={staticFile("naruto-shadow-rising/person_cretton.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                </div>
              </div>
            </div>
          </div>
        </AbsoluteFill>
      </AbsoluteFill>
    );
  }

  // ROADMAP / FORBIDDEN JUTSU BOARD (3-Card Manga Ink Layout)
  if (kind === "roadmap_scroll" || kind === "forbidden_jutsu_board") {
    const isJutsu = kind === "forbidden_jutsu_board";
    const title = isJutsu ? "JEJAK JUTSU TERLARANG DI DUNIA NARUTO" : "PETA BEDAH NARUTO: SHADOW RISING";
    const items = isJutsu
      ? [
          { num: "01", title: "EDO TENSEI", desc: "Kebangkitan arwah shinobi legendaris era perang", accent: "#EF4444" },
          { num: "02", title: "SEL HASHIRAMA", desc: "Sumber eksperimen gelap Danzo, Orochimaru & Madara", accent: "#4ADE80" },
          { num: "03", title: "KINDAN NO JUTSU", desc: "Teknik terlarang baru yang mengancam era damai Konoha", accent: "#F97316" },
        ]
      : [
          { num: "01", title: "ERA CH. 699 → 700", desc: "Celah waktu emas sebelum Naruto jadi Hokage Ke-7", accent: "#F97316" },
          { num: "02", title: "RAHASIA HASHIRAMA", desc: "Misi Tim 7 membongkar bayangan masa lalu Konoha", accent: "#38BDF8" },
          { num: "03", title: "KONEKSI 2027", desc: "Rilis manga berbarengan syuting live-action Naruto", accent: "#FDE047" },
        ];
    return (
      <AbsoluteFill>
        <BlurredClipBackdrop clipFile={clipFile} tint="rgba(9, 12, 18, 0.82)" />
        <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", padding: "60px 90px 130px" }}>
          <div style={{ backgroundColor: "#F97316", border: "5px solid #09090B", boxShadow: "8px 8px 0 #09090B", padding: "10px 32px", marginBottom: 42, fontSize: 30, fontWeight: 900, color: "#FFF" }}>
            {title}
          </div>
          <div style={{ display: "flex", gap: 34, width: "100%", maxWidth: 1580 }}>
            {items.map((it, idx) => {
              const s = spring({ frame: Math.max(0, frame - idx * 10), fps, config: { damping: 13, stiffness: 165 } });
              return (
                <div key={it.num} style={{ flex: 1, backgroundColor: "#FAF7F0", border: "5px solid #09090B", boxShadow: "10px 10px 0 #09090B", padding: "32px 28px", transform: `scale(${s}) rotate(${idx === 1 ? 1 : -1}deg)` }}>
                  <div style={{ display: "inline-block", backgroundColor: it.accent, border: "4px solid #09090B", padding: "6px 18px", fontSize: 32, fontWeight: 900, color: "#09090B", marginBottom: 20 }}>{it.num}</div>
                  <div style={{ fontSize: 32, fontWeight: 900, color: "#09090B", marginBottom: 14 }}>{it.title}</div>
                  <div style={{ fontSize: 23, fontWeight: 700, color: "#334155", lineHeight: 1.35 }}>{it.desc}</div>
                </div>
              );
            })}
          </div>
        </AbsoluteFill>
      </AbsoluteFill>
    );
  }

  // HANDCRAFTED MANGA-INK OUTRO DEBATE CARD
  return (
    <AbsoluteFill>
      <BlurredClipBackdrop clipFile={clipFile} tint="rgba(10, 10, 14, 0.78)" />
      <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", paddingBottom: 100 }}>
        <div style={{ width: 1360, backgroundColor: "#FAF7F0", border: "7px solid #09090B", boxShadow: "16px 16px 0 #09090B", padding: "46px 56px", transform: `scale(${pop})`, textAlign: "center" }}>
          <div style={{ display: "inline-block", backgroundColor: "#F97316", border: "4px solid #09090B", boxShadow: "6px 6px 0 #09090B", padding: "6px 26px", fontSize: 22, fontWeight: 900, color: "#FFF", letterSpacing: "0.14em", marginBottom: 18, transform: "rotate(-1.2deg)" }}>
            TEORI NARUTO: SHADOW RISING (2027)
          </div>
          <div style={{ fontSize: 48, fontWeight: 900, color: "#09090B", lineHeight: 1.15, marginBottom: 34 }}>
            Rahasia Apa yang Disembunyikan Hashirama Senju?
          </div>
          <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: 32 }}>
            <div style={{ flex: 1, backgroundColor: "#EA580C", border: "5px solid #09090B", boxShadow: "9px 9px 0 #09090B", padding: "24px 28px", transform: "rotate(-1.5deg)" }}>
              <div style={{ fontSize: 18, fontWeight: 900, color: "#FFEDD5" }}>TEORI A</div>
              <div style={{ fontSize: 32, fontWeight: 900, color: "#FFFFFF" }}>JUTSU TERLARANG KUNO</div>
            </div>
            <div style={{ width: 78, height: 78, borderRadius: "50%", backgroundColor: "#FDE047", border: "5px solid #09090B", display: "flex", justifyContent: "center", alignItems: "center", fontSize: 28, fontWeight: 900, color: "#09090B", flexShrink: 0 }}>
              VS
            </div>
            <div style={{ flex: 1, backgroundColor: "#0284C7", border: "5px solid #09090B", boxShadow: "9px 9px 0 #09090B", padding: "24px 28px", transform: "rotate(1.5deg)" }}>
              <div style={{ fontSize: 18, fontWeight: 900, color: "#BAE6FD" }}>TEORI B</div>
              <div style={{ fontSize: 32, fontWeight: 900, color: "#FFFFFF" }}>MUSUH BAYANGAN KONOHA</div>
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
// PORTRAIT INFOGRAPHICS (PADDED pb-[430px] FOR AUTO-DODGE SUBTITLES)
// ============================================================================
const NarutoPortraitInfographic: React.FC<{ kind: string; clipFile: string }> = ({
  kind,
  clipFile,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 13, stiffness: 165 } });

  if (kind === "manga_cover_vol1") {
    return (
      <FullScreenMangaCover
        coverImage="naruto-shadow-rising/cover_naruto_vol1.jpg"
        issueBadge="NARUTO: SHADOW RISING (2027)"
        subtitleTag="MANGA BARU OLEH MASASHI KISHIMOTO!"
        isPortrait
      />
    );
  }

  if (kind === "freeze_kanji_detail") {
    const draw = interpolate(frame, [6, 36], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
    return (
      <AbsoluteFill style={{ backgroundColor: "#0B0D12", overflow: "hidden" }}>
        <Loop durationInFrames={CLIP_DURATION_FRAMES}>
          <OffthreadVideo src={staticFile("naruto-shadow-rising/clip_06.mp4")} muted style={{ width: "100%", height: "100%", objectFit: "cover", filter: "contrast(1.15) brightness(0.88)" }} />
        </Loop>
        <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
          <ellipse cx={540} cy={920} rx={360} ry={200} fill="none" stroke="#DC2626" strokeWidth={14} strokeDasharray={1800} strokeDashoffset={1800 * (1 - draw)} />
        </svg>
        <div style={{ position: "absolute", top: 220, left: 52, right: 52, backgroundColor: "#FAF7F0", border: "5px solid #09090B", boxShadow: "9px 9px 0 #09090B", padding: "18px 24px", transform: `scale(${pop}) rotate(-1deg)` }}>
          <div style={{ fontSize: 20, fontWeight: 900, color: "#DC2626" }}>KANJI KUNCI DI TRAILER RESMI</div>
          <div style={{ fontSize: 36, fontWeight: 900, color: "#09090B", marginTop: 4 }}>禁断の術 = JUTSU TERLARANG!</div>
        </div>
      </AbsoluteFill>
    );
  }

  if (kind === "scrolling_timeline_699_700") {
    return (
      <AbsoluteFill>
        <BlurredClipBackdrop clipFile={clipFile} tint="rgba(10, 12, 18, 0.84)" />
        <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", padding: "140px 56px 430px" }}>
          <div style={{ backgroundColor: "#F97316", border: "5px solid #09090B", boxShadow: "7px 7px 0 #09090B", padding: "8px 24px", marginBottom: 24, fontSize: 26, fontWeight: 900, color: "#FFF" }}>
            GARIS WAKTU RESMI MANGA
          </div>
          <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: 18 }}>
            {[
              { tag: "CHAPTER 699", desc: "Perang Dunia Shinobi Ke-4 Berakhir", bg: "#E0F2FE" },
              { tag: "SHADOW RISING (2027)", desc: "Misi Rahasia Tim 7 & Hashirama Senju!", bg: "#FFEDD5" },
              { tag: "CHAPTER 700", desc: "Naruto Resmi Jadi Hokage Ketujuh", bg: "#FEF9C3" },
            ].map((row, i) => (
              <div key={row.tag} style={{ backgroundColor: row.bg, border: "5px solid #09090B", boxShadow: "8px 8px 0 #09090B", padding: "20px 24px", transform: `scale(${pop}) rotate(${i === 1 ? 1.2 : -1}deg)` }}>
                <div style={{ fontSize: 28, fontWeight: 900, color: "#09090B" }}>{row.tag}</div>
                <div style={{ fontSize: 22, fontWeight: 700, color: "#334155", marginTop: 4 }}>{row.desc}</div>
              </div>
            ))}
          </div>
        </AbsoluteFill>
      </AbsoluteFill>
    );
  }

  if (kind === "team7_hashirama_lineup") {
    const chars = [
      { name: "NARUTO", img: "naruto-shadow-rising/char_naruto.jpg", bg: "#F97316" },
      { name: "SASUKE", img: "naruto-shadow-rising/char_sasuke.jpg", bg: "#38BDF8" },
      { name: "SAKURA", img: "naruto-shadow-rising/char_sakura.jpg", bg: "#F472B6" },
      { name: "HASHIRAMA", img: "naruto-shadow-rising/char_hashirama.jpg", bg: "#4ADE80" },
    ];
    return (
      <AbsoluteFill>
        <BlurredClipBackdrop clipFile={clipFile} tint="rgba(8, 12, 20, 0.84)" />
        <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", padding: "140px 56px 430px" }}>
          <div style={{ backgroundColor: "#F97316", border: "5px solid #09090B", boxShadow: "7px 7px 0 #09090B", padding: "8px 24px", marginBottom: 22, fontSize: 26, fontWeight: 900, color: "#FFF" }}>
            REUNI TIM 7 &amp; RAHASIA HASHIRAMA
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 22, width: "100%" }}>
            {chars.map((c, i) => (
              <div key={c.name} style={{ backgroundColor: "#FAF7F0", border: "5px solid #09090B", boxShadow: "8px 8px 0 #09090B", overflow: "hidden", transform: `scale(${pop}) rotate(${i % 2 === 0 ? -1 : 1}deg)` }}>
                <div style={{ height: 260, overflow: "hidden", backgroundColor: "#0F172A" }}>
                  <Img src={staticFile(c.img)} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center 16%" }} />
                </div>
                <div style={{ backgroundColor: c.bg, borderTop: "4px solid #09090B", padding: "10px 12px", textAlign: "center", fontSize: 26, fontWeight: 900, color: "#09090B" }}>
                  {c.name}
                </div>
              </div>
            ))}
          </div>
        </AbsoluteFill>
      </AbsoluteFill>
    );
  }

  return (
    <AbsoluteFill>
      <BlurredClipBackdrop clipFile={clipFile} tint="rgba(10, 10, 16, 0.78)" />
      <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", padding: "140px 56px 430px" }}>
        <div style={{ width: "100%", backgroundColor: "#FAF7F0", border: "6px solid #09090B", boxShadow: "12px 12px 0 #09090B", padding: "36px 32px", transform: `scale(${pop})`, textAlign: "center" }}>
          <div style={{ display: "inline-block", backgroundColor: "#F97316", border: "4px solid #09090B", padding: "6px 20px", fontSize: 20, fontWeight: 900, color: "#FFF", marginBottom: 16 }}>
            TEORI SHADOW RISING 2027
          </div>
          <div style={{ fontSize: 38, fontWeight: 900, color: "#09090B", lineHeight: 1.18, marginBottom: 26 }}>
            Ancaman Utama di Balik Hashirama?
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
            <div style={{ backgroundColor: "#EA580C", border: "5px solid #09090B", boxShadow: "7px 7px 0 #09090B", padding: "18px 20px", color: "#FFF", fontSize: 28, fontWeight: 900, transform: "rotate(-1.2deg)" }}>
              JUTSU TERLARANG KUNO
            </div>
            <div style={{ backgroundColor: "#0284C7", border: "5px solid #09090B", boxShadow: "7px 7px 0 #09090B", padding: "18px 20px", color: "#FFF", fontSize: 28, fontWeight: 900, transform: "rotate(1.2deg)" }}>
              MUSUH BAYANGAN KONOHA
            </div>
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ============================================================================
// MAIN LANDSCAPE COMPOSITION (1920 x 1080)
// ============================================================================
export const NarutoShadowRisingLandscape: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const d = NARUTO_SHADOW_DATA.landscape;
  const progressPct = (frame / Math.max(1, durationInFrames - 1)) * 100;

  return (
    <AbsoluteFill style={{ backgroundColor: "#06080E" }}>
      <Audio src={staticFile(d.audioFile)} />

      {d.segments.map((seg, idx) => (
        <Sequence key={idx} from={seg.fromFrame} durationInFrames={seg.durationInFrames}>
          {seg.type === "clip" ? (
            <NarutoClipLayer
              clipFile={seg.clipFile}
              zoomDir={seg.zoomDir === "out" ? "out" : "in"}
              panDir={seg.panDir === "left" ? "left" : seg.panDir === "right" ? "right" : "center"}
              duration={seg.durationInFrames}
              moodFilter={SECTION_MOOD_FILTER[seg.sectionId] || "contrast(1.1)"}
            />
          ) : (
            <NarutoLandscapeInfographic kind={seg.infoKind || "manga_cover_vol1"} clipFile={seg.clipFile} />
          )}
          {seg.shurikenTransition && <ShurikenMangaTransition />}
        </Sequence>
      ))}

      {d.sections.map((sec) => (
        <Sequence key={sec.id} from={Math.round(sec.startSec * fps)} durationInFrames={142}>
          <ShinobiLowerThird label={sec.chapterLabel} title={sec.chapterTitle} />
        </Sequence>
      ))}

      {/* Real-World Person Mention Pop-Ups: Masashi Kishimoto & Destin Daniel Cretton */}
      <Sequence from={Math.round(d.kishimotoStartSec * fps)} durationInFrames={175}>
        <PersonMentionPopUp
          image="naruto-shadow-rising/person_kishimoto.jpg"
          tag="KREATOR MANGA"
          name="Masashi Kishimoto"
          role="Penulis & Ilustrator Naruto: Shadow Rising"
        />
      </Sequence>
      <Sequence from={Math.round(d.crettonStartSec * fps)} durationInFrames={175}>
        <PersonMentionPopUp
          image="naruto-shadow-rising/person_cretton.jpg"
          tag="SUTRADARA FILM"
          name="Destin Daniel Cretton"
          role="Sutradara Live-Action Naruto & Shang-Chi"
        />
      </Sequence>

      <AbsoluteFill style={{ background: "radial-gradient(circle, rgba(0,0,0,0) 56%, rgba(0,0,0,0.45) 100%)", pointerEvents: "none" }} />
      <NarutoLandscapeSubtitle />

      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 5, backgroundColor: "rgba(255,255,255,0.14)", zIndex: 60 }}>
        <div style={{ width: `${progressPct}%`, height: "100%", background: "linear-gradient(90deg, #38BDF8 0%, #F97316 65%, #EF4444 100%)" }} />
      </div>
    </AbsoluteFill>
  );
};

const NarutoClipLayer: React.FC<{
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
          style={{ width: "100%", height: "100%", objectFit: "cover", transform: `scale(${scale}) translateX(${tx}px)`, filter: moodFilter }}
        />
      </Loop>
    </AbsoluteFill>
  );
};

// ============================================================================
// MAIN PORTRAIT COMPOSITION (1080 x 1920)
// ============================================================================
export const NarutoShadowRisingPortrait: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const d = NARUTO_SHADOW_DATA.portrait;
  const activeSeg = d.segments.find((s) => frame >= s.fromFrame && frame < s.fromFrame + s.durationInFrames);
  const isInfographicActive = activeSeg?.type === "infographic";
  const progressPct = (frame / Math.max(1, durationInFrames - 1)) * 100;

  return (
    <AbsoluteFill style={{ backgroundColor: "#06080E" }}>
      <Audio src={staticFile(d.audioFile)} />

      {d.segments.map((seg, idx) => (
        <Sequence key={idx} from={seg.fromFrame} durationInFrames={seg.durationInFrames}>
          {seg.type === "clip" ? (
            <NarutoPortraitClip
              clipFile={seg.clipFile}
              panFrom={seg.panFrom ?? 25}
              panTo={seg.panTo ?? 75}
              duration={seg.durationInFrames}
            />
          ) : (
            <NarutoPortraitInfographic kind={seg.infoKind || "manga_cover_vol1"} clipFile={seg.clipFile} />
          )}
          {seg.shurikenTransition && <ShurikenMangaTransition isPortrait />}
        </Sequence>
      ))}

      {/* Top Manga-Ink Header Pill */}
      <div style={{ position: "absolute", top: 52, left: 0, right: 0, display: "flex", justifyContent: "center", pointerEvents: "none", zIndex: 50 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12, backgroundColor: "rgba(9, 11, 18, 0.88)", border: "3px solid #F97316", boxShadow: "5px 5px 0 #09090B", padding: "8px 22px" }}>
          <ChakraShurikenSVG size={32} rotationDeg={frame * 3.5} />
          <span style={{ fontSize: 22, fontWeight: 900, color: "#FB923C", letterSpacing: "0.1em" }}>
            NARUTO • SHADOW RISING
          </span>
        </div>
      </div>

      {/* Real-World Person Pop-Ups */}
      <Sequence from={Math.round(d.kishimotoStartSec * fps)} durationInFrames={140}>
        <PersonMentionPopUp
          image="naruto-shadow-rising/person_kishimoto.jpg"
          tag="KREATOR MANGA"
          name="Masashi Kishimoto"
          role="Penulis & Ilustrator Naruto"
          isPortrait
        />
      </Sequence>
      <Sequence from={Math.round(d.crettonStartSec * fps)} durationInFrames={140}>
        <PersonMentionPopUp
          image="naruto-shadow-rising/person_cretton.jpg"
          tag="SUTRADARA"
          name="Destin Daniel Cretton"
          role="Live-Action Naruto (2027)"
          isPortrait
        />
      </Sequence>

      <NarutoPortraitWordCaption isInfographicActive={isInfographicActive} />

      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 8, backgroundColor: "rgba(255,255,255,0.14)", zIndex: 70 }}>
        <div style={{ width: `${progressPct}%`, height: "100%", background: "linear-gradient(90deg, #38BDF8 0%, #F97316 65%, #EF4444 100%)" }} />
      </div>
    </AbsoluteFill>
  );
};

const NarutoPortraitClip: React.FC<{
  clipFile: string;
  panFrom: number;
  panTo: number;
  duration: number;
}> = ({ clipFile, panFrom, panTo, duration }) => {
  const frame = useCurrentFrame();
  const objX = interpolate(frame, [0, Math.max(1, duration)], [panFrom, panTo], { extrapolateRight: "clamp" });
  const scale = interpolate(frame, [0, Math.max(1, duration)], [1.08, 1.16], { extrapolateRight: "clamp" });
  const tilt = Math.sin(frame * 0.04) * 0.5;
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <Loop durationInFrames={CLIP_DURATION_FRAMES}>
        <OffthreadVideo
          src={staticFile(clipFile)}
          muted
          style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: `${objX}% 45%`, transform: `scale(${scale}) rotate(${tilt}deg)`, filter: "contrast(1.1)" }}
        />
      </Loop>
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,0.4) 0%, rgba(0,0,0,0.06) 35%, rgba(0,0,0,0.06) 68%, rgba(0,0,0,0.58) 100%)" }} />
    </AbsoluteFill>
  );
};

// ============================================================================
// YOUTUBE THUMBNAIL (1280 x 720 STILL)
// ============================================================================
export const NarutoShadowRisingThumbnail: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#07090F", overflow: "hidden" }}>
      <Img
        src={staticFile("naruto-shadow-rising/still_naruto_sketch.jpg")}
        style={{
          position: "absolute",
          right: 0,
          top: 0,
          width: "62%",
          height: "100%",
          objectFit: "cover",
          objectPosition: "center 35%",
          filter: "contrast(1.22)",
        }}
      />
      <AbsoluteFill style={{ background: "linear-gradient(90deg, rgba(6,9,18,0.96) 0%, rgba(6,9,18,0.78) 46%, rgba(6,9,18,0.12) 100%)" }} />
      <div style={{ position: "absolute", right: 20, bottom: -60 }}>
        <ChakraShurikenSVG size={400} rotationDeg={24} primary="#F97316" secondary="#38BDF8" opacity={0.6} />
      </div>

      <div style={{ position: "absolute", left: 54, top: 64, bottom: 64, width: 730, display: "flex", flexDirection: "column", justifyContent: "center", gap: 16 }}>
        <div style={{ alignSelf: "flex-start", backgroundColor: "#DC2626", border: "5px solid #09090B", boxShadow: "7px 7px 0 #09090B", padding: "8px 24px", fontSize: 28, fontWeight: 900, color: "#FFF", transform: "rotate(-2deg)" }}>
          KISHIMOTO RESMI KEMBALI!
        </div>
        <div style={{ fontSize: 94, fontWeight: 900, lineHeight: 0.95, color: "#FB923C", WebkitTextStroke: "10px #09090B", paintOrder: "stroke fill", textShadow: "0 10px 0 #09090B" }}>
          NARUTO:
          <br />
          <span style={{ color: "#FFFFFF" }}>SHADOW RISING</span>
        </div>
        <div style={{ alignSelf: "flex-start", backgroundColor: "#FDE047", border: "5px solid #09090B", boxShadow: "8px 8px 0 #09090B", padding: "10px 26px", fontSize: 30, fontWeight: 900, color: "#09090B", marginTop: 6 }}>
          MANGA BARU 2027 • CH 699 → 700
        </div>
      </div>
    </AbsoluteFill>
  );
};
