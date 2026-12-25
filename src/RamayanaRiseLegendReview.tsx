import React from "react";
import {
  AbsoluteFill,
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
  RAMAYANA_REVIEW_DATA,
  type ReviewSubtitle,
  type ReviewVisualBlock,
} from "./data/ramayanaRiseLegendReview";

const CLIP_DURATION_FRAMES = 108; // 3.6s @ 30fps

// ============================================================================
// MUTED LOOPING CLIP PLAYER (2–5s transformative zoom + warm mythic grade)
// ============================================================================
const MutedLoopClip: React.FC<{ block: ReviewVisualBlock }> = ({ block }) => {
  const frame = useCurrentFrame();
  const loopIdx = Math.floor(frame / CLIP_DURATION_FRAMES);
  const localF = frame % CLIP_DURATION_FRAMES;

  // Alternate subtle zoom direction each loop iteration for visual variety
  const scaleStart = loopIdx % 2 === 0 ? 1.03 : 1.11;
  const scaleEnd = loopIdx % 2 === 0 ? 1.11 : 1.04;
  const scale = interpolate(localF, [0, CLIP_DURATION_FRAMES], [scaleStart, scaleEnd], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const panX = loopIdx % 2 === 0
    ? interpolate(localF, [0, CLIP_DURATION_FRAMES], [-12, 12])
    : interpolate(localF, [0, CLIP_DURATION_FRAMES], [12, -12]);

  const fadeIn = interpolate(frame, [0, 10], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const labelOp = interpolate(frame, [6, 18, Math.max(24, block.duration - 16), block.duration], [0, 0.9, 0.9, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill className="overflow-hidden bg-[#0A0603]" style={{ opacity: fadeIn }}>
      <div
        className="h-full w-full"
        style={{
          transform: `scale(${scale}) translateX(${panX}px)`,
          filter: "contrast(1.06) saturate(1.08) brightness(0.92)",
        }}
      >
        <Loop durationInFrames={CLIP_DURATION_FRAMES}>
          <OffthreadVideo
            src={staticFile(block.file!)}
            muted
            className="h-full w-full object-cover"
          />
        </Loop>
      </div>

      {/* Subtle warm mythic vignette */}
      <AbsoluteFill
        className="pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at 50% 45%, rgba(15,8,2,0) 40%, rgba(10,5,1,0.72) 100%)",
        }}
      />
      <AbsoluteFill
        className="pointer-events-none"
        style={{
          background:
            "linear-gradient(180deg, rgba(8,4,1,0.52) 0%, rgba(8,4,1,0) 24%, rgba(8,4,1,0) 68%, rgba(8,4,1,0.88) 100%)",
        }}
      />

      {/* Subtle scene tag */}
      {block.label && (
        <div
          className="pointer-events-none absolute top-[48px] right-[64px] rounded-full border border-[#F59E0B]/55 bg-[#160B04]/80 px-5 py-1.5 backdrop-blur-md"
          style={{ opacity: labelOp }}
        >
          <span className="font-mono text-[18px] font-bold tracking-[0.2em] text-[#FDE68A] uppercase">
            {block.label}
          </span>
        </div>
      )}
    </AbsoluteFill>
  );
};

// ============================================================================
// 4 DISTINCT INFOGRAPHIC SHELLS (COMIC • CLAY • BLUEPRINT • CINEMATIC)
// ============================================================================

// 1. CINEMATIC SHELL (used sparingly for Final Score & Moral Outro)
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
      className="flex flex-col items-center justify-center px-[120px] pb-[120px] pt-[70px]"
      style={{
        background:
          "radial-gradient(circle at 50% 38%, #261406 0%, #120903 55%, #070402 100%)",
      }}
    >
      <svg
        width={1360}
        height={1360}
        viewBox="-680 -680 1360 1360"
        className="pointer-events-none absolute opacity-15"
        style={{ transform: `rotate(${frame * 0.08}deg)` }}
      >
        <circle r={520} fill="none" stroke="#F59E0B" strokeWidth={1.5} strokeDasharray="14 18" />
        <circle r={420} fill="none" stroke="#FDE68A" strokeWidth={1} />
        <circle r={610} fill="none" stroke="#D97706" strokeWidth={1} strokeDasharray="4 12" />
      </svg>

      <div
        className="z-10 mb-10 flex flex-col items-center gap-3 text-center"
        style={{
          opacity: enter,
          transform: `translateY(${interpolate(enter, [0, 1], [-22, 0])}px)`,
        }}
      >
        <div className="rounded-full border border-[#F59E0B]/70 bg-[#271406]/90 px-6 py-1.5">
          <span className="font-mono text-[20px] font-bold tracking-[0.24em] text-[#FCD34D] uppercase">
            {tag}
          </span>
        </div>
        <h2 className="font-sans text-[56px] font-black tracking-tight text-[#FFFBEB]">
          {title}
        </h2>
      </div>
      <div className="z-10 w-full max-w-[1440px]">{children}</div>
    </AbsoluteFill>
  );
};

// 2. COMIC PANEL SHELL (Halftone dots + thick black ink border + hard comic shadow)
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
      className="flex flex-col items-center justify-center px-[110px] pb-[120px] pt-[65px]"
      style={{
        backgroundColor: bg,
        backgroundImage:
          "radial-gradient(rgba(9,9,11,0.16) 2.2px, transparent 2.2px)",
        backgroundSize: "18px 18px",
      }}
    >
      {/* Dynamic starburst corner accent */}
      <div
        className="pointer-events-none absolute -top-16 -right-16 h-[240px] w-[240px] rounded-full border-[6px] border-[#09090B]"
        style={{ backgroundColor: accent, opacity: 0.9 }}
      />
      <div
        className="pointer-events-none absolute -bottom-24 -left-20 h-[260px] w-[260px] rounded-full border-[6px] border-[#09090B]"
        style={{ backgroundColor: "#0EA5E9", opacity: 0.35 }}
      />

      {/* Comic header ribbon */}
      <div
        className="z-10 mb-9 flex flex-col items-center gap-3 text-center"
        style={{
          opacity: enter,
          transform: `rotate(-1.2deg) scale(${interpolate(enter, [0, 1], [0.9, 1])})`,
        }}
      >
        <div
          className="border-[4px] border-[#09090B] px-6 py-1.5"
          style={{
            backgroundColor: accent,
            boxShadow: "6px 6px 0px #09090B",
          }}
        >
          <span className="font-mono text-[22px] font-black tracking-[0.18em] text-[#FFFFFF] uppercase">
            {tag}
          </span>
        </div>
        <h2
          className="border-[5px] border-[#09090B] bg-[#FFFDF5] px-10 py-2 font-sans text-[52px] font-black tracking-tight text-[#09090B] uppercase"
          style={{ boxShadow: "9px 9px 0px #09090B" }}
        >
          {title}
        </h2>
      </div>
      <div className="z-10 w-full max-w-[1460px]">{children}</div>
    </AbsoluteFill>
  );
};

// 3. CLAYMATION DIORAMA SHELL (Matte rounded plasticine + 3D pillow shadows + stop-motion wobble)
const ClayDioramaShell: React.FC<{
  tag: string;
  title: string;
  bg?: string;
  pillColor?: string;
  children: React.ReactNode;
}> = ({ tag, title, bg = "#F6ECE0", pillColor = "#EA580C", children }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame, fps, config: { damping: 13, stiffness: 165 } });
  // Subtle stop-motion "on twos/fours" clay boil
  const boilStep = Math.floor(frame / 5);
  const tilt = Math.sin(boilStep * 1.7) * 0.45;

  return (
    <AbsoluteFill
      className="flex flex-col items-center justify-center px-[115px] pb-[120px] pt-[65px]"
      style={{
        background: `radial-gradient(circle at 30% 25%, #FFF8F0 0%, ${bg} 62%, #E5D3BE 100%)`,
      }}
    >
      {/* Decorative soft clay blobs */}
      <div
        className="pointer-events-none absolute top-[60px] left-[60px] h-[160px] w-[160px] rounded-[46%_54%_52%_48%/48%_46%_54%_52%]"
        style={{
          background: "linear-gradient(145deg, #FDBA74, #EA580C)",
          opacity: 0.25,
          boxShadow: "inset -10px -10px 22px rgba(124,45,18,0.25), 0 18px 34px rgba(124,45,18,0.16)",
          transform: `rotate(${tilt * 4}deg)`,
        }}
      />
      <div
        className="pointer-events-none absolute right-[80px] bottom-[90px] h-[190px] w-[190px] rounded-[54%_46%_45%_55%/52%_58%_42%_48%]"
        style={{
          background: "linear-gradient(145deg, #A7F3D0, #10B981)",
          opacity: 0.24,
          boxShadow: "inset -12px -12px 24px rgba(6,95,70,0.25), 0 20px 36px rgba(6,95,70,0.15)",
          transform: `rotate(${-tilt * 4}deg)`,
        }}
      />

      <div
        className="z-10 mb-10 flex flex-col items-center gap-3 text-center"
        style={{
          opacity: enter,
          transform: `translateY(${interpolate(enter, [0, 1], [-18, 0])}px) rotate(${tilt}deg)`,
        }}
      >
        <div
          className="rounded-full px-7 py-2"
          style={{
            backgroundColor: pillColor,
            boxShadow:
              "inset 0 4px 8px rgba(255,255,255,0.38), inset 0 -5px 10px rgba(0,0,0,0.22), 0 10px 22px rgba(0,0,0,0.18)",
          }}
        >
          <span className="font-mono text-[20px] font-black tracking-[0.2em] text-white uppercase">
            {tag}
          </span>
        </div>
        <h2
          className="font-sans text-[56px] font-black tracking-tight text-[#3E2414]"
          style={{ textShadow: "0 3px 0 rgba(255,255,255,0.9)" }}
        >
          {title}
        </h2>
      </div>
      <div className="z-10 w-full max-w-[1440px]">{children}</div>
    </AbsoluteFill>
  );
};

// 4. BLUEPRINT / TACTICAL DIAGRAM SHELL
const BlueprintShell: React.FC<{
  tag: string;
  title: string;
  children: React.ReactNode;
}> = ({ tag, title, children }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame, fps, config: { damping: 14, stiffness: 185 } });

  return (
    <AbsoluteFill
      className="flex flex-col items-center justify-center px-[115px] pb-[120px] pt-[65px]"
      style={{
        backgroundColor: "#061523",
        backgroundImage:
          "linear-gradient(rgba(56,189,248,0.12) 1px, transparent 1px), linear-gradient(90deg, rgba(56,189,248,0.12) 1px, transparent 1px)",
        backgroundSize: "48px 48px",
      }}
    >
      <div
        className="z-10 mb-10 flex flex-col items-center gap-3 text-center"
        style={{
          opacity: enter,
          transform: `translateY(${interpolate(enter, [0, 1], [-18, 0])}px)`,
        }}
      >
        <div className="rounded-md border-2 border-[#38BDF8] bg-[#0B2942]/90 px-6 py-1.5">
          <span className="font-mono text-[20px] font-bold tracking-[0.22em] text-[#7DD3FC] uppercase">
            {tag}
          </span>
        </div>
        <h2 className="font-sans text-[54px] font-black tracking-tight text-[#F0F9FF]">
          {title}
        </h2>
      </div>
      <div className="z-10 w-full max-w-[1440px]">{children}</div>
    </AbsoluteFill>
  );
};

// ============================================================================
// INFOGRAPHIC CARD LIBRARY (14 UNIQUE CARDS — ROTATING STYLES)
// ============================================================================
const AnimatedCard: React.FC<{
  delay?: number;
  className?: string;
  style?: React.CSSProperties;
  children: React.ReactNode;
}> = ({ delay = 0, className = "", style = {}, children }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: Math.max(0, frame - delay), fps, config: { damping: 13, stiffness: 185 } });
  return (
    <div
      className={className}
      style={{
        opacity: p,
        transform: `translateY(${interpolate(p, [0, 1], [28, 0])}px) scale(${interpolate(p, [0, 1], [0.94, 1])}) ${style.transform || ""}`,
        ...style,
      }}
    >
      {children}
    </div>
  );
};

const clayCardStyle = (bg: string, edge: string): React.CSSProperties => ({
  backgroundColor: bg,
  borderRadius: 34,
  boxShadow: `inset 0 6px 10px rgba(255,255,255,0.65), inset 0 -10px 18px ${edge}, 0 18px 34px rgba(62,36,20,0.18)`,
});

const comicCardStyle = (bg: string, rotate = "0deg"): React.CSSProperties => ({
  backgroundColor: bg,
  border: "5px solid #09090B",
  boxShadow: "10px 10px 0px #09090B",
  transform: `rotate(${rotate})`,
});

const InfographicScene: React.FC<{ card: string }> = ({ card }) => {
  const frame = useCurrentFrame();
  const boilStep = Math.floor(frame / 5);

  switch (card) {
    // 1. CLAY STYLE
    case "intro_overview":
      return (
        <ClayDioramaShell tag="PROFIL FILM" title="Ramayana: Rise of a Legend (2026)" pillColor="#D97706">
          <div className="grid grid-cols-4 gap-7">
            {[
              { k: "SUTRADARA", v: "Nitesh Tiwari", bg: "#FEF3C7", edge: "rgba(217,119,6,0.28)" },
              { k: "PEMERAN UTAMA", v: "Ranbir • Sai Pallavi • Yash", bg: "#FFE4E6", edge: "rgba(225,29,72,0.22)" },
              { k: "MUSIK SKOR", v: "A.R. Rahman & Hans Zimmer", bg: "#D1FAE5", edge: "rgba(5,150,105,0.24)" },
              { k: "DURASI", v: "3 Jam 22 Menit • Part 1", bg: "#E0F2FE", edge: "rgba(2,132,199,0.24)" },
            ].map((item, i) => (
              <AnimatedCard
                key={item.k}
                delay={i * 7}
                className="p-8 text-center"
                style={{
                  ...clayCardStyle(item.bg, item.edge),
                  transform: `rotate(${Math.sin(boilStep * 1.4 + i) * 1.2}deg)`,
                }}
              >
                <div className="font-mono text-[17px] font-black tracking-[0.2em] text-[#78350F]">
                  {item.k}
                </div>
                <div className="mt-3 text-[28px] font-black leading-snug text-[#29170C]">
                  {item.v}
                </div>
              </AnimatedCard>
            ))}
          </div>
        </ClayDioramaShell>
      );

    // 2. COMIC STYLE
    case "story_roadmap":
      return (
        <ComicPanelShell tag="PETA CERITA" title="Alur Utama Bagian Pertama" bg="#FEF08A" accent="#DC2626">
          <div className="grid grid-cols-4 gap-6">
            {[
              { step: "01", label: "BANGKITNYA RAVANA", desc: "Pertapaan brutal & anugerah celah takdir", bg: "#FECACA", rot: "-1.5deg" },
              { step: "02", label: "DHARMA RAMA", desc: "Pertumbuhan pangeran & cinta pada Sita", bg: "#BFDBFE", rot: "1.2deg" },
              { step: "03", label: "PENGASINGAN", desc: "14 tahun meninggalkan takhta Ayodhya", bg: "#FDE68A", rot: "-1deg" },
              { step: "04", label: "BAYANGAN PERANG", desc: "Benturan takdir menuju Bagian 2", bg: "#C7D2FE", rot: "1.6deg" },
            ].map((item, i) => (
              <AnimatedCard
                key={item.step}
                delay={i * 8}
                className="p-7"
                style={comicCardStyle(item.bg, item.rot)}
              >
                <div className="font-mono text-[52px] font-black leading-none text-[#09090B]">
                  {item.step}
                </div>
                <div className="mt-3 font-mono text-[22px] font-black tracking-wider text-[#991B1B] uppercase">
                  {item.label}
                </div>
                <div className="mt-2 text-[22px] font-bold text-[#18181B]">{item.desc}</div>
              </AnimatedCard>
            ))}
          </div>
        </ComicPanelShell>
      );

    // 3. COMIC STYLE
    case "cosmic_conflict":
      return (
        <ComicPanelShell tag="KONFLIK KOSMIK" title="Dua Kekuatan Besar" bg="#E0F2FE" accent="#0284C7">
          <div className="flex items-center justify-center gap-8">
            <AnimatedCard delay={0} className="flex-1 p-10 text-center" style={comicCardStyle("#BAE6FD", "-1.8deg")}>
              <div className="font-mono text-[22px] font-black tracking-[0.2em] text-[#0369A1]">BANGSA</div>
              <div className="mt-2 text-[64px] font-black text-[#09090B]">DEVAS</div>
              <p className="mt-3 text-[25px] font-bold text-[#0F172A]">Penguasa tatanan langit yang menjaga kekuasaan lama</p>
            </AnimatedCard>
            <div
              className="flex h-24 w-24 shrink-0 items-center justify-center rounded-full border-[5px] border-[#09090B] bg-[#FACC15] font-mono text-[38px] font-black text-[#09090B]"
              style={{ boxShadow: "6px 6px 0px #09090B" }}
            >
              VS
            </div>
            <AnimatedCard delay={10} className="flex-1 p-10 text-center" style={comicCardStyle("#FECACA", "1.8deg")}>
              <div className="font-mono text-[22px] font-black tracking-[0.2em] text-[#B91C1C]">KAUM</div>
              <div className="mt-2 text-[64px] font-black text-[#09090B]">ASURAS</div>
              <p className="mt-3 text-[25px] font-bold text-[#18181B]">Bangsa terpinggirkan yang melahirkan ambisi Ravana</p>
            </AnimatedCard>
          </div>
        </ComicPanelShell>
      );

    // 4. BLUEPRINT STYLE
    case "ravana_loophole":
      return (
        <BlueprintShell tag="ANUGERAH DEWA BRAHMA" title="Celah Takdir yang Dipilih Ravana">
          <div className="mx-auto flex max-w-[1120px] flex-col gap-5">
            {[
              { name: "Dewa & Makhluk Langit", status: "KEBAL TOTAL", ok: true },
              { name: "Iblis, Naga & Roh Jahat", status: "KEBAL TOTAL", ok: true },
              { name: "Manusia Biasa", status: "DIANGGAP LEMAH • CELAH FATAL", ok: false },
            ].map((row, i) => (
              <AnimatedCard
                key={row.name}
                delay={i * 10}
                className="flex items-center justify-between rounded-xl border-2 px-9 py-6"
                style={{
                  borderColor: row.ok ? "#38BDF8" : "#F87171",
                  backgroundColor: row.ok ? "rgba(8,47,73,0.82)" : "rgba(69,10,10,0.88)",
                  boxShadow: row.ok ? "0 0 20px rgba(56,189,248,0.22)" : "0 0 24px rgba(248,113,113,0.3)",
                }}
              >
                <span className="font-mono text-[30px] font-bold text-[#F0F9FF]">{row.name}</span>
                <span
                  className="rounded-md border px-6 py-2 font-mono text-[22px] font-black tracking-wider"
                  style={{
                    borderColor: row.ok ? "#34D399" : "#EF4444",
                    backgroundColor: row.ok ? "rgba(16,185,129,0.2)" : "rgba(239,68,68,0.25)",
                    color: row.ok ? "#6EE7B7" : "#FCA5A5",
                  }}
                >
                  {row.ok ? "✓ " : "⚠ "}{row.status}
                </span>
              </AnimatedCard>
            ))}
          </div>
        </BlueprintShell>
      );

    // 5. CLAY STYLE
    case "review_note_ravana":
      return (
        <ClayDioramaShell tag="CATATAN REVIEW" title="Kenapa Ravana Terasa Lebih Hidup?" bg="#FDECE4" pillColor="#BE123C">
          <div className="grid grid-cols-3 gap-7">
            {[
              { t: "Motif Berlapis", d: "Bukan sekadar penjahat datar, tapi lahir dari luka & ambisi membebaskan kaumnya.", bg: "#FFE4E6", edge: "rgba(190,18,60,0.22)" },
              { t: "Kharisma Yash", d: "Tatapan, intonasi, dan aura tubuhnya mendominasi setiap adegan.", bg: "#FEF3C7", edge: "rgba(217,119,6,0.26)" },
              { t: "Ironi Tragis", d: "Kesombongannya meremehkan manusia menjadi celah kehancurannya sendiri.", bg: "#FFEDD5", edge: "rgba(234,88,12,0.25)" },
            ].map((item, i) => (
              <AnimatedCard
                key={item.t}
                delay={i * 8}
                className="p-9"
                style={{
                  ...clayCardStyle(item.bg, item.edge),
                  transform: `rotate(${Math.sin(boilStep * 1.2 + i * 2) * 1.1}deg)`,
                }}
              >
                <div className="font-mono text-[26px] font-black text-[#881337]">{item.t}</div>
                <p className="mt-4 text-[25px] font-semibold leading-relaxed text-[#3B1E1A]">{item.d}</p>
              </AnimatedCard>
            ))}
          </div>
        </ClayDioramaShell>
      );

    // 6. COMIC STYLE
    case "rama_vs_ravana":
      return (
        <ComicPanelShell tag="KONTRAS UTAMA" title="Dua Kutub Besar Cerita" bg="#FFFBEB" accent="#B45309">
          <div className="grid grid-cols-2 gap-8">
            <AnimatedCard delay={0} className="p-9" style={comicCardStyle("#FEF08A", "-1.2deg")}>
              <div className="font-mono text-[22px] font-black tracking-[0.2em] text-[#92400E]">PANGERAN AYODHYA</div>
              <div className="mt-2 text-[58px] font-black text-[#09090B]">RAMA</div>
              <ul className="mt-5 space-y-3 text-[26px] font-bold text-[#18181B]">
                <li>• Digerakkan oleh Dharma &amp; kehormatan</li>
                <li>• Tenang, setia, rela melepaskan takhta</li>
                <li>• Kekuatan lahir dari pengendalian diri</li>
              </ul>
            </AnimatedCard>
            <AnimatedCard delay={10} className="p-9" style={comicCardStyle("#FCA5A5", "1.2deg")}>
              <div className="font-mono text-[22px] font-black tracking-[0.2em] text-[#7F1D1D]">RAJA LANKA</div>
              <div className="mt-2 text-[58px] font-black text-[#09090B]">RAVANA</div>
              <ul className="mt-5 space-y-3 text-[26px] font-bold text-[#18181B]">
                <li>• Digerakkan oleh amarah &amp; ambisi besar</li>
                <li>• Kharismatik, tak kenal kompromi</li>
                <li>• Kekuatan lahir dari pengorbanan ekstrem</li>
              </ul>
            </AnimatedCard>
          </div>
        </ComicPanelShell>
      );

    // 7. CLAY STYLE
    case "char_sita":
      return (
        <ClayDioramaShell tag="SPOTLIGHT KARAKTER" title="Sita — Jantung Emosional Cerita" bg="#ECFDF5" pillColor="#059669">
          <AnimatedCard
            className="mx-auto max-w-[1120px] p-12 text-center"
            style={clayCardStyle("#FFFBF5", "rgba(5,150,105,0.22)")}
          >
            <div className="font-mono text-[24px] font-black tracking-[0.2em] text-[#047857]">
              DIPERANKAN OLEH SAI PALLAVI
            </div>
            <p className="mt-5 text-[32px] font-bold leading-relaxed text-[#2C2017]">
              Kelembutan, keteguhan hati, dan kehangatan interaksi Rama–Sita menjadi{" "}
              <span className="text-[#059669]">penyeimbang emosional</span> di tengah
              kemegahan konflik kosmik yang berat.
            </p>
          </AnimatedCard>
        </ClayDioramaShell>
      );

    // 8. BLUEPRINT STYLE
    case "exile_timeline":
      return (
        <BlueprintShell tag="TITIK BALIK" title="Malam yang Mengubah Nasib Ayodhya">
          <div className="grid grid-cols-4 gap-5">
            {[
              { n: "01", t: "PENOBATAN", d: "Rakyat bersiap menyambut Rama sebagai raja" },
              { n: "02", t: "JANJI LAMA", d: "Dasharatha terjebak sumpah masa lalu" },
              { n: "03", t: "14 TAHUN", d: "Perintah pengasingan ke hutan belantara" },
              { n: "04", t: "KESETIAAN", d: "Sita & Lakshman rela ikut meninggalkan istana" },
            ].map((s, i) => (
              <AnimatedCard
                key={s.n}
                delay={i * 8}
                className="rounded-xl border-2 border-[#38BDF8]/70 bg-[#0A2540]/88 p-7 text-center"
              >
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-lg border border-[#7DD3FC] bg-[#0369A1] font-mono text-[26px] font-black text-white">
                  {s.n}
                </div>
                <div className="mt-4 font-mono text-[22px] font-black text-[#7DD3FC]">{s.t}</div>
                <p className="mt-2 text-[22px] text-[#E0F2FE]">{s.d}</p>
              </AnimatedCard>
            ))}
          </div>
        </BlueprintShell>
      );

    // 9. CLAY STYLE
    case "review_note_rama":
      return (
        <ClayDioramaShell tag="CATATAN REVIEW" title="Evaluasi Akting & Karakter Rama" bg="#F3EFE6" pillColor="#B45309">
          <div className="grid grid-cols-2 gap-8">
            <AnimatedCard delay={0} className="p-9" style={clayCardStyle("#D1FAE5", "rgba(5,150,105,0.28)")}>
              <div className="font-mono text-[24px] font-black text-[#065F46]">✓ KELEBIHAN</div>
              <p className="mt-3 text-[28px] font-bold leading-relaxed text-[#064E3B]">
                Pembawaan Ranbir Kapoor terasa tenang, berwibawa, dan sangat setia pada citra klasik Rama.
              </p>
            </AnimatedCard>
            <AnimatedCard delay={10} className="p-9" style={clayCardStyle("#FEF3C7", "rgba(217,119,6,0.3)")}>
              <div className="font-mono text-[24px] font-black text-[#92400E]">⚠ CATATAN KRITIS</div>
              <p className="mt-3 text-[28px] font-bold leading-relaxed text-[#451A03]">
                Sikapnya yang terlalu sempurna kadang membuat konflik batinnya terasa lebih datar dibanding Ravana.
              </p>
            </AnimatedCard>
          </div>
        </ClayDioramaShell>
      );

    // 10. BLUEPRINT STYLE
    case "tension_meter": {
      const pct = Math.min(96, Math.round(interpolate(frame, [0, 75], [22, 94], { extrapolateRight: "clamp" })));
      return (
        <BlueprintShell tag="ESKALASI KONFLIK" title="Menuju Perang Besar di Bagian 2">
          <AnimatedCard className="mx-auto max-w-[1160px] rounded-2xl border-2 border-[#38BDF8]/75 bg-[#082032]/90 p-10">
            <div className="flex items-end justify-between">
              <span className="font-mono text-[24px] font-bold text-[#7DD3FC]">TINGKAT KETEGANGAN</span>
              <span className="font-mono text-[56px] font-black text-[#FACC15]">{pct}%</span>
            </div>
            <div className="mt-5 h-9 w-full overflow-hidden rounded-lg border border-[#38BDF8]/50 bg-[#03101B]">
              <div
                className="h-full"
                style={{
                  width: `${pct}%`,
                  background: "linear-gradient(90deg, #38BDF8 0%, #F59E0B 58%, #EF4444 100%)",
                  boxShadow: "0 0 24px rgba(245,158,11,0.7)",
                }}
              />
            </div>
            <div className="mt-6 flex justify-between font-mono text-[20px] font-bold text-[#BAE6FD]">
              <span>Hutan Damai</span>
              <span>Ancaman Lanka</span>
              <span>Tragedi Jatayu</span>
              <span className="text-[#FCA5A5]">Cliffhanger Part 2</span>
            </div>
          </AnimatedCard>
        </BlueprintShell>
      );
    }

    // 11. COMIC STYLE
    case "review_note_pacing":
      return (
        <ComicPanelShell tag="CATATAN PACING" title="Dampak Durasi 3+ Jam" bg="#EDE9FE" accent="#7C3AED">
          <div className="grid grid-cols-2 gap-8">
            <AnimatedCard delay={0} className="p-9" style={comicCardStyle("#A7F3D0", "-1.4deg")}>
              <div className="font-mono text-[24px] font-black text-[#065F46]">NILAI TAMBAH</div>
              <p className="mt-3 text-[27px] font-bold leading-relaxed text-[#09090B]">
                World-building dunia mitologi dan latar belakang tokoh terasa sangat megah dan imersif.
              </p>
            </AnimatedCard>
            <AnimatedCard delay={10} className="p-9" style={comicCardStyle("#FBCFE8", "1.4deg")}>
              <div className="font-mono text-[24px] font-black text-[#9D174D]">RISIKO</div>
              <p className="mt-3 text-[27px] font-bold leading-relaxed text-[#09090B]">
                Paruh tengah terasa agak lambat karena perang utama baru disimpan untuk film kedua.
              </p>
            </AnimatedCard>
          </div>
        </ComicPanelShell>
      );

    // 12. CLAY STYLE
    case "pros_cons":
      return (
        <ClayDioramaShell tag="RANGKUMAN REVIEW" title="Kelebihan vs Kekurangan" bg="#F6ECE0" pillColor="#2563EB">
          <div className="grid grid-cols-2 gap-8">
            <AnimatedCard delay={0} className="p-9" style={clayCardStyle("#D1FAE5", "rgba(5,150,105,0.28)")}>
              <div className="font-mono text-[26px] font-black text-[#065F46]">✓ KELEBIHAN</div>
              <ul className="mt-5 space-y-4 text-[26px] font-bold text-[#064E3B]">
                <li>• Visual &amp; desain dunia skala epik</li>
                <li>• Skor musik kolosal Rahman &amp; Zimmer</li>
                <li>• Penampilan Ravana yang ikonik (Yash)</li>
                <li>• Chemistry hangat Rama &amp; Sita</li>
              </ul>
            </AnimatedCard>
            <AnimatedCard delay={10} className="p-9" style={clayCardStyle("#FFE4E6", "rgba(225,29,72,0.26)")}>
              <div className="font-mono text-[26px] font-black text-[#9F1239]">✕ KEKURANGAN</div>
              <ul className="mt-5 space-y-4 text-[26px] font-bold text-[#4C0519]">
                <li>• Durasi sangat panjang (&gt; 3 jam)</li>
                <li>• Pacing paruh tengah sedikit mengendur</li>
                <li>• Klimaks perang ditahan ke Bagian 2</li>
              </ul>
            </AnimatedCard>
          </div>
        </ClayDioramaShell>
      );

    // 13. CINEMATIC STYLE
    case "final_score": {
      const score = interpolate(frame, [0, 40], [0, 8.5], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });
      return (
        <CinematicShell tag="SKOR AKHIR" title="Penilaian Ramayana: Rise of a Legend">
          <AnimatedCard className="mx-auto flex max-w-[900px] items-center justify-center gap-12 rounded-3xl border-2 border-[#F59E0B] bg-[#1C0F04]/95 p-12 shadow-2xl">
            <div className="flex h-[220px] w-[220px] flex-col items-center justify-center rounded-full border-[8px] border-[#F59E0B] bg-[#2D1706]">
              <span className="font-mono text-[82px] font-black leading-none text-[#FEF08A]">
                {score.toFixed(1)}
              </span>
              <span className="mt-1 font-mono text-[24px] font-bold text-[#F59E0B]">/ 10</span>
            </div>
            <div className="flex flex-col gap-3">
              <div className="font-mono text-[26px] font-black tracking-wider text-[#FCD34D]">
                DIREKOMENDASIKAN
              </div>
              <div className="text-[28px] font-bold text-[#FFFBEB]">Visual &amp; Skala: 9.5 / 10</div>
              <div className="text-[28px] font-bold text-[#FFFBEB]">Akting &amp; Emosi: 8.8 / 10</div>
              <div className="text-[28px] font-bold text-[#FFFBEB]">Pacing Cerita: 7.5 / 10</div>
            </div>
          </AnimatedCard>
        </CinematicShell>
      );
    }

    // 14. CINEMATIC STYLE
    case "moral_outro":
    default:
      return (
        <CinematicShell tag="PESAN MORAL & DISKUSI" title="Kesombongan vs Keteguhan Hati">
          <AnimatedCard className="mx-auto max-w-[1180px] rounded-3xl border-2 border-[#F59E0B]/70 bg-[#1B0F05]/92 p-10 text-center">
            <p className="text-[32px] font-semibold italic leading-relaxed text-[#FFFBEB]">
              “Kesombongan membuat yang terkuat buta terhadap kelemahannya, sementara
              keteguhan hati justru lahir saat seseorang kehilangan segalanya.”
            </p>
            <div className="mt-8 flex items-center justify-center gap-6">
              <div className="rounded-full border-2 border-[#EF4444] bg-[#2A0A08] px-8 py-3 font-mono text-[24px] font-black text-[#FCA5A5]">
                TIM RAVANA
              </div>
              <span className="font-mono text-[24px] font-black text-[#F59E0B]">VS</span>
              <div className="rounded-full border-2 border-[#FACC15] bg-[#261805] px-8 py-3 font-mono text-[24px] font-black text-[#FEF08A]">
                TIM RAMA
              </div>
            </div>
            <div className="mt-5 font-mono text-[20px] font-bold tracking-[0.2em] text-[#FCD34D]">
              TULIS DI KOLOM KOMENTAR &amp; SUBSCRIBE!
            </div>
          </AnimatedCard>
        </CinematicShell>
      );
  }
};

// ============================================================================
// GENRE-MATCHED BOTTOM-CENTER SUBTITLE (EPIC MYTHOLOGICAL GOLD)
// ============================================================================
const ACCENT_RE =
  /^(Ravana|Rama|Sita|Dharma|Lanka|Ayodhya|Jatayu|Brahma|Deva|Asura|Yash|Ranbir|Pallavi|pengasingan|empat belas|delapan|sepuluh|mitologi|kesombongan|kesetiaan|legenda)/i;

const MythicGoldSubtitle: React.FC<{ subtitles: ReviewSubtitle[] }> = ({ subtitles }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  let active: ReviewSubtitle | null = null;
  for (let i = 0; i < subtitles.length; i++) {
    const s = subtitles[i];
    if (t >= s.startSec && t <= s.endSec) {
      active = s;
      break;
    }
  }
  if (!active) return null;

  const localF = Math.max(0, frame - Math.round(active.startSec * fps));
  const fadeIn = interpolate(localF, [0, 6], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const riseY = interpolate(localF, [0, 8], [14, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const tokens = active.text.split(/\s+/);

  return (
    <div
      className="pointer-events-none absolute inset-x-[140px] bottom-[56px] z-40 flex justify-center"
      style={{
        opacity: fadeIn,
        transform: `translateY(${riseY}px)`,
      }}
    >
      <div
        className="rounded-2xl border border-[#F59E0B]/35 bg-[#0C0602]/82 px-8 py-3.5 text-center backdrop-blur-md"
        style={{
          boxShadow: "0 10px 30px rgba(0,0,0,0.85), 0 0 22px rgba(245,158,11,0.18)",
        }}
      >
        <p
          className="font-sans text-[38px] font-extrabold leading-snug tracking-tight"
          style={{
            color: "#FFFBEB",
            WebkitTextStroke: "1.5px #120802",
            paintOrder: "stroke fill",
          }}
        >
          {tokens.map((tok, i) => {
            const clean = tok.replace(/[^A-Za-z0-9]/g, "");
            const isAccent = ACCENT_RE.test(clean);
            return (
              <span
                key={`${i}-${tok}`}
                style={{
                  color: isAccent ? "#FDE047" : "#FFFBEB",
                  textShadow: isAccent
                    ? "0 0 14px rgba(250,204,21,0.75), 0 2px 6px rgba(0,0,0,0.95)"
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
// CHAPTER PILL (TOP-LEFT, FADES IN/OUT) + BOTTOM PROGRESS BAR
// ============================================================================
const ChapterPill: React.FC<{ label: string; title: string; duration: number }> = ({
  label,
  title,
  duration,
}) => {
  const frame = useCurrentFrame();
  const op = interpolate(frame, [0, 12, Math.min(130, duration - 20), Math.min(155, duration)], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  if (op <= 0.01) return null;

  return (
    <div
      className="pointer-events-none absolute top-[44px] left-[58px] z-40 flex items-center gap-4 rounded-xl border border-[#F59E0B]/60 bg-[#120803]/85 px-6 py-3 backdrop-blur-md"
      style={{ opacity: op, boxShadow: "0 10px 26px rgba(0,0,0,0.75)" }}
    >
      <div className="h-10 w-1.5 rounded-full bg-[#F59E0B]" />
      <div>
        <div className="font-mono text-[15px] font-bold tracking-[0.22em] text-[#FCD34D] uppercase">
          {label}
        </div>
        <div className="font-sans text-[23px] font-extrabold text-[#FFFBEB]">
          {title}
        </div>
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
          background: "linear-gradient(90deg, #D97706 0%, #FACC15 100%)",
          boxShadow: "0 0 12px rgba(250,204,21,0.75)",
        }}
      />
    </div>
  );
};

// ============================================================================
// MAIN LANDSCAPE COMPOSITION (1920 x 1080 | 30 fps)
// ============================================================================
export const RamayanaRiseLegendReview: React.FC = () => {
  const { chapters, subtitles, totalFrames } = RAMAYANA_REVIEW_DATA;

  return (
    <AbsoluteFill className="overflow-hidden bg-[#070402]">
      {chapters.map((ch) => (
        <Sequence key={ch.id} from={ch.from} durationInFrames={ch.duration}>
          {/* Chapter VO audio (100% consistent Charon voice lock) */}
          <Audio src={staticFile(ch.audioFile)} volume={1} />

          {/* Interleaved muted 3.6s looping clips & full-screen cinematic infographics */}
          {ch.visuals.map((block, idx) => (
            <Sequence key={`${ch.id}-v${idx}`} from={block.from} durationInFrames={block.duration}>
              {block.kind === "clip" ? (
                <MutedLoopClip block={block} />
              ) : (
                <InfographicScene card={block.card!} />
              )}
            </Sequence>
          ))}

          {/* Top-left chapter intro pill */}
          <ChapterPill label={ch.label} title={ch.title} duration={ch.duration} />
        </Sequence>
      ))}

      {/* Genre-matched bottom-center subtitle */}
      <MythicGoldSubtitle subtitles={subtitles} />

      {/* Thin golden video progress bar */}
      <BottomProgressBar totalFrames={totalFrames} />
    </AbsoluteFill>
  );
};
