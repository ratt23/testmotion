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
import { SpiderWebCaption } from "./MidnightSpiderManKomik2";
import type { DirectedComicWord } from "./data/bpNamorDoomedParts";
import {
  MILES_BEYOND_DATA,
  type MilesSubtitle,
  type MilesVisualBlock,
} from "./data/milesBeyondSecretWars";

const CLIP_FRAMES = 108; // 3.6s @ 30fps

// ============================================================================
// TRANSITION OVERLAYS (GLITCH CHROMATIC FLASH • DIAGONAL WIPE • FADE)
// ============================================================================
const TransitionEffect: React.FC<{ type?: "glitch" | "wipe" | "fade" }> = ({ type = "fade" }) => {
  const frame = useCurrentFrame();
  if (type === "glitch") {
    if (frame > 7) return null;
    const op = interpolate(frame, [0, 2, 7], [0.75, 0.45, 0], { extrapolateRight: "clamp" });
    return (
      <AbsoluteFill className="pointer-events-none z-40" style={{ opacity: op }}>
        <div className="absolute inset-0 bg-[#EC4899]/35" style={{ transform: `translateX(${(frame % 2 === 0 ? -1 : 1) * 14}px)` }} />
        <div className="absolute inset-0 bg-[#22D3EE]/35" style={{ transform: `translateX(${(frame % 2 === 0 ? 1 : -1) * 14}px)` }} />
      </AbsoluteFill>
    );
  }
  if (type === "wipe") {
    if (frame > 10) return null;
    const p = interpolate(frame, [0, 10], [0, 1], { extrapolateRight: "clamp" });
    const op = interpolate(frame, [0, 3, 10], [0.85, 0.55, 0], { extrapolateRight: "clamp" });
    return (
      <AbsoluteFill
        className="pointer-events-none z-40"
        style={{
          opacity: op,
          background: "linear-gradient(105deg, rgba(239,68,68,0) 0%, #EF4444 45%, #22D3EE 62%, rgba(34,211,238,0) 100%)",
          transform: `translateX(${interpolate(p, [0, 1], [-115, 115])}%)`,
        }}
      />
    );
  }
  return null;
};

// ============================================================================
// MUTED 3.6s LOOPING CLIP PLAYER
// ============================================================================
const MutedLoopClip: React.FC<{ block: MilesVisualBlock; portrait?: boolean }> = ({ block, portrait }) => {
  const frame = useCurrentFrame();
  const loopIdx = Math.floor(frame / CLIP_FRAMES);
  const localF = frame % CLIP_FRAMES;

  // Portrait mode: full-bleed 9:16 object-cover + smooth wide horizontal pan across native 16:9 width (zero black edges!)
  const scale = portrait
    ? loopIdx % 2 === 0
      ? interpolate(localF, [0, CLIP_FRAMES], [1.06, 1.18], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
      : interpolate(localF, [0, CLIP_FRAMES], [1.18, 1.06], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
    : loopIdx % 2 === 0
      ? interpolate(localF, [0, CLIP_FRAMES], [1.04, 1.12], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
      : interpolate(localF, [0, CLIP_FRAMES], [1.12, 1.04], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  const objPosX = portrait
    ? loopIdx % 2 === 0
      ? interpolate(localF, [0, CLIP_FRAMES], [16, 84], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
      : interpolate(localF, [0, CLIP_FRAMES], [84, 16], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
    : 50;

  const panY = portrait
    ? Math.sin((localF / CLIP_FRAMES) * Math.PI * 2) * 1.4
    : 0;
  const tilt = portrait
    ? Math.sin((localF / CLIP_FRAMES) * Math.PI) * (loopIdx % 2 === 0 ? 0.65 : -0.65)
    : 0;

  const fadeIn = interpolate(frame, [0, 8], [0, 1], { extrapolateRight: "clamp" });
  const labelOp = interpolate(frame, [6, 16, Math.max(22, block.duration - 14), block.duration], [0, 0.92, 0.92, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill className="overflow-hidden bg-[#06060C]" style={{ opacity: fadeIn }}>
      <div
        className="h-full w-full"
        style={{
          transform: `translateY(${panY}%) scale(${scale}) rotate(${tilt}deg)`,
          filter: "contrast(1.06) saturate(1.12)",
        }}
      >
        <Loop durationInFrames={CLIP_FRAMES}>
          <OffthreadVideo
            src={staticFile(block.file!)}
            muted
            className="h-full w-full object-cover"
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: `${objPosX.toFixed(2)}% 50%`,
            }}
          />
        </Loop>
      </div>
      <AbsoluteFill
        className="pointer-events-none"
        style={{
          background:
            "linear-gradient(180deg, rgba(6,6,14,0.52) 0%, rgba(6,6,14,0) 24%, rgba(6,6,14,0) 64%, rgba(6,6,14,0.90) 100%)",
        }}
      />
      {block.label && (
        <div
          className={`pointer-events-none absolute z-30 rounded-full border border-[#FB7185]/65 bg-[#120714]/82 px-5 py-1.5 backdrop-blur-md ${
            portrait ? "top-[120px] right-[44px]" : "top-[44px] right-[58px]"
          }`}
          style={{ opacity: labelOp }}
        >
          <span className="font-mono text-[18px] font-black tracking-[0.18em] text-[#FECDD3] uppercase">
            {block.label}
          </span>
        </div>
      )}
      <TransitionEffect type={block.transition} />
    </AbsoluteFill>
  );
};

// ============================================================================
// BLURRED MOVING CLIP BACKDROP (NEW RULE FOR INFOGRAPHICS!)
// ============================================================================
const BlurredClipBackdrop: React.FC<{ bgClip?: string; tint: string }> = ({ bgClip, tint }) => (
  <AbsoluteFill className="overflow-hidden">
    {bgClip && (
      <div
        className="h-full w-full"
        style={{
          transform: "scale(1.16)",
          filter: "blur(16px) saturate(1.25) brightness(0.46)",
        }}
      >
        <Loop durationInFrames={CLIP_FRAMES}>
          <OffthreadVideo src={staticFile(bgClip)} muted className="h-full w-full object-cover" />
        </Loop>
      </div>
    )}
    <AbsoluteFill style={{ background: tint }} />
  </AbsoluteFill>
);

// ============================================================================
// POLAROID + PUSHPIN + STAMPS (DETECTIVE EVIDENCE BOARD OVER BLURRED CLIP!)
// ============================================================================
const PolaroidCard: React.FC<{
  img: string;
  caption: string;
  rotate?: number;
  grayscale?: boolean;
  delay?: number;
  stamp?: { text: string; color: "red" | "blue" };
  redCircle?: boolean;
  compact?: boolean;
}> = ({ img, caption, rotate = 0, grayscale = false, delay = 0, stamp, redCircle, compact }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: Math.max(0, frame - delay), fps, config: { damping: 13, stiffness: 175 } });
  const stampP = spring({ frame: Math.max(0, frame - delay - 12), fps, config: { damping: 11, stiffness: 250 } });
  const w = compact ? 225 : 265;
  const imgH = compact ? 195 : 235;

  return (
    <div
      className="relative flex flex-col items-center p-[12px] pb-[18px]"
      style={{
        width: w,
        backgroundColor: "#F2EFE6",
        boxShadow: "0 20px 40px rgba(0,0,0,0.62)",
        transform: `rotate(${rotate}deg) scale(${interpolate(p, [0, 1], [0.88, 1])}) translateY(${interpolate(p, [0, 1], [-18, 0])}px)`,
        opacity: p,
      }}
    >
      {/* 3D glossy red pushpin */}
      <div
        className="absolute -top-[13px] left-1/2 z-30 h-[22px] w-[22px] -translate-x-1/2 rounded-full"
        style={{
          background: "radial-gradient(circle at 32% 30%, #FF6B6B 0%, #C82323 55%, #6F0E0E 100%)",
          boxShadow: "0 6px 10px rgba(0,0,0,0.58)",
        }}
      />
      {redCircle && (
        <svg
          width={w + 64}
          height={imgH + 120}
          viewBox="-165 -185 330 370"
          className="pointer-events-none absolute -top-[24px] -left-[32px] z-20"
          style={{ opacity: stampP }}
        >
          <ellipse rx={148} ry={164} fill="none" stroke="#EF4444" strokeWidth={5.5} transform="rotate(-4)" />
          <ellipse rx={141} ry={158} fill="none" stroke="#EF4444" strokeWidth={3.5} transform="rotate(3)" strokeOpacity={0.8} />
        </svg>
      )}
      <div className="relative w-full overflow-hidden bg-[#18181B]" style={{ height: imgH }}>
        <Img
          src={staticFile(img)}
          className="h-full w-full object-cover"
          style={{ filter: grayscale ? "grayscale(100%) contrast(1.18) brightness(1.04)" : "contrast(1.08) saturate(1.12)" }}
        />
      </div>
      {stamp && (
        <div
          className="pointer-events-none absolute top-[105px] left-1/2 z-30 whitespace-nowrap px-3.5 py-1"
          style={{
            opacity: stampP,
            transform: `translate(-50%, -50%) rotate(-10deg) scale(${interpolate(stampP, [0, 1], [1.4, 1])})`,
            backgroundColor: "rgba(255,255,255,0.92)",
            border: `4px double ${stamp.color === "red" ? "#C02828" : "#1F4E8C"}`,
            color: stamp.color === "red" ? "#C02828" : "#1F4E8C",
            boxShadow: "0 6px 14px rgba(0,0,0,0.45)",
          }}
        >
          <span className="font-mono text-[20px] font-black tracking-[0.12em] uppercase">{stamp.text}</span>
        </div>
      )}
      <div
        className="mt-3 text-center text-[22px] font-bold text-[#18181B]"
        style={{ fontFamily: "Georgia, 'Times New Roman', serif", fontStyle: "italic" }}
      >
        {caption}
      </div>
    </div>
  );
};

// ============================================================================
// INFOGRAPHIC RENDERER (ALL 5 STYLES WITH BLURRED CLIP BACKGROUND!)
// ============================================================================
const clayStyle = (bg: string, edge: string): React.CSSProperties => ({
  backgroundColor: bg,
  borderRadius: 30,
  boxShadow: `inset 0 6px 10px rgba(255,255,255,0.65), inset 0 -10px 18px ${edge}, 0 18px 34px rgba(0,0,0,0.38)`,
});

const comicStyle = (bg: string, rot = "0deg"): React.CSSProperties => ({
  backgroundColor: bg,
  border: "5px solid #09090B",
  boxShadow: "9px 9px 0px #09090B",
  transform: `rotate(${rot})`,
});

const InfographicScene: React.FC<{ block: MilesVisualBlock; portrait?: boolean }> = ({ block, portrait }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame, fps, config: { damping: 14, stiffness: 175 } });
  const padClass = portrait ? "px-[52px] pb-[430px] pt-[165px]" : "px-[105px] pb-[125px] pt-[65px]";

  const renderContent = () => {
    switch (block.card) {
      // DETECTIVE BOARD (Blurred clip + translucent dark forest tint)
      case "detective_miles_board":
        return (
          <>
            <BlurredClipBackdrop bgClip={block.bgClip} tint="radial-gradient(circle at 50% 45%, rgba(30,52,42,0.74) 0%, rgba(12,24,19,0.88) 100%)" />
            <div className={`relative z-10 flex h-full w-full flex-col items-center justify-center ${padClass}`}>
              <span className="font-mono text-[18px] font-bold tracking-[0.26em] text-[#A7F3D0] uppercase">PAPAN BUKTI • SPIDER-VERSE</span>
              <h2 className="mt-1 mb-8 text-center text-[46px] font-bold text-[#F3F1E8]" style={{ fontFamily: "Georgia, serif", fontStyle: "italic" }}>
                Titik Kunci Menuju Babak Terakhir
              </h2>
              <div className="relative flex flex-wrap items-start justify-center gap-10">
                {!portrait && (
                  <svg width={1260} height={110} viewBox="0 0 1260 110" className="pointer-events-none absolute -top-[14px] left-1/2 z-20 -translate-x-1/2">
                    <path d="M 150 20 Q 315 76 480 24" fill="none" stroke="#EF4444" strokeWidth={4} />
                    <path d="M 480 24 Q 630 78 780 22" fill="none" stroke="#EF4444" strokeWidth={4} />
                    <path d="M 780 22 Q 945 76 1110 24" fill="none" stroke="#EF4444" strokeWidth={4} />
                  </svg>
                )}
                <PolaroidCard img="miles-beyond/pol_miles.jpg" caption="Miles Morales" rotate={-2.8} delay={0} compact={portrait} />
                <PolaroidCard img="miles-beyond/pol_jefferson.jpg" caption="Jefferson Davis" rotate={2.2} delay={6} compact={portrait} />
                <PolaroidCard img="miles-beyond/pol_aaron.jpg" caption="Earth-42" rotate={-2} grayscale delay={12} compact={portrait} />
                <PolaroidCard img="miles-beyond/pol_multiverse.jpg" caption="Secret Wars?" rotate={2.6} delay={18} compact={portrait} />
              </div>
            </div>
          </>
        );

      // COMIC PANEL (Blurred clip + translucent pop-art halftone overlay!)
      case "comic_2027_clash":
        return (
          <>
            <BlurredClipBackdrop bgClip={block.bgClip} tint="rgba(250, 204, 21, 0.78)" />
            <AbsoluteFill className="pointer-events-none" style={{ backgroundImage: "radial-gradient(rgba(9,9,11,0.18) 2.2px, transparent 2.2px)", backgroundSize: "18px 18px" }} />
            <div className={`relative z-10 flex h-full w-full flex-col items-center justify-center ${padClass}`}>
              <div className="mb-8 flex flex-col items-center gap-3 text-center" style={{ transform: "rotate(-1deg)", opacity: enter }}>
                <div className="border-[4px] border-[#09090B] bg-[#DC2626] px-6 py-1.5" style={{ boxShadow: "6px 6px 0 #09090B" }}>
                  <span className="font-mono text-[20px] font-black tracking-[0.18em] text-white uppercase">TAHUN MULTIVERSE 2027</span>
                </div>
                <h2 className="border-[5px] border-[#09090B] bg-[#FFFDF5] px-8 py-2 font-sans text-[44px] font-black text-[#09090B] uppercase" style={{ boxShadow: "9px 9px 0 #09090B" }}>
                  DUA RAKSASA DI TAHUN YANG SAMA
                </h2>
              </div>
              <div className={`grid w-full max-w-[1380px] gap-8 ${portrait ? "grid-cols-1" : "grid-cols-2"}`}>
                <div className="p-9" style={comicStyle("#FECDD3", "-1.4deg")}>
                  <div className="font-mono text-[22px] font-black text-[#BE123C]">18 JUNI 2027 • SONY</div>
                  <div className="mt-2 text-[38px] font-black text-[#09090B]">BEYOND THE SPIDER-VERSE</div>
                  <p className="mt-3 text-[24px] font-bold text-[#18181B]">Penutup trilogi Miles Morales — film animasi pertama yang difilmkan penuh untuk IMAX.</p>
                </div>
                <div className="p-9" style={comicStyle("#BAE6FD", "1.4deg")}>
                  <div className="font-mono text-[22px] font-black text-[#0369A1]">DESEMBER 2027 • MARVEL</div>
                  <div className="mt-2 text-[38px] font-black text-[#09090B]">AVENGERS: SECRET WARS</div>
                  <p className="mt-3 text-[24px] font-bold text-[#18181B]">Puncak Multiverse Saga &amp; kehancuran realitas — hanya berjarak 6 bulan setelahnya!</p>
                </div>
              </div>
            </div>
          </>
        );

      // CLAYMATION CARD OVER BLURRED CLIP
      case "clay_release_facts":
        return (
          <>
            <BlurredClipBackdrop bgClip={block.bgClip} tint="radial-gradient(circle at 50% 45%, rgba(28,16,32,0.72) 0%, rgba(10,8,18,0.86) 100%)" />
            <div className={`relative z-10 flex h-full w-full flex-col items-center justify-center ${padClass}`}>
              <div className="mb-8 flex flex-col items-center gap-3 text-center" style={{ opacity: enter }}>
                <div className="rounded-full bg-[#E11D48] px-7 py-2 shadow-xl">
                  <span className="font-mono text-[20px] font-black tracking-[0.2em] text-white uppercase">FAKTA PRODUKSI TERBARU</span>
                </div>
                <h2 className="font-sans text-[48px] font-black text-white">Beyond the Spider-Verse</h2>
              </div>
              <div className={`grid w-full max-w-[1400px] gap-6 ${portrait ? "grid-cols-1" : "grid-cols-3"}`}>
                {[
                  { k: "RILIS RESMI", v: "18 Juni 2027", d: "Digarap 4 tahun agar animasi tidak terburu-buru", bg: "#FEF3C7", edge: "rgba(217,119,6,0.3)" },
                  { k: "SEJARAH IMAX", v: "100% IMAX", d: "Film animasi pertama yang difilmkan penuh untuk IMAX", bg: "#E0F2FE", edge: "rgba(2,132,199,0.28)" },
                  { k: "SUTRADARA", v: "Persichetti & Thompson", d: "Naskah Phil Lord, Chris Miller & David Callaham", bg: "#FFE4E6", edge: "rgba(225,29,72,0.26)" },
                ].map((c) => (
                  <div key={c.k} className="p-8 text-center" style={clayStyle(c.bg, c.edge)}>
                    <div className="font-mono text-[18px] font-black tracking-[0.2em] text-[#7C2D12]">{c.k}</div>
                    <div className="mt-2 text-[34px] font-black text-[#18181B]">{c.v}</div>
                    <p className="mt-2 text-[22px] font-bold text-[#3F3F46]">{c.d}</p>
                  </div>
                ))}
              </div>
            </div>
          </>
        );

      case "comic_imax_record":
        return (
          <>
            <BlurredClipBackdrop bgClip={block.bgClip} tint="rgba(14, 165, 233, 0.72)" />
            <AbsoluteFill className="pointer-events-none" style={{ backgroundImage: "radial-gradient(rgba(9,9,11,0.18) 2.2px, transparent 2.2px)", backgroundSize: "18px 18px" }} />
            <div className={`relative z-10 flex h-full w-full flex-col items-center justify-center ${padClass}`}>
              <div className="max-w-[1180px] p-11 text-center" style={comicStyle("#FFFDF5", "-1deg")}>
                <div className="inline-block border-[4px] border-[#09090B] bg-[#FACC15] px-6 py-1 font-mono text-[22px] font-black text-[#09090B]">
                  REKOR DUNIA ANIMASI
                </div>
                <div className="mt-5 font-sans text-[52px] font-black leading-tight text-[#09090B]">
                  FILM ANIMASI PERTAMA YANG DIFILMKAN PENUH UNTUK IMAX!
                </div>
                <p className="mt-4 text-[26px] font-bold text-[#27272A]">
                  Tiap dimensi baru punya gaya sapuan kuas, tekstur komik, dan ritme frame yang unik.
                </p>
              </div>
            </div>
          </>
        );

      // DETECTIVE BOARD + RUBBER STAMPS + RED CIRCLE (EARTH-42!)
      case "detective_earth42_stamps":
        return (
          <>
            <BlurredClipBackdrop bgClip={block.bgClip} tint="radial-gradient(circle at 50% 45%, rgba(28,46,38,0.78) 0%, rgba(10,18,14,0.92) 100%)" />
            <div className={`relative z-10 flex h-full w-full flex-col items-center justify-center ${padClass}`}>
              <span className="font-mono text-[18px] font-bold tracking-[0.26em] text-[#FCA5A5] uppercase">STATUS DIMENSI • EARTH-42</span>
              <h2 className="mt-1 mb-8 text-center text-[46px] font-bold text-[#F3F1E8]" style={{ fontFamily: "Georgia, serif", fontStyle: "italic" }}>
                Dunia Gelap Tanpa Spider-Man
              </h2>
              <div className="flex flex-wrap items-start justify-center gap-10">
                <PolaroidCard img="miles-beyond/pol_jefferson.jpg" caption="Jefferson (E-42)" rotate={-2.4} grayscale delay={0} redCircle stamp={{ text: "GUGUR", color: "red" }} compact={portrait} />
                <PolaroidCard img="miles-beyond/pol_aaron.jpg" caption="Paman Aaron" rotate={1.8} delay={8} stamp={{ text: "HIDUP", color: "blue" }} compact={portrait} />
                <PolaroidCard img="miles-beyond/pol_miles.jpg" caption="Prowler Miles" rotate={-1.6} grayscale delay={16} stamp={{ text: "ANCAMAN", color: "red" }} compact={portrait} />
              </div>
            </div>
          </>
        );

      case "comic_miles_vs_prowler":
        return (
          <>
            <BlurredClipBackdrop bgClip={block.bgClip} tint="rgba(190, 18, 60, 0.72)" />
            <AbsoluteFill className="pointer-events-none" style={{ backgroundImage: "radial-gradient(rgba(9,9,11,0.2) 2.2px, transparent 2.2px)", backgroundSize: "18px 18px" }} />
            <div className={`relative z-10 flex h-full w-full flex-col items-center justify-center ${padClass}`}>
              <div className={`grid w-full max-w-[1360px] gap-8 ${portrait ? "grid-cols-1" : "grid-cols-2"}`}>
                <div className="p-9" style={comicStyle("#FECDD3", "-1.5deg")}>
                  <div className="font-mono text-[22px] font-black text-[#BE123C]">EARTH-1610</div>
                  <div className="mt-2 text-[46px] font-black text-[#09090B]">SPIDER-MAN MILES</div>
                  <p className="mt-3 text-[25px] font-bold text-[#18181B]">Digigit Laba-Laba #42, berjuang menulis takdir sendiri &amp; menyelamatkan ayahnya.</p>
                </div>
                <div className="p-9" style={comicStyle("#DDD6FE", "1.5deg")}>
                  <div className="font-mono text-[22px] font-black text-[#6D28D9]">EARTH-42</div>
                  <div className="mt-2 text-[46px] font-black text-[#09090B]">PROWLER MILES</div>
                  <p className="mt-3 text-[25px] font-bold text-[#18181B]">Tidak pernah jadi Spider-Man — tumbuh dingin &amp; kejam di kota tanpa pelindung.</p>
                </div>
              </div>
            </div>
          </>
        );

      case "clay_three_threats":
        return (
          <>
            <BlurredClipBackdrop bgClip={block.bgClip} tint="radial-gradient(circle at 50% 45%, rgba(20,16,38,0.74) 0%, rgba(8,6,18,0.88) 100%)" />
            <div className={`relative z-10 flex h-full w-full flex-col items-center justify-center ${padClass}`}>
              <div className="mb-8 rounded-full bg-[#7C3AED] px-7 py-2 shadow-xl">
                <span className="font-mono text-[20px] font-black tracking-[0.2em] text-white uppercase">3 ANCAMAN BERLAPIS</span>
              </div>
              <div className={`grid w-full max-w-[1400px] gap-6 ${portrait ? "grid-cols-1" : "grid-cols-3"}`}>
                {[
                  { t: "Spider Society", d: "Miguel O'Hara memburu Miles demi menjaga Canon Events.", bg: "#FFE4E6", edge: "rgba(225,29,72,0.28)" },
                  { t: "The Spot", d: "Kini jadi ancaman kosmik yang mengincar keluarga Miles.", bg: "#EDE9FE", edge: "rgba(124,58,237,0.28)" },
                  { t: "Prowler Miles", d: "Menahan Miles di dimensi Earth-42 tanpa jalan pulang.", bg: "#FEF3C7", edge: "rgba(217,119,6,0.28)" },
                ].map((x) => (
                  <div key={x.t} className="p-8 text-center" style={clayStyle(x.bg, x.edge)}>
                    <div className="font-mono text-[28px] font-black text-[#18181B]">{x.t}</div>
                    <p className="mt-3 text-[24px] font-bold text-[#3F3F46]">{x.d}</p>
                  </div>
                ))}
              </div>
            </div>
          </>
        );

      case "detective_gwen_team":
        return (
          <>
            <BlurredClipBackdrop bgClip={block.bgClip} tint="radial-gradient(circle at 50% 45%, rgba(26,48,40,0.76) 0%, rgba(10,18,14,0.90) 100%)" />
            <div className={`relative z-10 flex h-full w-full flex-col items-center justify-center ${padClass}`}>
              <span className="font-mono text-[18px] font-bold tracking-[0.26em] text-[#6EE7B7] uppercase">MISI PENYELAMATAN</span>
              <h2 className="mt-1 mb-8 text-center text-[46px] font-bold text-[#F3F1E8]" style={{ fontFamily: "Georgia, serif", fontStyle: "italic" }}>
                Geng Pemberontak Gwen Stacy
              </h2>
              <div className="flex flex-wrap items-start justify-center gap-10">
                <PolaroidCard img="miles-beyond/pol_peterb.jpg" caption="Peter B. Parker" rotate={-2.2} delay={0} stamp={{ text: "SEKUTU", color: "blue" }} compact={portrait} />
                <PolaroidCard img="miles-beyond/pol_miles.jpg" caption="Target: Miles" rotate={2} delay={8} redCircle compact={portrait} />
                <PolaroidCard img="miles-beyond/pol_multiverse.jpg" caption="Hobie • Noir • Pavitr" rotate={-1.5} delay={16} compact={portrait} />
              </div>
            </div>
          </>
        );

      // COSMIC MULTIVERSE DIAGRAM OVER BLURRED CLIP
      case "cosmic_multiverse_bridge":
        return (
          <>
            <BlurredClipBackdrop bgClip={block.bgClip} tint="radial-gradient(circle at 50% 48%, rgba(8,20,28,0.76) 0%, rgba(2,5,8,0.92) 100%)" />
            <div className={`relative z-10 flex h-full w-full flex-col items-center justify-center ${padClass}`}>
              <span className="font-mono text-[19px] font-bold tracking-[0.26em] text-[#6FFFD2] uppercase">JEJAK KOMIK SECRET WARS (2015)</span>
              <h2 className="mt-2 mb-10 text-center font-sans text-[50px] font-black text-white">Bagaimana Miles Pindah ke Earth-616</h2>
              <div className={`relative flex w-full max-w-[1360px] items-center justify-between gap-6 ${portrait ? "flex-col" : "flex-row"}`}>
                {[
                  { name: "Earth-1610", role: "Semesta Asal Miles", color: "#E11D48", glow: "#FB7185", size: portrait ? 130 : 175 },
                  { name: "Battleworld", role: "Incursion & Molecule Man", color: "#059669", glow: "#6FFFD2", size: portrait ? 150 : 210 },
                  { name: "Earth-616", role: "Semesta Utama Avengers", color: "#0284C7", glow: "#38BDF8", size: portrait ? 130 : 175 },
                ].map((pl) => (
                  <div key={pl.name} className="z-10 flex flex-col items-center text-center">
                    <div
                      className="rounded-full"
                      style={{
                        width: pl.size,
                        height: pl.size,
                        background: `radial-gradient(circle at 32% 30%, ${pl.glow} 0%, ${pl.color} 58%, #04070B 100%)`,
                        boxShadow: `0 0 50px ${pl.glow}66`,
                      }}
                    />
                    <div className="mt-4 font-sans text-[30px] font-black text-white">{pl.name}</div>
                    <div className="text-[20px] text-[#99F6E4]" style={{ fontFamily: "Georgia, serif", fontStyle: "italic" }}>{pl.role}</div>
                  </div>
                ))}
              </div>
            </div>
          </>
        );

      case "comic_burger_616":
        return (
          <>
            <BlurredClipBackdrop bgClip={block.bgClip} tint="rgba(245, 158, 11, 0.75)" />
            <AbsoluteFill className="pointer-events-none" style={{ backgroundImage: "radial-gradient(rgba(9,9,11,0.18) 2.2px, transparent 2.2px)", backgroundSize: "18px 18px" }} />
            <div className={`relative z-10 flex h-full w-full flex-col items-center justify-center ${padClass}`}>
              <div className="max-w-[1160px] p-11 text-center" style={comicStyle("#FFFDF5", "1deg")}>
                <div className="inline-block border-[4px] border-[#09090B] bg-[#10B981] px-6 py-1 font-mono text-[22px] font-black text-white">
                  FAKTA KOMIK SECRET WARS (2015)
                </div>
                <div className="mt-5 font-sans text-[46px] font-black text-[#09090B]">
                  SATU BURGER YANG MENGUBAH MULTIVERSE!
                </div>
                <p className="mt-4 text-[26px] font-bold text-[#27272A]">
                  Karena kebaikan Miles memberi burger pada Molecule Man, ia &amp; keluarganya resmi dipindahkan ke semesta utama Earth-616.
                </p>
              </div>
            </div>
          </>
        );

      // DETECTIVE TIMELINE TRACK 2027 (SinemaTalk horizontal red bar!)
      case "detective_2027_timeline":
        return (
          <>
            <BlurredClipBackdrop bgClip={block.bgClip} tint="radial-gradient(circle at 50% 45%, rgba(26,46,38,0.78) 0%, rgba(10,18,14,0.92) 100%)" />
            <div className={`relative z-10 flex h-full w-full flex-col items-center justify-center ${padClass}`}>
              <span className="font-mono text-[18px] font-bold tracking-[0.26em] text-[#FDE047] uppercase">ROADMAP MULTIVERSE 2027</span>
              <h2 className="mt-1 mb-8 text-center text-[46px] font-bold text-[#F3F1E8]" style={{ fontFamily: "Georgia, serif", fontStyle: "italic" }}>
                Hanya Berjarak 6 Bulan!
              </h2>
              <div className="flex flex-wrap items-center justify-center gap-12">
                <PolaroidCard img="miles-beyond/pol_miles.jpg" caption="Beyond Spider-Verse" rotate={-2} delay={0} compact={portrait} />
                <PolaroidCard img="miles-beyond/pol_multiverse.jpg" caption="Avengers: Secret Wars" rotate={2} delay={10} compact={portrait} />
              </div>
              <div className={`relative mt-10 flex items-center justify-between ${portrait ? "w-[820px] px-[60px]" : "w-[960px] px-[90px]"}`}>
                <div className="absolute inset-x-0 top-1/2 h-[5px] -translate-y-1/2 bg-[#EF4444]" />
                {[
                  { d: "18 JUNI 2027", s: "Tamatnya Trilogi Spider-Verse" },
                  { d: "DESEMBER 2027", s: "Puncak Avengers: Secret Wars" },
                ].map((m) => (
                  <div key={m.d} className="relative z-10 flex flex-col items-center text-center">
                    <div className="h-[22px] w-[22px] rounded-full border-[4px] border-[#EF4444] bg-[#F2EFE6]" />
                    <div className="mt-4 font-sans text-[24px] font-black text-white">{m.d}</div>
                    <div className="text-[19px] text-[#E5E7EB]" style={{ fontFamily: "Georgia, serif", fontStyle: "italic" }}>{m.s}</div>
                  </div>
                ))}
              </div>
            </div>
          </>
        );

      case "clay_feige_fact":
        return (
          <>
            <BlurredClipBackdrop bgClip={block.bgClip} tint="radial-gradient(circle at 50% 45%, rgba(16,24,42,0.74) 0%, rgba(6,10,20,0.88) 100%)" />
            <div className={`relative z-10 flex h-full w-full flex-col items-center justify-center ${padClass}`}>
              <div className="mb-8 rounded-full bg-[#2563EB] px-7 py-2 shadow-xl">
                <span className="font-mono text-[20px] font-black tracking-[0.2em] text-white uppercase">FAKTA RESMI STUDIO</span>
              </div>
              <div className={`grid w-full max-w-[1360px] gap-7 ${portrait ? "grid-cols-1" : "grid-cols-2"}`}>
                <div className="p-9" style={clayStyle("#FFE4E6", "rgba(225,29,72,0.28)")}>
                  <div className="font-mono text-[24px] font-black text-[#BE123C]">✕ DI SECRET WARS 2027</div>
                  <p className="mt-3 text-[26px] font-bold text-[#3F3F46]">
                    Kevin Feige menegaskan Miles Morales belum masuk jajaran live-action karena masih sepenuhnya dipegang Sony.
                  </p>
                </div>
                <div className="p-9" style={clayStyle("#D1FAE5", "rgba(5,150,105,0.28)")}>
                  <div className="font-mono text-[24px] font-black text-[#065F46]">✓ PELUANG PASCA-RESET</div>
                  <p className="mt-3 text-[26px] font-bold text-[#18181B]">
                    Setelah trilogi animasi tamat &amp; multiverse MCU di-reset, pintu live-action Miles terbuka lebar!
                  </p>
                </div>
              </div>
            </div>
          </>
        );

      // AUTHENTIC SPIDER-VERSE COMIC-GRAFFITI SCORE (ANTI-AI-SLOP!)
      case "cinematic_hype_score": {
        const score = interpolate(frame, [0, 36], [0, 9.8], { extrapolateRight: "clamp" });
        return (
          <>
            <BlurredClipBackdrop bgClip={block.bgClip} tint="rgba(225, 29, 72, 0.56)" />
            <AbsoluteFill
              className="pointer-events-none"
              style={{
                backgroundImage: "radial-gradient(rgba(9,9,11,0.28) 2.5px, transparent 2.5px)",
                backgroundSize: "16px 16px",
              }}
            />
            <div className={`relative z-10 flex h-full w-full flex-col items-center justify-center ${padClass}`}>
              <div
                className="relative max-w-[980px] border-[6px] border-[#09090B] bg-[#FFFDF5] px-12 py-10 text-center"
                style={{
                  transform: `rotate(-1.8deg) scale(${interpolate(enter, [0, 1], [0.86, 1])})`,
                  boxShadow: "14px 14px 0px #09090B, -8px -8px 0px #22D3EE",
                }}
              >
                {/* Masking tape corners */}
                <div className="absolute -top-5 left-10 h-9 w-28 -rotate-6 border-2 border-[#09090B]/30 bg-[#FDE047]/90" />
                <div className="absolute -top-5 right-10 h-9 w-28 rotate-6 border-2 border-[#09090B]/30 bg-[#FDE047]/90" />

                <div
                  className="inline-block border-[4px] border-[#09090B] bg-[#22D3EE] px-6 py-1 font-mono text-[22px] font-black tracking-[0.16em] text-[#09090B] uppercase"
                  style={{ boxShadow: "5px 5px 0px #09090B" }}
                >
                  LEVEL ANTUSIASME 2027
                </div>
                <div
                  className="mt-4 font-mono text-[104px] font-black leading-none text-[#09090B]"
                  style={{ textShadow: "5px 5px 0px #FB7185, -4px -4px 0px #22D3EE" }}
                >
                  {score.toFixed(1)}<span className="text-[44px] text-[#DC2626]">/10</span>
                </div>
                <div className="mt-4 border-t-[4px] border-[#09090B] pt-4 font-sans text-[28px] font-black text-[#18181B] uppercase">
                  IMAX ANIMASI PERTAMA • PUNCAK MULTIVERSE SAGA
                </div>
              </div>
            </div>
          </>
        );
      }

      // AUTHENTIC MILES MORALES SPIDER-VERSE OUTRO (ANTI-AI-SLOP!)
      case "cinematic_debate_outro":
      default:
        return (
          <>
            <BlurredClipBackdrop bgClip={block.bgClip} tint="rgba(15, 10, 28, 0.52)" />
            {/* Ben-Day halftone dots + diagonal Spider-Verse graffiti slash */}
            <AbsoluteFill
              className="pointer-events-none"
              style={{
                backgroundImage: "radial-gradient(rgba(255,255,255,0.14) 2.4px, transparent 2.4px)",
                backgroundSize: "18px 18px",
              }}
            />
            <div className={`relative z-10 flex h-full w-full flex-col items-center justify-center ${padClass}`}>
              {/* Top tilted comic tag */}
              <div
                className="mb-5 border-[5px] border-[#09090B] bg-[#FACC15] px-7 py-1.5"
                style={{
                  transform: `rotate(-3deg) scale(${interpolate(enter, [0, 1], [0.85, 1])})`,
                  boxShadow: "7px 7px 0px #09090B",
                }}
              >
                <span className="font-mono text-[24px] font-black tracking-[0.16em] text-[#09090B] uppercase">
                  ⚡ PILIH TIM LO!
                </span>
              </div>

              {/* Main Spider-Verse comic speech/graffiti headline slab */}
              <div
                className="relative w-full max-w-[1160px] border-[6px] border-[#09090B] bg-[#FFFDF5] px-10 py-9 text-center"
                style={{
                  transform: `rotate(1deg) scale(${interpolate(enter, [0, 1], [0.9, 1])})`,
                  boxShadow: "14px 14px 0px #EF4444, -9px -9px 0px #22D3EE",
                }}
              >
                <h2
                  className={`font-sans font-black leading-tight text-[#09090B] uppercase ${portrait ? "text-[40px]" : "text-[48px]"}`}
                  style={{ textShadow: "3px 3px 0px #FDE047" }}
                >
                  FOKUS TAMAT DI SPIDER-VERSE ATAU CAMEO DI SECRET WARS?
                </h2>

                <div className="mt-7 flex flex-wrap items-center justify-center gap-6">
                  <div
                    className="border-[5px] border-[#09090B] bg-[#E11D48] px-7 py-3 font-mono text-[24px] font-black text-white uppercase"
                    style={{ transform: "rotate(-2deg)", boxShadow: "7px 7px 0px #09090B" }}
                  >
                    FOKUS SPIDER-VERSE
                  </div>
                  <div
                    className="flex h-16 w-16 items-center justify-center rounded-full border-[5px] border-[#09090B] bg-[#FACC15] font-mono text-[24px] font-black text-[#09090B]"
                    style={{ boxShadow: "5px 5px 0px #09090B" }}
                  >
                    VS
                  </div>
                  <div
                    className="border-[5px] border-[#09090B] bg-[#0284C7] px-7 py-3 font-mono text-[24px] font-black text-white uppercase"
                    style={{ transform: "rotate(2deg)", boxShadow: "7px 7px 0px #09090B" }}
                  >
                    CAMEO SECRET WARS
                  </div>
                </div>

                <div
                  className="mt-6 inline-block border-[4px] border-[#09090B] bg-[#09090B] px-6 py-1.5 font-mono text-[20px] font-black tracking-[0.18em] text-[#FDE047] uppercase"
                  style={{ transform: "rotate(-1deg)" }}
                >
                  KOMEN DI BAWAH &amp; SUBSCRIBE!
                </div>
              </div>
            </div>
          </>
        );
    }
  };

  return (
    <AbsoluteFill className="overflow-hidden bg-[#06060C]">
      {renderContent()}
      <TransitionEffect type={block.transition} />
    </AbsoluteFill>
  );
};

// ============================================================================
// ANIMATED LOWER THIRD + SPIDER-VERSE SUBTITLE + PROGRESS BAR
// ============================================================================
const LowerThirdBar: React.FC<{ label: string; title: string; duration: number; portrait?: boolean }> = ({
  label,
  title,
  duration,
  portrait,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame, fps, config: { damping: 14, stiffness: 200 } });
  const exitOp = interpolate(frame, [Math.min(125, duration - 22), Math.min(148, duration)], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const op = enter * exitOp;
  if (op <= 0.01) return null;

  return (
    <div
      className={`pointer-events-none absolute z-40 flex items-center gap-4 rounded-xl border-l-[6px] border-[#FB7185] bg-[#0C0A16]/88 px-6 py-3 backdrop-blur-md ${
        portrait ? "top-[120px] left-[40px] max-w-[660px]" : "bottom-[160px] left-[58px]"
      }`}
      style={{
        opacity: op,
        transform: `translateX(${interpolate(enter, [0, 1], [-48, 0])}px)`,
        boxShadow: "0 12px 28px rgba(0,0,0,0.75)",
      }}
    >
      <div>
        <div className="font-mono text-[15px] font-black tracking-[0.22em] text-[#38BDF8] uppercase">{label}</div>
        <div className="font-sans text-[23px] font-extrabold text-white">{title}</div>
      </div>
    </div>
  );
};

const ACCENT_RE =
  /^(Miles|Morales|Beyond|Spider|Verse|Secret|Wars|Avengers|IMAX|Earth|42|616|1610|Prowler|Miguel|Gwen|Spot|Jefferson|Aaron|Kevin|Feige|Sony|Marvel|2027|Juni|Desember|Canon|Incursion|Battleworld|Doom)/i;

const SpiderVerseSubtitle: React.FC<{ subtitles: MilesSubtitle[]; portrait?: boolean }> = ({ subtitles, portrait }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  let active: MilesSubtitle | null = null;
  for (let i = 0; i < subtitles.length; i++) {
    if (t >= subtitles[i].startSec && t <= subtitles[i].endSec) {
      active = subtitles[i];
      break;
    }
  }
  if (!active) return null;

  const localF = Math.max(0, frame - Math.round(active.startSec * fps));
  const fadeIn = interpolate(localF, [0, 4], [0, 1], { extrapolateRight: "clamp" });
  const riseY = interpolate(localF, [0, 6], [10, 0], { extrapolateRight: "clamp" });
  const tokens = active.text.split(/\s+/);

  return (
    <div
      className={`pointer-events-none absolute z-40 flex justify-center ${
        portrait ? "inset-x-[56px] bottom-[215px]" : "inset-x-[140px] bottom-[54px]"
      }`}
      style={{ opacity: fadeIn, transform: `translateY(${riseY}px)` }}
    >
      <div
        className="rounded-2xl border border-[#FB7185]/40 bg-[#08060F]/86 px-7 py-3.5 text-center backdrop-blur-md"
        style={{ boxShadow: "0 10px 30px rgba(0,0,0,0.88), 0 0 22px rgba(251,113,133,0.2)" }}
      >
        <p
          className={`font-sans font-extrabold leading-snug tracking-tight ${portrait ? "text-[42px]" : "text-[38px]"}`}
          style={{ color: "#FFFFFF", WebkitTextStroke: "1.6px #07050C", paintOrder: "stroke fill" }}
        >
          {tokens.map((tok, i) => {
            const clean = tok.replace(/[^A-Za-z0-9]/g, "");
            const isAccent = ACCENT_RE.test(clean);
            return (
              <span
                key={`${i}-${tok}`}
                style={{
                  color: isAccent ? (i % 2 === 0 ? "#FB7185" : "#38BDF8") : "#FFFFFF",
                  textShadow: isAccent
                    ? "0 0 14px rgba(56,189,248,0.7), 0 2px 6px rgba(0,0,0,0.95)"
                    : "0 2px 6px rgba(0,0,0,0.95)",
                }}
              >
                {tok}
                {i < tokens.length - 1 ? " " : ""}
              </span>
            );
          })}
        </p>
      </div>
    </div>
  );
};

const ProgressBar: React.FC<{ totalFrames: number }> = ({ totalFrames }) => {
  const frame = useCurrentFrame();
  const pct = Math.min(100, Math.max(0, (frame / Math.max(1, totalFrames - 1)) * 100));
  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-0 z-50 h-[5px] bg-white/12">
      <div
        className="h-full"
        style={{
          width: `${pct.toFixed(2)}%`,
          background: "linear-gradient(90deg, #FB7185 0%, #38BDF8 100%)",
          boxShadow: "0 0 12px rgba(251,113,133,0.75)",
        }}
      />
    </div>
  );
};

// ============================================================================
// PERSON MENTION PHOTO POP-UP (E.G. KEVIN FEIGE — REAL PORTRAIT + NAME CARD!)
// ============================================================================
const PersonMentionPopUp: React.FC<{
  img: string;
  name: string;
  role: string;
  duration: number;
  portrait?: boolean;
}> = ({ img, name, role, duration, portrait }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame, fps, config: { damping: 12, stiffness: 210 } });
  const exit = interpolate(frame, [Math.max(0, duration - 12), duration], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const op = enter * exit;
  if (op <= 0.01) return null;

  return (
    <div
      className={`pointer-events-none absolute z-50 ${
        portrait ? "top-[245px] right-[44px]" : "top-[115px] right-[72px]"
      }`}
      style={{
        opacity: op,
        transform: `translateY(${interpolate(enter, [0, 1], [-36, 0])}px) scale(${interpolate(enter, [0, 1], [0.78, 1])}) rotate(2.5deg)`,
      }}
    >
      <div
        className="relative flex flex-col items-center border-[5px] border-[#09090B] bg-[#FFFDF5] p-3 pb-4"
        style={{
          width: portrait ? 275 : 310,
          boxShadow: "11px 11px 0px #09090B, -6px -6px 0px #22D3EE",
        }}
      >
        {/* Masking tape strip */}
        <div className="absolute -top-4 left-1/2 h-7 w-24 -translate-x-1/2 -rotate-2 border border-[#09090B]/30 bg-[#FACC15]/95" />
        <div
          className="w-full overflow-hidden border-[3px] border-[#09090B] bg-[#18181B]"
          style={{ height: portrait ? 265 : 295 }}
        >
          <Img
            src={staticFile(img)}
            className="h-full w-full object-cover"
            style={{ objectPosition: "50% 15%" }}
          />
        </div>
        <div className="mt-3 w-full border-[3px] border-[#09090B] bg-[#E11D48] px-3 py-1 text-center">
          <div className="font-sans text-[24px] font-black tracking-wide text-white uppercase">
            {name}
          </div>
        </div>
        <div className="mt-1.5 font-mono text-[14px] font-black tracking-[0.14em] text-[#18181B] uppercase">
          {role}
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// 1. LANDSCAPE COMPOSITION (1920 x 1080 | 30 fps)
// ============================================================================
export const MilesBeyondSecretWarsLandscape: React.FC = () => {
  const { chapters, subtitles, totalFrames } = MILES_BEYOND_DATA.landscape;

  return (
    <AbsoluteFill className="overflow-hidden bg-[#06060C]">
      {chapters.map((ch) => (
        <Sequence key={ch.id} from={ch.from} durationInFrames={ch.duration}>
          <Audio src={staticFile(ch.audioFile)} volume={1} />
          {ch.visuals.map((block, idx) => (
            <Sequence key={`${ch.id}-v${idx}`} from={block.from} durationInFrames={block.duration}>
              {block.kind === "clip" ? (
                <MutedLoopClip block={block} />
              ) : (
                <InfographicScene block={block} />
              )}
            </Sequence>
          ))}
          <LowerThirdBar label={ch.label} title={ch.title} duration={ch.duration} />
        </Sequence>
      ))}
      {/* Pop-up real portrait when Kevin Feige is mentioned at 361.9s */}
      <Sequence from={10845} durationInFrames={210}>
        <PersonMentionPopUp
          img="miles-beyond/person_kevin_feige.jpg"
          name="Kevin Feige"
          role="Presiden Marvel Studios"
          duration={210}
        />
      </Sequence>
      <SpiderVerseSubtitle subtitles={subtitles} />
      <ProgressBar totalFrames={totalFrames} />
    </AbsoluteFill>
  );
};

// ============================================================================
// 2. PORTRAIT COMPOSITION (1080 x 1920 | 30 fps) — WITH SPIDER-WEB CAPTION!
// ============================================================================
function expandPhrasesToWords(subtitles: MilesSubtitle[]): DirectedComicWord[] {
  const out: DirectedComicWord[] = [];
  for (const s of subtitles) {
    const rawTokens = s.text.split(/\s+/).filter(Boolean);
    if (rawTokens.length === 0) continue;
    const weights = rawTokens.map((w) => Math.max(w.replace(/[^A-Za-z0-9]/g, "").length, 2));
    const totalW = weights.reduce((a, b) => a + b, 0);
    const dur = Math.max(0.1, s.endSec - s.startSec);
    let cursor = s.startSec;
    for (let i = 0; i < rawTokens.length; i++) {
      const clean = rawTokens[i].replace(/^["'(]+|["'.,!?:;)]+$/g, "") || rawTokens[i];
      const wDur = (weights[i] / totalW) * dur;
      out.push({
        text: clean,
        startSec: Number(cursor.toFixed(3)),
        endSec: Number((cursor + wDur).toFixed(3)),
      });
      cursor += wDur;
    }
  }
  return out;
}

export const MilesBeyondSecretWarsPortrait: React.FC = () => {
  const frame = useCurrentFrame();
  const { audioFile, visuals, subtitles, totalFrames } = MILES_BEYOND_DATA.portrait;
  const portraitWords = React.useMemo(() => expandPhrasesToWords(subtitles), [subtitles]);

  // Auto-dodge: move center Spider-Web subtitle down to 80% whenever an infographic is on screen!
  const activeBlock = visuals.find((b) => frame >= b.from && frame < b.from + b.duration);
  const captionTopPct = activeBlock?.kind === "infographic" ? 80 : 50;

  return (
    <AbsoluteFill className="overflow-hidden bg-[#06060C]">
      <Audio src={staticFile(audioFile)} volume={1} />
      {visuals.map((block, idx) => (
        <Sequence key={`p-${idx}`} from={block.from} durationInFrames={block.duration}>
          {block.kind === "clip" ? (
            <MutedLoopClip block={block} portrait />
          ) : (
            <InfographicScene block={block} portrait />
          )}
        </Sequence>
      ))}
      <LowerThirdBar label="BEYOND THE SPIDER-VERSE" title="Kaitan ke Avengers: Secret Wars" duration={180} portrait />
      {/* Pop-up real portrait when Kevin Feige is mentioned at 43.2s */}
      <Sequence from={1285} durationInFrames={165}>
        <PersonMentionPopUp
          img="miles-beyond/person_kevin_feige.jpg"
          name="Kevin Feige"
          role="Presiden Marvel Studios"
          duration={165}
          portrait
        />
      </Sequence>
      <SpiderWebCaption words={portraitWords} topPercent={captionTopPct} />
      <ProgressBar totalFrames={totalFrames} />
    </AbsoluteFill>
  );
};

// ============================================================================
// 3. YOUTUBE THUMBNAIL (1280 x 720)
// ============================================================================
export const MilesBeyondThumbnail: React.FC = () => (
  <AbsoluteFill className="overflow-hidden bg-[#06060C]" style={{ fontFamily: "'Montserrat', 'Arial Black', sans-serif" }}>
    <div className="absolute inset-y-0 left-0 w-[55%] overflow-hidden" style={{ clipPath: "polygon(0 0, 100% 0, 86% 100%, 0% 100%)" }}>
      <Img src={staticFile("miles-beyond/pol_miles.jpg")} className="h-full w-full object-cover" style={{ filter: "contrast(1.18) saturate(1.2)" }} />
      <AbsoluteFill style={{ background: "linear-gradient(120deg, rgba(225,29,72,0.25) 0%, rgba(0,0,0,0.1) 55%, rgba(56,189,248,0.3) 100%)" }} />
    </div>
    <div className="absolute inset-y-0 right-0 w-[55%] overflow-hidden" style={{ clipPath: "polygon(14% 0, 100% 0, 100% 100%, 0% 100%)" }}>
      <Img src={staticFile("miles-beyond/pol_multiverse.jpg")} className="h-full w-full object-cover" style={{ filter: "contrast(1.2) saturate(1.25)" }} />
      <AbsoluteFill style={{ background: "linear-gradient(240deg, rgba(16,185,129,0.22) 0%, rgba(0,0,0,0.12) 55%, rgba(225,29,72,0.28) 100%)" }} />
    </div>
    <svg width={1280} height={720} viewBox="0 0 1280 720" className="pointer-events-none absolute inset-0">
      <line x1={704} y1={-10} x2={576} y2={730} stroke="#FB7185" strokeWidth={12} strokeOpacity={0.85} />
      <line x1={704} y1={-10} x2={576} y2={730} stroke="#38BDF8" strokeWidth={4} />
    </svg>
    <AbsoluteFill className="pointer-events-none" style={{ background: "linear-gradient(180deg, rgba(6,6,14,0.45) 0%, rgba(6,6,14,0) 28%, rgba(6,6,14,0.18) 58%, rgba(6,6,14,0.94) 100%)" }} />
    <div className="absolute top-[28px] left-[36px] rounded-lg border-[2.5px] border-[#FB7185] bg-[#160714]/92 px-5 py-2">
      <span className="font-mono text-[22px] font-black tracking-[0.14em] text-[#FECDD3] uppercase">FAKTA TERBARU 2027</span>
    </div>
    <div className="absolute top-[28px] right-[36px] rounded-lg border-[2.5px] border-[#38BDF8] bg-[#071824]/92 px-5 py-2">
      <span className="font-mono text-[22px] font-black tracking-[0.14em] text-[#BAE6FD] uppercase">18 JUNI 2027 • IMAX</span>
    </div>
    <div className="absolute inset-x-0 bottom-[26px] flex flex-col items-center text-center">
      <div style={{ fontSize: 74, fontWeight: 900, lineHeight: 0.98, color: "#FFFFFF", WebkitTextStroke: "10px #06060C", paintOrder: "stroke fill", textShadow: "0 8px 0 #06060C" }}>
        MILES <span style={{ color: "#FB7185" }}>→</span> <span style={{ color: "#38BDF8" }}>SECRET WARS?</span>
      </div>
      <div className="mt-2 rounded-full border-[3px] border-[#FACC15] bg-[#DC2626] px-8 py-1.5">
        <span className="text-[32px] font-black tracking-[0.06em] text-white uppercase">
          FAKTA BEYOND THE SPIDER-VERSE!
        </span>
      </div>
    </div>
  </AbsoluteFill>
);
