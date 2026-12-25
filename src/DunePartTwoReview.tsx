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
import { DUNE2_REVIEW_DATA } from "./data/dunePartTwoReview";
import type { ReviewSubtitle, ReviewVisualBlock } from "./data/ramayanaRiseLegendReview";

const CLIP_DURATION_FRAMES = 108; // 3.6s @ 30fps

// ============================================================================
// MUTED LOOPING CLIP PLAYER (2–5s transformative zoom + Dune spice grade)
// ============================================================================
const MutedLoopClip: React.FC<{ block: ReviewVisualBlock }> = ({ block }) => {
  const frame = useCurrentFrame();
  const loopIdx = Math.floor(frame / CLIP_DURATION_FRAMES);
  const localF = frame % CLIP_DURATION_FRAMES;

  const scaleStart = loopIdx % 2 === 0 ? 1.03 : 1.11;
  const scaleEnd = loopIdx % 2 === 0 ? 1.11 : 1.04;
  const scale = interpolate(localF, [0, CLIP_DURATION_FRAMES], [scaleStart, scaleEnd], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const panX = loopIdx % 2 === 0
    ? interpolate(localF, [0, CLIP_DURATION_FRAMES], [-10, 10])
    : interpolate(localF, [0, CLIP_DURATION_FRAMES], [10, -10]);
  const fadeIn = interpolate(frame, [0, 10], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const labelOp = interpolate(frame, [6, 18, Math.max(24, block.duration - 16), block.duration], [0, 0.9, 0.9, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill className="overflow-hidden bg-[#0A0704]" style={{ opacity: fadeIn }}>
      <div
        className="h-full w-full"
        style={{
          transform: `scale(${scale}) translateX(${panX}px)`,
          filter: "contrast(1.06) saturate(1.08) brightness(0.95)",
        }}
      >
        <Loop durationInFrames={CLIP_DURATION_FRAMES}>
          <OffthreadVideo src={staticFile(block.file!)} muted className="h-full w-full object-cover" />
        </Loop>
      </div>
      <AbsoluteFill
        className="pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at 50% 45%, rgba(15,10,5,0) 42%, rgba(8,5,2,0.72) 100%)",
        }}
      />
      <AbsoluteFill
        className="pointer-events-none"
        style={{
          background:
            "linear-gradient(180deg, rgba(8,6,3,0.48) 0%, rgba(8,6,3,0) 24%, rgba(8,6,3,0) 68%, rgba(8,6,3,0.88) 100%)",
        }}
      />
      {block.label && (
        <div
          className="pointer-events-none absolute top-[48px] right-[64px] rounded-full border border-[#38BDF8]/60 bg-[#0A0F14]/82 px-5 py-1.5 backdrop-blur-md"
          style={{ opacity: labelOp }}
        >
          <span className="font-mono text-[18px] font-bold tracking-[0.2em] text-[#BAE6FD] uppercase">
            {block.label}
          </span>
        </div>
      )}
    </AbsoluteFill>
  );
};

// ============================================================================
// STYLE 1: DETECTIVE EVIDENCE BOARD (INSPIRED BY SINEMATALK hEG0S03xv9w)
// Muted forest-green felt board + Polaroids + Red pushpins + Sagging yarn + Stamps
// ============================================================================
const DetectiveBoardShell: React.FC<{
  tag?: string;
  title?: string;
  children: React.ReactNode;
}> = ({ tag, title, children }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame, fps, config: { damping: 14, stiffness: 160 } });

  return (
    <AbsoluteFill
      className="flex flex-col items-center justify-center px-[95px] pb-[110px] pt-[55px]"
      style={{
        background:
          "radial-gradient(circle at 50% 42%, #2B3C33 0%, #1D2B24 62%, #111A15 100%)",
      }}
    >
      {/* Subtle matte cork/felt noise grid */}
      <AbsoluteFill
        className="pointer-events-none opacity-15"
        style={{
          backgroundImage:
            "radial-gradient(rgba(255,255,255,0.22) 1px, transparent 1px), radial-gradient(rgba(0,0,0,0.35) 1px, transparent 1px)",
          backgroundSize: "14px 14px, 9px 9px",
          backgroundPosition: "0 0, 4px 5px",
        }}
      />
      {(tag || title) && (
        <div
          className="z-10 mb-8 flex flex-col items-center gap-1.5 text-center"
          style={{ opacity: enter, transform: `translateY(${interpolate(enter, [0, 1], [-16, 0])}px)` }}
        >
          {tag && (
            <span className="font-mono text-[18px] font-bold tracking-[0.26em] text-[#E5E7EB]/80 uppercase">
              {tag}
            </span>
          )}
          {title && (
            <h2
              className="text-[48px] font-bold tracking-tight text-[#F3F1E8]"
              style={{ fontFamily: "Georgia, 'Times New Roman', serif", fontStyle: "italic" }}
            >
              {title}
            </h2>
          )}
        </div>
      )}
      <div className="relative z-10 w-full max-w-[1520px]">{children}</div>
    </AbsoluteFill>
  );
};

const RedPushpin: React.FC = () => (
  <div
    className="absolute -top-[14px] left-1/2 z-30 h-[24px] w-[24px] -translate-x-1/2 rounded-full"
    style={{
      background: "radial-gradient(circle at 32% 30%, #FF6B6B 0%, #C82323 55%, #6F0E0E 100%)",
      boxShadow: "0 6px 10px rgba(0,0,0,0.58), inset 0 -2px 4px rgba(0,0,0,0.35)",
    }}
  />
);

const PolaroidCard: React.FC<{
  img: string;
  caption: string;
  rotate?: number;
  grayscale?: boolean;
  delay?: number;
  stamp?: { text: string; color: "red" | "blue" };
  redCircle?: boolean;
}> = ({ img, caption, rotate = 0, grayscale = false, delay = 0, stamp, redCircle = false }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: Math.max(0, frame - delay), fps, config: { damping: 13, stiffness: 175 } });
  const stampEnter = spring({ frame: Math.max(0, frame - delay - 14), fps, config: { damping: 11, stiffness: 250 } });

  return (
    <div
      className="relative flex flex-col items-center p-[14px] pb-[20px]"
      style={{
        width: 268,
        backgroundColor: "#EFECE3",
        boxShadow: "0 20px 38px rgba(0,0,0,0.58), 0 4px 10px rgba(0,0,0,0.4)",
        transform: `rotate(${rotate}deg) scale(${interpolate(p, [0, 1], [0.88, 1])}) translateY(${interpolate(p, [0, 1], [-22, 0])}px)`,
        opacity: p,
      }}
    >
      <RedPushpin />

      {/* Loose sketchy red marker oval around key card */}
      {redCircle && (
        <svg
          width={330}
          height={370}
          viewBox="-165 -185 330 370"
          className="pointer-events-none absolute -top-[28px] -left-[31px] z-20"
          style={{ opacity: stampEnter }}
        >
          <ellipse
            rx={148}
            ry={168}
            fill="none"
            stroke="#C82323"
            strokeWidth={5.5}
            transform="rotate(-4)"
            strokeDasharray="10 0"
          />
          <ellipse
            rx={142}
            ry={161}
            fill="none"
            stroke="#C82323"
            strokeWidth={3.5}
            transform="rotate(3)"
            strokeOpacity={0.8}
          />
        </svg>
      )}

      <div className="relative h-[240px] w-[240px] overflow-hidden bg-[#1A1A1A]">
        <Img
          src={staticFile(img)}
          className="h-full w-full object-cover"
          style={{
            filter: grayscale
              ? "grayscale(100%) contrast(1.14) brightness(1.08)"
              : "contrast(1.08) saturate(1.08) brightness(1.26)",
          }}
        />
      </div>

      {stamp && (
        <div
          className="pointer-events-none absolute top-[120px] left-1/2 z-30 whitespace-nowrap px-4 py-1.5"
          style={{
            opacity: stampEnter,
            transform: `translate(-50%, -50%) rotate(-10deg) scale(${interpolate(stampEnter, [0, 1], [1.45, 1])})`,
            backgroundColor: "rgba(255,255,255,0.92)",
            border: `4px double ${stamp.color === "red" ? "#C02828" : "#1F4E8C"}`,
            color: stamp.color === "red" ? "#C02828" : "#1F4E8C",
            boxShadow: "0 6px 14px rgba(0,0,0,0.45)",
          }}
        >
          <span className="font-mono text-[22px] font-black tracking-[0.12em] uppercase">
            {stamp.text}
          </span>
        </div>
      )}

      <div
        className="mt-4 text-center text-[25px] font-bold text-[#1A1A1A]"
        style={{ fontFamily: "Georgia, 'Times New Roman', serif", fontStyle: "italic" }}
      >
        {caption}
      </div>
    </div>
  );
};

// ============================================================================
// STYLE 2: COSMIC / WORLD DIAGRAM CANVAS (INSPIRED BY SINEMATALK hEG0S03xv9w)
// ============================================================================
const CosmicCanvasShell: React.FC<{
  tag: string;
  title: string;
  children: React.ReactNode;
}> = ({ tag, title, children }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame, fps, config: { damping: 14, stiffness: 170 } });

  return (
    <AbsoluteFill
      className="flex flex-col items-center justify-center px-[110px] pb-[110px] pt-[60px]"
      style={{
        background: "radial-gradient(circle at 50% 48%, #0E1C21 0%, #05090B 65%, #020304 100%)",
      }}
    >
      {/* Subtle sparse stars */}
      <svg width={1920} height={1080} className="pointer-events-none absolute inset-0 opacity-65">
        {Array.from({ length: 42 }, (_, i) => {
          const cx = ((i * 197 + 63) % 1880) + 20;
          const cy = ((i * 131 + 41) % 980) + 20;
          const r = i % 5 === 0 ? 2.1 : 1.2;
          return <circle key={i} cx={cx} cy={cy} r={r} fill={i % 3 === 0 ? "#6FFFD2" : "#FFFFFF"} opacity={0.35 + (i % 4) * 0.15} />;
        })}
      </svg>

      <div
        className="z-10 mb-10 flex flex-col items-center gap-2 text-center"
        style={{ opacity: enter, transform: `translateY(${interpolate(enter, [0, 1], [-18, 0])}px)` }}
      >
        <span className="font-mono text-[19px] font-bold tracking-[0.26em] text-[#6FFFD2] uppercase">
          {tag}
        </span>
        <h2 className="font-sans text-[54px] font-black tracking-tight text-white">
          {title}
        </h2>
      </div>
      <div className="relative z-10 w-full max-w-[1480px]">{children}</div>
    </AbsoluteFill>
  );
};

// ============================================================================
// STYLE 3: COMIC PANEL SHELL
// ============================================================================
const ComicPanelShell: React.FC<{
  tag: string;
  title: string;
  bg?: string;
  accent?: string;
  children: React.ReactNode;
}> = ({ tag, title, bg = "#FDE68A", accent = "#DC2626", children }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame, fps, config: { damping: 11, stiffness: 220 } });

  return (
    <AbsoluteFill
      className="flex flex-col items-center justify-center px-[110px] pb-[115px] pt-[60px]"
      style={{
        backgroundColor: bg,
        backgroundImage: "radial-gradient(rgba(9,9,11,0.16) 2.2px, transparent 2.2px)",
        backgroundSize: "18px 18px",
      }}
    >
      <div
        className="z-10 mb-9 flex flex-col items-center gap-3 text-center"
        style={{ opacity: enter, transform: `rotate(-1.2deg) scale(${interpolate(enter, [0, 1], [0.9, 1])})` }}
      >
        <div className="border-[4px] border-[#09090B] px-6 py-1.5" style={{ backgroundColor: accent, boxShadow: "6px 6px 0px #09090B" }}>
          <span className="font-mono text-[22px] font-black tracking-[0.18em] text-white uppercase">{tag}</span>
        </div>
        <h2 className="border-[5px] border-[#09090B] bg-[#FFFDF5] px-10 py-2 font-sans text-[50px] font-black tracking-tight text-[#09090B] uppercase" style={{ boxShadow: "9px 9px 0px #09090B" }}>
          {title}
        </h2>
      </div>
      <div className="z-10 w-full max-w-[1440px]">{children}</div>
    </AbsoluteFill>
  );
};

// ============================================================================
// STYLE 4: CLAYMATION DIORAMA SHELL
// ============================================================================
const ClayDioramaShell: React.FC<{
  tag: string;
  title: string;
  bg?: string;
  pillColor?: string;
  children: React.ReactNode;
}> = ({ tag, title, bg = "#F6ECE0", pillColor = "#D97706", children }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame, fps, config: { damping: 13, stiffness: 165 } });
  const boil = Math.sin(Math.floor(frame / 5) * 1.7) * 0.45;

  return (
    <AbsoluteFill
      className="flex flex-col items-center justify-center px-[115px] pb-[115px] pt-[60px]"
      style={{ background: `radial-gradient(circle at 30% 25%, #FFF8F0 0%, ${bg} 62%, #E5D3BE 100%)` }}
    >
      <div
        className="z-10 mb-10 flex flex-col items-center gap-3 text-center"
        style={{ opacity: enter, transform: `translateY(${interpolate(enter, [0, 1], [-18, 0])}px) rotate(${boil}deg)` }}
      >
        <div
          className="rounded-full px-7 py-2"
          style={{
            backgroundColor: pillColor,
            boxShadow: "inset 0 4px 8px rgba(255,255,255,0.38), inset 0 -5px 10px rgba(0,0,0,0.22), 0 10px 22px rgba(0,0,0,0.18)",
          }}
        >
          <span className="font-mono text-[20px] font-black tracking-[0.2em] text-white uppercase">{tag}</span>
        </div>
        <h2 className="font-sans text-[54px] font-black tracking-tight text-[#3E2414]" style={{ textShadow: "0 3px 0 rgba(255,255,255,0.9)" }}>
          {title}
        </h2>
      </div>
      <div className="z-10 w-full max-w-[1440px]">{children}</div>
    </AbsoluteFill>
  );
};

// ============================================================================
// STYLE 5: CINEMATIC SHELL (FINAL SCORE & MORAL OUTRO)
// ============================================================================
const CinematicShell: React.FC<{
  tag: string;
  title: string;
  children: React.ReactNode;
}> = ({ tag, title, children }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame, fps, config: { damping: 14, stiffness: 170 } });

  return (
    <AbsoluteFill
      className="flex flex-col items-center justify-center px-[120px] pb-[115px] pt-[65px]"
      style={{ background: "radial-gradient(circle at 50% 38%, #26180B 0%, #100B06 58%, #060402 100%)" }}
    >
      <div
        className="z-10 mb-10 flex flex-col items-center gap-3 text-center"
        style={{ opacity: enter, transform: `translateY(${interpolate(enter, [0, 1], [-20, 0])}px)` }}
      >
        <div className="rounded-full border border-[#38BDF8]/70 bg-[#0A1E2B]/90 px-6 py-1.5">
          <span className="font-mono text-[20px] font-bold tracking-[0.24em] text-[#7DD3FC] uppercase">{tag}</span>
        </div>
        <h2 className="font-sans text-[56px] font-black tracking-tight text-[#FFFBEB]">{title}</h2>
      </div>
      <div className="z-10 w-full max-w-[1440px]">{children}</div>
    </AbsoluteFill>
  );
};

// Helper styles
const clayStyle = (bg: string, edge: string): React.CSSProperties => ({
  backgroundColor: bg,
  borderRadius: 34,
  boxShadow: `inset 0 6px 10px rgba(255,255,255,0.65), inset 0 -10px 18px ${edge}, 0 18px 34px rgba(62,36,20,0.18)`,
});

const comicStyle = (bg: string, rot = "0deg"): React.CSSProperties => ({
  backgroundColor: bg,
  border: "5px solid #09090B",
  boxShadow: "10px 10px 0px #09090B",
  transform: `rotate(${rot})`,
});

// ============================================================================
// INFOGRAPHIC LIBRARY (12 UNIQUE CARDS ACROSS ALL 5 STYLES)
// ============================================================================
const InfographicScene: React.FC<{ card: string }> = ({ card }) => {
  const frame = useCurrentFrame();

  switch (card) {
    // 1. DETECTIVE BOARD (SinemaTalk Polaroids + sagging red string!)
    case "detective_cast_board":
      return (
        <DetectiveBoardShell tag="PAPAN BUKTI • KARAKTER KUNCI" title="Jaringan Kekuasaan di Arrakis">
          <div className="relative flex items-start justify-center gap-12 pt-4">
            {/* Curved sagging red yarn connectors looping pushpin-to-pushpin */}
            <svg
              width={1320}
              height={120}
              viewBox="0 0 1320 120"
              className="pointer-events-none absolute -top-[16px] left-1/2 z-20 -translate-x-1/2"
            >
              <path d="M 160 20 Q 330 78 500 26" fill="none" stroke="#C82323" strokeWidth={4} />
              <path d="M 500 26 Q 660 80 820 22" fill="none" stroke="#C82323" strokeWidth={4} />
              <path d="M 820 22 Q 990 78 1160 24" fill="none" stroke="#C82323" strokeWidth={4} />
            </svg>
            <PolaroidCard img="dune2-review/pol_paul.jpg" caption="Paul Atreides" rotate={-3} delay={0} />
            <PolaroidCard img="dune2-review/pol_chani.jpg" caption="Chani" rotate={2.2} delay={7} />
            <PolaroidCard img="dune2-review/pol_feyd.jpg" caption="Feyd-Rautha" rotate={-2} grayscale delay={14} />
            <PolaroidCard img="dune2-review/pol_emperor.jpg" caption="Emperor Shaddam" rotate={3.1} delay={21} />
          </div>
        </DetectiveBoardShell>
      );

    // 2. COMIC PANEL
    case "comic_expectation_twist":
      return (
        <ComicPanelShell tag="PLOT TWIST" title="Ekspektasi vs Realita Cerita" bg="#FEF08A" accent="#DC2626">
          <div className="grid grid-cols-2 gap-8">
            <div className="p-10" style={comicStyle("#BAE6FD", "-1.6deg")}>
              <div className="font-mono text-[22px] font-black text-[#0369A1]">YANG KITA KIRA</div>
              <div className="mt-3 text-[40px] font-black text-[#09090B]">Pahlawan Penyelamat</div>
              <p className="mt-4 text-[26px] font-bold text-[#18181B]">Pangeran terbuang yang menang besar dan membawa kedamaian galaksi.</p>
            </div>
            <div className="p-10" style={comicStyle("#FECACA", "1.6deg")}>
              <div className="font-mono text-[22px] font-black text-[#B91C1C]">KENYATAANNYA</div>
              <div className="mt-3 text-[40px] font-black text-[#09090B]">Kisah Peringatan</div>
              <p className="mt-4 text-[26px] font-bold text-[#18181B]">Propaganda &amp; balas dendam mengubahnya menjadi pemimpin yang ditakuti.</p>
            </div>
          </div>
        </ComicPanelShell>
      );

    // 3. CLAYMATION DIORAMA
    case "clay_fremen_profile":
      return (
        <ClayDioramaShell tag="CATATAN DUNIA" title="Perjalanan Paul di Suku Fremen" pillColor="#D97706">
          <div className="grid grid-cols-3 gap-7">
            {[
              { t: "Belajar Gurun", d: "Berjalan tanpa ritme agar tidak memicu serangan cacing pasir.", bg: "#FEF3C7", edge: "rgba(217,119,6,0.28)" },
              { t: "Nama Muad'Dib", d: "Terinspirasi tikus kecil gurun yang cerdik &amp; tahan banting.", bg: "#E0F2FE", edge: "rgba(2,132,199,0.24)" },
              { t: "Shai-Hulud", d: "Ujian akhir menunggangi cacing raksasa sebagai bukti kelayakan.", bg: "#D1FAE5", edge: "rgba(5,150,105,0.24)" },
            ].map((item) => (
              <div key={item.t} className="p-9 text-center" style={clayStyle(item.bg, item.edge)}>
                <div className="font-mono text-[26px] font-black text-[#451A03]">{item.t}</div>
                <p className="mt-4 text-[25px] font-bold leading-relaxed text-[#3E2414]" dangerouslySetInnerHTML={{ __html: item.d }} />
              </div>
            ))}
          </div>
        </ClayDioramaShell>
      );

    // 4. DETECTIVE BOARD TIMELINE TRACK (SinemaTalk horizontal red bar + pinned Polaroids!)
    case "detective_timeline":
      return (
        <DetectiveBoardShell tag="TIMELINE TRANSFORMASI" title="Dari Orang Luar Menjadi Lisan al-Gaib">
          <div className="flex flex-col items-center">
            <div className="flex items-end justify-center gap-16">
              {[
                { img: "dune2-review/pol_paul.jpg", cap: "Orang Asing", phase: "TAHAP 1", sub: "Diremehkan Fremen", rot: -2.2 },
                { img: "dune2-review/pol_fremen.jpg", cap: "Penunggang Cacing", phase: "TAHAP 2", sub: "Muad'Dib Diterima", rot: 1.8 },
                { img: "dune2-review/pol_chani.jpg", cap: "Suara Nurani", phase: "TAHAP 3", sub: "Chani Mulai Ragu", rot: -1.6 },
              ].map((t, i) => (
                <div key={t.phase} className="flex flex-col items-center">
                  <PolaroidCard img={t.img} caption={t.cap} rotate={t.rot} delay={i * 8} />
                </div>
              ))}
            </div>
            {/* Horizontal red timeline bar */}
            <div className="relative mt-10 flex w-[1120px] items-center justify-between px-[90px]">
              <div className="absolute inset-x-0 top-1/2 h-[5px] -translate-y-1/2 bg-[#C82323]" />
              {[
                { p: "TAHAP 1", s: "Bertahan Hidup di Gurun" },
                { p: "TAHAP 2", s: "Menunggangi Shai-Hulud" },
                { p: "TAHAP 3", s: "Rakyat Jadi Fanatik" },
              ].map((m) => (
                <div key={m.p} className="relative z-10 flex flex-col items-center">
                  <div className="h-[22px] w-[22px] rounded-full border-[4px] border-[#C82323] bg-[#F2F0E8]" />
                  <div className="mt-4 font-sans text-[22px] font-black text-white">{m.p}</div>
                  <div className="text-[19px] text-[#E5E7EB]/85" style={{ fontFamily: "Georgia, serif", fontStyle: "italic" }}>{m.s}</div>
                </div>
              ))}
            </div>
          </div>
        </DetectiveBoardShell>
      );

    // 5. COSMIC DIAGRAM CANVAS (SinemaTalk glowing planets & mint-cyan arcs!)
    case "cosmic_planets_diagram":
      return (
        <CosmicCanvasShell tag="PETA KEKUASAAN GALAKSI" title="Kontras Tiga Dunia Utama">
          <div className="relative flex items-center justify-between px-10">
            <svg width={1320} height={220} viewBox="0 0 1320 220" className="pointer-events-none absolute top-[60px] left-1/2 -translate-x-1/2">
              <path d="M 220 120 Q 440 15 660 80" fill="none" stroke="#6FFFD2" strokeWidth={3} strokeDasharray="8 8" opacity={0.85} />
              <path d="M 660 80 Q 880 15 1100 120" fill="none" stroke="#6FFFD2" strokeWidth={3} strokeDasharray="8 8" opacity={0.85} />
            </svg>
            {[
              { name: "Giedi Prime", role: "Harkonnen • Hitam-Putih", color: "#334155", glow: "#94A3B8", size: 170 },
              { name: "Arrakis", role: "Spice • Fremen • Gurun Emas", color: "#D97706", glow: "#FACC15", size: 220 },
              { name: "Kaitain", role: "Tahta Kaisar Shaddam IV", color: "#0E7490", glow: "#6FFFD2", size: 170 },
            ].map((pl) => (
              <div key={pl.name} className="z-10 flex flex-col items-center text-center">
                <div
                  className="rounded-full"
                  style={{
                    width: pl.size,
                    height: pl.size,
                    background: `radial-gradient(circle at 32% 30%, ${pl.glow} 0%, ${pl.color} 55%, #05080B 100%)`,
                    boxShadow: `0 0 55px ${pl.glow}55`,
                  }}
                />
                <div className="mt-6 font-sans text-[32px] font-black text-white">{pl.name}</div>
                <div className="mt-1 text-[22px] text-[#99F6E4]" style={{ fontFamily: "Georgia, serif", fontStyle: "italic" }}>{pl.role}</div>
              </div>
            ))}
          </div>
        </CosmicCanvasShell>
      );

    // 6. COMIC PANEL
    case "comic_bw_contrast":
      return (
        <ComicPanelShell tag="SINEMATOGRAFI JENIUS" title="Giedi Prime vs Arrakis" bg="#E5E7EB" accent="#09090B">
          <div className="grid grid-cols-2 gap-8">
            <div className="p-10" style={comicStyle("#18181B", "-1.2deg")}>
              <div className="font-mono text-[22px] font-black text-[#E5E7EB]">GIEDI PRIME</div>
              <div className="mt-2 text-[44px] font-black text-white">HITAM-PUTIH PEKAT</div>
              <p className="mt-4 text-[25px] font-semibold text-[#D4D4D8]">Di bawah matahari hitam, melambangkan dunia kejam, steril, dan tanpa empati.</p>
            </div>
            <div className="p-10" style={comicStyle("#FDE68A", "1.2deg")}>
              <div className="font-mono text-[22px] font-black text-[#92400E]">ARRAKIS</div>
              <div className="mt-2 text-[44px] font-black text-[#09090B]">EMAS &amp; DEBU HANGAT</div>
              <p className="mt-4 text-[25px] font-bold text-[#18181B]">Penuh bahaya, namun menyimpan ikatan emosional dan perjuangan rakyat Fremen.</p>
            </div>
          </div>
        </ComicPanelShell>
      );

    // 7. DETECTIVE BOARD + RUBBER STAMPS + RED MARKER CIRCLE (SinemaTalk 9:34 style!)
    case "detective_status_stamps":
      return (
        <DetectiveBoardShell tag="STATUS AKHIR BABAK 3" title="Korban & Pergeseran Takdir">
          <div className="flex items-start justify-center gap-16 pt-4">
            <PolaroidCard
              img="dune2-review/pol_paul.jpg"
              caption="Paul (Lama)"
              rotate={-2.5}
              grayscale
              delay={0}
              redCircle
              stamp={{ text: "BERUBAH", color: "red" }}
            />
            <PolaroidCard
              img="dune2-review/pol_chani.jpg"
              caption="Chani"
              rotate={1.8}
              delay={8}
              stamp={{ text: "PATAH HATI", color: "blue" }}
            />
            <PolaroidCard
              img="dune2-review/pol_feyd.jpg"
              caption="Feyd-Rautha"
              rotate={-1.5}
              grayscale
              delay={16}
              stamp={{ text: "TEWAS", color: "red" }}
            />
          </div>
        </DetectiveBoardShell>
      );

    // 8. CLAYMATION DIORAMA
    case "clay_turning_point":
      return (
        <ClayDioramaShell tag="TITIK BALIK" title="Efek Air Kehidupan" bg="#ECFDF5" pillColor="#0284C7">
          <div className="mx-auto max-w-[1140px] p-12 text-center" style={clayStyle("#FFFDF9", "rgba(2,132,199,0.24)")}>
            <div className="font-mono text-[24px] font-black tracking-[0.2em] text-[#0369A1]">SEBELUM → SESUDAH</div>
            <p className="mt-5 text-[32px] font-bold leading-relaxed text-[#1E293B]">
              Setelah meminum <span className="text-[#0284C7]">Water of Life</span>, Paul tidak lagi
              ragu menolak ramalan — ia berubah menjadi sosok dingin yang siap memicu perang demi
              membalas dendam.
            </p>
          </div>
        </ClayDioramaShell>
      );

    // 9. COMIC PANEL
    case "comic_final_duel":
      return (
        <ComicPanelShell tag="KLIMAKS" title="Duel Sunyi Tanpa Ledakan" bg="#FECACA" accent="#991B1B">
          <div className="grid grid-cols-3 gap-6">
            {[
              { t: "TANPA BASA-BASI", d: "Pertarungan pisau jarak dekat yang kasar dan realistis.", bg: "#FFFDF5", rot: "-1.5deg" },
              { t: "PSIKOLOGIS KUAT", d: "Bukan cuma adu fisik, tapi benturan dua calon penguasa.", bg: "#FEF08A", rot: "1.2deg" },
              { t: "ENDING DINGIN", d: "Paul menang, namun hati Chani langsung hancur.", bg: "#BFDBFE", rot: "-1deg" },
            ].map((item) => (
              <div key={item.t} className="p-8" style={comicStyle(item.bg, item.rot)}>
                <div className="font-mono text-[24px] font-black text-[#991B1B]">{item.t}</div>
                <p className="mt-3 text-[25px] font-bold text-[#09090B]">{item.d}</p>
              </div>
            ))}
          </div>
        </ComicPanelShell>
      );

    // 10. COSMIC DIAGRAM
    case "cosmic_holy_war":
      return (
        <CosmicCanvasShell tag="DAMPAK ENDING" title="Perang Suci Galaksi Dimulai">
          <div className="mx-auto max-w-[1160px] rounded-3xl border border-[#6FFFD2]/45 bg-[#07151A]/85 p-11 text-center" style={{ boxShadow: "0 0 60px rgba(111,255,210,0.14)" }}>
            <p className="text-[36px] font-bold italic text-[#F0FDFA]" style={{ fontFamily: "Georgia, serif" }}>
              “Bawa mereka ke surga.”
            </p>
            <p className="mt-5 font-mono text-[22px] font-bold tracking-[0.16em] text-[#6FFFD2]">
              KEKUASAAN MUTLAK • PENGORBANAN CINTA • DUNE: MESSIAH
            </p>
          </div>
        </CosmicCanvasShell>
      );

    // 11. CLAYMATION DIORAMA
    case "clay_pros_cons":
      return (
        <ClayDioramaShell tag="RANGKUMAN REVIEW" title="Kelebihan vs Kekurangan" bg="#F6ECE0" pillColor="#2563EB">
          <div className="grid grid-cols-2 gap-8">
            <div className="p-9" style={clayStyle("#D1FAE5", "rgba(5,150,105,0.28)")}>
              <div className="font-mono text-[26px] font-black text-[#065F46]">✓ KELEBIHAN</div>
              <ul className="mt-5 space-y-4 text-[26px] font-bold text-[#064E3B]">
                <li>• Visual &amp; sinematografi skala raksasa</li>
                <li>• Tata suara &amp; skor Hans Zimmer</li>
                <li>• Transformasi akting Timothée Chalamet</li>
                <li>• Arena hitam-putih Giedi Prime ikonik</li>
              </ul>
            </div>
            <div className="p-9" style={clayStyle("#FFE4E6", "rgba(225,29,72,0.26)")}>
              <div className="font-mono text-[26px] font-black text-[#9F1239]">✕ KEKURANGAN</div>
              <ul className="mt-5 space-y-4 text-[26px] font-bold text-[#4C0519]">
                <li>• Wajib menonton Bagian 1 terlebih dulu</li>
                <li>• Minim rekap awal bagi penonton baru</li>
              </ul>
            </div>
          </div>
        </ClayDioramaShell>
      );

    // 12. CINEMATIC FINAL SCORE
    case "cinematic_score": {
      const score = interpolate(frame, [0, 40], [0, 9.5], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
      return (
        <CinematicShell tag="SKOR AKHIR" title="Penilaian Dune: Part Two (2024)">
          <div className="mx-auto flex max-w-[920px] items-center justify-center gap-12 rounded-3xl border-2 border-[#38BDF8] bg-[#071824]/95 p-12 shadow-2xl">
            <div className="flex h-[220px] w-[220px] flex-col items-center justify-center rounded-full border-[8px] border-[#38BDF8] bg-[#0B2A3E]">
              <span className="font-mono text-[82px] font-black leading-none text-[#E0F2FE]">{score.toFixed(1)}</span>
              <span className="mt-1 font-mono text-[24px] font-bold text-[#7DD3FC]">/ 10</span>
            </div>
            <div className="flex flex-col gap-3">
              <div className="font-mono text-[26px] font-black tracking-wider text-[#FACC15]">MAHAKARYA SCI-FI</div>
              <div className="text-[28px] font-bold text-white">Visual &amp; Audio: 10 / 10</div>
              <div className="text-[28px] font-bold text-white">Akting &amp; Drama: 9.4 / 10</div>
              <div className="text-[28px] font-bold text-white">Pacing &amp; Emosi: 9.2 / 10</div>
            </div>
          </div>
        </CinematicShell>
      );
    }

    // 13. CINEMATIC OUTRO
    case "cinematic_outro":
    default:
      return (
        <CinematicShell tag="DISKUSI PENONTON" title="Langkah Cerdas atau Pengkhianatan?">
          <div className="mx-auto max-w-[1180px] rounded-3xl border-2 border-[#F59E0B]/70 bg-[#1B1208]/92 p-10 text-center">
            <p className="text-[32px] font-semibold italic leading-relaxed text-[#FFFBEB]">
              “Pemimpin karismatik sekalipun tetap manusia berbahaya ketika diberi kekuasaan mutlak.”
            </p>
            <div className="mt-8 flex items-center justify-center gap-6">
              <div className="rounded-full border-2 border-[#38BDF8] bg-[#082032] px-8 py-3 font-mono text-[24px] font-black text-[#BAE6FD]">
                LANGKAH CERDAS
              </div>
              <span className="font-mono text-[24px] font-black text-[#F59E0B]">VS</span>
              <div className="rounded-full border-2 border-[#EF4444] bg-[#2A0A08] px-8 py-3 font-mono text-[24px] font-black text-[#FCA5A5]">
                KHIANATI CHANI
              </div>
            </div>
            <div className="mt-5 font-mono text-[20px] font-bold tracking-[0.2em] text-[#FCD34D]">
              TULIS DI KOLOM KOMENTAR &amp; SUBSCRIBE!
            </div>
          </div>
        </CinematicShell>
      );
  }
};

// ============================================================================
// GENRE-MATCHED SUBTITLE (DUNE SPICE BLUE + DESERT AMBER)
// ============================================================================
const ACCENT_RE =
  /^(Paul|Atreides|Chani|Feyd|Rautha|Arrakis|Fremen|Muad|Shai|Hulud|Giedi|Prime|Harkonnen|Kaisar|Shaddam|Irulan|Lisan|Gaib|Denis|Villeneuve|Zimmer|sembilan|sepuluh)/i;

const DuneSubtitle: React.FC<{ subtitles: ReviewSubtitle[] }> = ({ subtitles }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  let active: ReviewSubtitle | null = null;
  for (let i = 0; i < subtitles.length; i++) {
    if (t >= subtitles[i].startSec && t <= subtitles[i].endSec) {
      active = subtitles[i];
      break;
    }
  }
  if (!active) return null;

  const localF = Math.max(0, frame - Math.round(active.startSec * fps));
  const fadeIn = interpolate(localF, [0, 5], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const riseY = interpolate(localF, [0, 7], [12, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const tokens = active.text.split(/\s+/);

  return (
    <div
      className="pointer-events-none absolute inset-x-[140px] bottom-[56px] z-40 flex justify-center"
      style={{ opacity: fadeIn, transform: `translateY(${riseY}px)` }}
    >
      <div
        className="rounded-2xl border border-[#38BDF8]/35 bg-[#060C10]/84 px-8 py-3.5 text-center backdrop-blur-md"
        style={{ boxShadow: "0 10px 30px rgba(0,0,0,0.85), 0 0 22px rgba(56,189,248,0.16)" }}
      >
        <p
          className="font-sans text-[38px] font-extrabold leading-snug tracking-tight"
          style={{ color: "#F8FAFC", WebkitTextStroke: "1.5px #05090C", paintOrder: "stroke fill" }}
        >
          {tokens.map((tok, i) => {
            const clean = tok.replace(/[^A-Za-z0-9]/g, "");
            const isAccent = ACCENT_RE.test(clean);
            return (
              <span
                key={`${i}-${tok}`}
                style={{
                  color: isAccent ? "#7DD3FC" : "#F8FAFC",
                  textShadow: isAccent
                    ? "0 0 14px rgba(56,189,248,0.8), 0 2px 6px rgba(0,0,0,0.95)"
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

// ============================================================================
// CHAPTER PILL + BOTTOM PROGRESS BAR
// ============================================================================
const ChapterPill: React.FC<{ label: string; title: string; duration: number }> = ({ label, title, duration }) => {
  const frame = useCurrentFrame();
  const op = interpolate(frame, [0, 12, Math.min(130, duration - 20), Math.min(155, duration)], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  if (op <= 0.01) return null;

  return (
    <div
      className="pointer-events-none absolute top-[44px] left-[58px] z-40 flex items-center gap-4 rounded-xl border border-[#38BDF8]/60 bg-[#081219]/86 px-6 py-3 backdrop-blur-md"
      style={{ opacity: op, boxShadow: "0 10px 26px rgba(0,0,0,0.75)" }}
    >
      <div className="h-10 w-1.5 rounded-full bg-[#38BDF8]" />
      <div>
        <div className="font-mono text-[15px] font-bold tracking-[0.22em] text-[#7DD3FC] uppercase">{label}</div>
        <div className="font-sans text-[23px] font-extrabold text-white">{title}</div>
      </div>
    </div>
  );
};

const BottomProgressBar: React.FC<{ totalFrames: number }> = ({ totalFrames }) => {
  const frame = useCurrentFrame();
  const pct = Math.min(100, Math.max(0, (frame / Math.max(1, totalFrames - 1)) * 100));
  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-0 z-50 h-[5px] bg-white/12">
      <div
        className="h-full"
        style={{
          width: `${pct.toFixed(2)}%`,
          background: "linear-gradient(90deg, #0284C7 0%, #38BDF8 55%, #FACC15 100%)",
          boxShadow: "0 0 12px rgba(56,189,248,0.75)",
        }}
      />
    </div>
  );
};

// ============================================================================
// MAIN COMPOSITION
// ============================================================================
export const DunePartTwoReview: React.FC = () => {
  const { chapters, subtitles, totalFrames } = DUNE2_REVIEW_DATA;

  return (
    <AbsoluteFill className="overflow-hidden bg-[#040608]">
      {chapters.map((ch) => (
        <Sequence key={ch.id} from={ch.from} durationInFrames={ch.duration}>
          <Audio src={staticFile(ch.audioFile)} volume={1} />
          {ch.visuals.map((block, idx) => (
            <Sequence key={`${ch.id}-v${idx}`} from={block.from} durationInFrames={block.duration}>
              {block.kind === "clip" ? (
                <MutedLoopClip block={block} />
              ) : (
                <InfographicScene card={block.card!} />
              )}
            </Sequence>
          ))}
          <ChapterPill label={ch.label} title={ch.title} duration={ch.duration} />
        </Sequence>
      ))}
      <DuneSubtitle subtitles={subtitles} />
      <BottomProgressBar totalFrames={totalFrames} />
    </AbsoluteFill>
  );
};
