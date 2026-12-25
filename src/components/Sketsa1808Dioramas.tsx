import React from "react";
import { useCurrentFrame } from "remotion";

const useClayStep = () => {
  const frame = useCurrentFrame();
  return Math.floor(frame / 3);
};

const ClayArchiveDefs: React.FC<{ id: string }> = ({ id }) => (
  <defs>
    <linearGradient id={`${id}-bgDark`} x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor="#080B14" />
      <stop offset="45%" stopColor="#171422" />
      <stop offset="100%" stopColor="#120E14" />
    </linearGradient>
    <linearGradient id={`${id}-wood`} x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor="#6D432B" />
      <stop offset="55%" stopColor="#4A2B1B" />
      <stop offset="100%" stopColor="#1F120C" />
    </linearGradient>
    <linearGradient id={`${id}-leather`} x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stopColor="#854D27" />
      <stop offset="100%" stopColor="#45210F" />
    </linearGradient>
    <linearGradient id={`${id}-parchment`} x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor="#FEF3C7" />
      <stop offset="100%" stopColor="#D6B98C" />
    </linearGradient>
    <radialGradient id={`${id}-skin`} cx="35%" cy="30%" r="65%">
      <stop offset="0%" stopColor="#F9CFA8" />
      <stop offset="65%" stopColor="#DDA277" />
      <stop offset="100%" stopColor="#A66D48" />
    </radialGradient>
    <radialGradient id={`${id}-aiOrb`} cx="35%" cy="30%" r="70%">
      <stop offset="0%" stopColor="#E0F2FE" />
      <stop offset="45%" stopColor="#38BDF8" />
      <stop offset="100%" stopColor="#1D4ED8" />
    </radialGradient>
    <radialGradient id={`${id}-goldGlow`} cx="50%" cy="50%" r="50%">
      <stop offset="0%" stopColor="#FDE68A" stopOpacity="0.95" />
      <stop offset="48%" stopColor="#F59E0B" stopOpacity="0.38" />
      <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
    </radialGradient>
    <radialGradient id={`${id}-cyanGlow`} cx="50%" cy="50%" r="50%">
      <stop offset="0%" stopColor="#7DD3FC" stopOpacity="0.9" />
      <stop offset="50%" stopColor="#0284C7" stopOpacity="0.35" />
      <stop offset="100%" stopColor="#0284C7" stopOpacity="0" />
    </radialGradient>
    <linearGradient id={`${id}-river`} x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor="#38BDF8" />
      <stop offset="60%" stopColor="#0369A1" />
      <stop offset="100%" stopColor="#0C4A6E" />
    </linearGradient>
    <filter id={`${id}-shadow`} x="-25%" y="-25%" width="150%" height="150%">
      <feDropShadow dx="0" dy="16" stdDeviation="14" floodColor="#000000" floodOpacity="0.58" />
    </filter>
    <filter id={`${id}-glow`} x="-35%" y="-35%" width="170%" height="170%">
      <feGaussianBlur stdDeviation="12" result="blur" />
      <feMerge>
        <feMergeNode in="blur" />
        <feMergeNode in="SourceGraphic" />
      </feMerge>
    </filter>
  </defs>
);

const ClayProfessor: React.FC<{
  x: number;
  y: number;
  scale?: number;
  surprised?: boolean;
  prefix: string;
}> = ({ x, y, scale = 1, surprised = false, prefix }) => (
  <g transform={`translate(${x}, ${y}) scale(${scale})`} filter={`url(#${prefix}-shadow)`}>
    {/* Tweed Jacket & Vest */}
    <rect x="-66" y="18" width="132" height="155" rx="46" fill="#57534E" />
    <polygon points="-24,18 0,92 24,18" fill="#FEF3C7" />
    <polygon points="-14,34 0,48 14,34 14,54 0,44 -14,54" fill="#991B1B" />
    {/* Jacket lapels */}
    <path d="M -26 20 L -42 95 L -8 82 Z" fill="#44403C" />
    <path d="M 26 20 L 42 95 L 8 82 Z" fill="#44403C" />
    {/* Arms */}
    <rect x="-90" y="42" width="32" height="96" rx="16" fill="#57534E" transform={surprised ? "rotate(18 -74 52)" : "rotate(6 -74 52)"} />
    <rect x="58" y="42" width="32" height="96" rx="16" fill="#57534E" transform={surprised ? "rotate(-18 74 52)" : "rotate(-6 74 52)"} />
    {/* Head */}
    <circle cx="0" cy="-36" r="54" fill={`url(#${prefix}-skin)`} />
    {/* Silver-gray sculpted professor hair */}
    <path d="M -56 -36 C -58 -96 58 -96 56 -36 C 46 -64 -46 -64 -56 -36 Z" fill="#CBD5E1" />
    <circle cx="-48" cy="-48" r="18" fill="#94A3B8" />
    <circle cx="48" cy="-48" r="18" fill="#94A3B8" />
    {/* Round Gold Glasses */}
    <circle cx="-20" cy="-36" r="17" fill="#E0F2FE" fillOpacity="0.3" stroke="#FACC15" strokeWidth="5" />
    <circle cx="20" cy="-36" r="17" fill="#E0F2FE" fillOpacity="0.3" stroke="#FACC15" strokeWidth="5" />
    <line x1="-3" y1="-36" x2="3" y2="-36" stroke="#FACC15" strokeWidth="5" />
    {/* Eyes */}
    <circle cx="-20" cy="-36" r={surprised ? 6.5 : 5} fill="#0F172A" />
    <circle cx="20" cy="-36" r={surprised ? 6.5 : 5} fill="#0F172A" />
    <circle cx="-18" cy="-38" r="2" fill="#FFFFFF" />
    <circle cx="22" cy="-38" r="2" fill="#FFFFFF" />
    {/* Eyebrows */}
    <path d={surprised ? "M -34 -62 Q -20 -72 -8 -60" : "M -34 -56 Q -20 -62 -8 -56"} fill="none" stroke="#94A3B8" strokeWidth="6" strokeLinecap="round" />
    <path d={surprised ? "M 8 -60 Q 20 -72 34 -62" : "M 8 -56 Q 20 -62 34 -56"} fill="none" stroke="#94A3B8" strokeWidth="6" strokeLinecap="round" />
    {/* Mustache & Mouth */}
    <path d="M -22 -14 Q 0 -22 22 -14 Q 10 -8 0 -11 Q -10 -8 -22 -14 Z" fill="#CBD5E1" />
    {surprised ? (
      <ellipse cx="0" cy="-1" rx="12" ry="11" fill="#450A0A" />
    ) : (
      <path d="M -12 -2 Q 0 6 12 -2" fill="none" stroke="#450A0A" strokeWidth="4.5" strokeLinecap="round" />
    )}
  </g>
);

/**
 * SCENE 1: Hook — Misteri 218 Tahun vs 20 Menit
 * Library archive table, holographic clay AI orb connecting golden light threads
 * between antique 1808 leather sketchbook and sculpted "20 MIN" timer while surprised professor watches
 */
export const Sketsa1808Scene1Diorama: React.FC = () => {
  const step = useClayStep();
  const orbBob = Math.sin(step * 1.1) * 12;
  const threadPulse = 0.65 + Math.sin(step * 1.6) * 0.35;
  const handAngle = (step * 14) % 360;

  return (
    <div className="relative h-full w-full overflow-hidden bg-[#080B14]">
      <svg viewBox="0 0 1080 1920" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
        <ClayArchiveDefs id="sk1" />
        <rect width="1080" height="1920" fill="url(#sk1-bgDark)" />

        {/* Seamless Dark Library Bookshelves Background */}
        <g opacity="0.52">
          {[560, 740, 920].map((sy) => (
            <g key={sy}>
              <rect x="40" y={sy} width="1000" height="22" rx="8" fill="#2E1D14" />
              {[90, 150, 210, 290, 360, 680, 745, 810, 880, 945].map((bx, i) => (
                <rect
                  key={bx}
                  x={bx}
                  y={sy - 115 - (i % 3) * 14}
                  width="42"
                  height={115 + (i % 3) * 14}
                  rx="8"
                  fill={i % 3 === 0 ? "#7F1D1D" : i % 3 === 1 ? "#1E3A5F" : "#422006"}
                />
              ))}
            </g>
          ))}
        </g>

        {/* Warm Desk Lamp Glow */}
        <circle cx="540" cy="1020" r="440" fill="url(#sk1-goldGlow)" opacity="0.28" />

        {/* Surprised Clay History Professor behind the archive desk */}
        <ClayProfessor x={540} y={965} scale={1.25} surprised prefix="sk1" />

        {/* Wooden Archive Table Surface (lower half) */}
        <rect x="0" y="1140" width="1080" height="780" fill="url(#sk1-wood)" />
        <rect x="0" y="1140" width="1080" height="20" fill="#8B5A3C" opacity="0.55" />

        {/* Golden Holographic Light Threads linking AI Orb -> 1808 Sketchbook & 20 MIN Timer */}
        <g filter="url(#sk1-glow)" opacity={threadPulse}>
          <path d={`M 540 ${1120 + orbBob} Q 360 1120 235 1275`} fill="none" stroke="#FACC15" strokeWidth="9" strokeDasharray="18 12" strokeLinecap="round" />
          <path d={`M 540 ${1120 + orbBob} Q 720 1120 845 1275`} fill="none" stroke="#FACC15" strokeWidth="9" strokeDasharray="18 12" strokeLinecap="round" />
          <path d="M 270 1315 Q 540 1390 810 1315" fill="none" stroke="#38BDF8" strokeWidth="6" strokeDasharray="12 12" opacity="0.7" />
        </g>

        {/* Left: Antique Leather-Bound Sketchbook 1808 */}
        <g transform="translate(230, 1300) rotate(-6)" filter="url(#sk1-shadow)">
          <rect x="-155" y="-95" width="310" height="190" rx="22" fill="url(#sk1-leather)" stroke="#B45309" strokeWidth="6" />
          <rect x="-140" y="-80" width="280" height="160" rx="14" fill="none" stroke="#F59E0B" strokeWidth="4" opacity="0.55" />
          <rect x="-155" y="-95" width="34" height="190" rx="12" fill="#2E1508" />
          <text x="15" y="-12" textAnchor="middle" fill="#FEF3C7" fontSize="54" fontWeight="900" fontFamily="serif">
            1808
          </text>
          <text x="15" y="34" textAnchor="middle" fill="#FDE68A" fontSize="22" fontWeight="700" fontFamily="monospace">
            SKETCHBOOK
          </text>
        </g>

        {/* Center: Glowing Holographic Clay AI Orb */}
        <g transform={`translate(540, ${1120 + orbBob})`} filter="url(#sk1-shadow)">
          <circle cx="0" cy="0" r="145" fill="url(#sk1-cyanGlow)" opacity="0.72" />
          <ellipse cx="0" cy="0" rx="108" ry="38" fill="none" stroke="#FACC15" strokeWidth="7" opacity="0.85" transform="rotate(-24)" />
          <ellipse cx="0" cy="0" rx="108" ry="38" fill="none" stroke="#7DD3FC" strokeWidth="6" opacity="0.8" transform="rotate(24)" />
          <circle cx="0" cy="0" r="68" fill="url(#sk1-aiOrb)" stroke="#E0F2FE" strokeWidth="6" />
          <circle cx="-20" cy="-22" r="16" fill="#FFFFFF" opacity="0.65" />
          <text x="0" y="10" textAnchor="middle" fill="#FFFFFF" fontSize="34" fontWeight="900" fontFamily="monospace">
            AI
          </text>
        </g>

        {/* Right: Sculpted Clay Timer reading "20 MIN" */}
        <g transform="translate(845, 1295) rotate(5)" filter="url(#sk1-shadow)">
          <rect x="-24" y="-125" width="48" height="28" rx="10" fill="#FACC15" />
          <circle cx="0" cy="0" r="105" fill="#FEF3C7" stroke="#DC2626" strokeWidth="16" />
          <circle cx="0" cy="0" r="82" fill="#0F172A" />
          <g transform={`rotate(${handAngle})`}>
            <line x1="0" y1="0" x2="0" y2="-56" stroke="#38BDF8" strokeWidth="8" strokeLinecap="round" />
          </g>
          <circle cx="0" cy="0" r="9" fill="#FACC15" />
          <rect x="-78" y="64" width="156" height="46" rx="18" fill="#FACC15" />
          <text x="0" y="96" textAnchor="middle" fill="#0F172A" fontSize="30" fontWeight="900" fontFamily="monospace">
            20 MIN
          </text>
        </g>
      </svg>
    </div>
  );
};

/**
 * SCENE 2: Bagian 1 — Buku Sketsa Jalur Perdagangan Bulu 1808 di Kanada
 * Miniature 19th-century Canadian river landscape emerging from open clay sketchbook,
 * 1808 British officer in red coat sketching beside wooden canoe by lakeside cliffs
 */
export const Sketsa1808Scene2Diorama: React.FC = () => {
  const step = useClayStep();
  const waterWave = Math.sin(step * 1.2) * 8;
  const brushMove = Math.sin(step * 1.8) * 10;

  return (
    <div className="relative h-full w-full overflow-hidden bg-[#120E0A]">
      <svg viewBox="0 0 1080 1920" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
        <ClayArchiveDefs id="sk2" />
        {/* Warm Sepia Archive Backdrop */}
        <rect width="1080" height="1920" fill="#14100C" />
        <circle cx="540" cy="1000" r="520" fill="url(#sk2-goldGlow)" opacity="0.22" />

        {/* Pop-up 19th-Century Canadian Cliff & Pine Landscape Emerging from Open Book */}
        <g filter="url(#sk2-shadow)">
          {/* Distant Misty Mountains */}
          <polygon points="80,1090 290,760 510,1090" fill="#475569" />
          <polygon points="360,1090 640,715 940,1090" fill="#334155" />
          <polygon points="620,1090 880,790 1040,1090" fill="#1E293B" />
          {/* Snow / Sepia Highlights on Cliffs */}
          <polygon points="290,760 355,860 240,860" fill="#FEF3C7" opacity="0.35" />
          <polygon points="640,715 715,830 575,830" fill="#FEF3C7" opacity="0.35" />

          {/* Clay Pine Trees */}
          {[165, 255, 795, 890, 960].map((tx, i) => (
            <g key={tx} transform={`translate(${tx}, ${955 + (i % 2) * 25})`}>
              <rect x="-10" y="75" width="20" height="60" rx="6" fill="#451A03" />
              <polygon points="0,-65 -52,35 52,35" fill="#166534" />
              <polygon points="0,-10 -62,85 62,85" fill="#14532D" />
            </g>
          ))}
        </g>

        {/* Open Giant Clay Sketchbook Base */}
        <g transform="translate(540, 1295)" filter="url(#sk2-shadow)">
          {/* Leather Cover Underneath */}
          <path d="M -470 -35 Q -235 -75 0 -15 Q 235 -75 470 -35 L 490 170 Q 245 125 0 185 Q -245 125 -490 170 Z" fill="url(#sk2-leather)" />
          {/* Parchment Open Pages */}
          <path d="M -440 -50 Q -220 -95 0 -30 Q 220 -95 440 -50 L 455 135 Q 225 90 0 148 Q -225 90 -455 135 Z" fill="url(#sk2-parchment)" />
          {/* River Flowing Across the Open Pages */}
          <path
            d={`M -430 -15 Q -180 ${-40 + waterWave} 40 -5 Q 250 ${28 - waterWave} 445 -18 L 450 105 Q 220 ${135 + waterWave} 0 120 Q -220 ${105 - waterWave} -445 110 Z`}
            fill="url(#sk2-river)"
            opacity="0.92"
          />
          {/* Water Shimmer Lines */}
          <line x1="-260" y1="30" x2="-150" y2="30" stroke="#E0F2FE" strokeWidth="6" strokeLinecap="round" opacity="0.65" />
          <line x1="120" y1="45" x2="255" y2="45" stroke="#E0F2FE" strokeWidth="6" strokeLinecap="round" opacity="0.65" />
        </g>

        {/* Wooden Fur-Trade Canoe Floating on the Lake */}
        <g transform={`translate(730, ${1265 + waterWave * 0.5})`} filter="url(#sk2-shadow)">
          <path d="M -150 -10 Q 0 65 150 -10 Q 120 48 0 54 Q -120 48 -150 -10 Z" fill="#92400E" stroke="#FDE68A" strokeWidth="5" />
          <rect x="-85" y="-22" width="52" height="28" rx="10" fill="#78350F" />
          <rect x="-25" y="-28" width="56" height="32" rx="10" fill="#B45309" />
          <line x1="35" y1="8" x2="115" y2="-38" stroke="#D97706" strokeWidth="10" strokeLinecap="round" />
        </g>

        {/* 1808 British Officer in Classic Red Coat Sketching with Watercolor */}
        <g transform="translate(335, 1185) scale(1.18)" filter="url(#sk2-shadow)">
          {/* Earthy Clay Rock / Bank Seat */}
          <ellipse cx="0" cy="140" rx="115" ry="44" fill="#57534E" />
          {/* Dark Breeches & Boots */}
          <rect x="-32" y="88" width="28" height="58" rx="12" fill="#F8FAFC" />
          <rect x="8" y="88" width="28" height="58" rx="12" fill="#F8FAFC" />
          {/* 1808 British Officer Red Coat with Gold Epaulettes */}
          <rect x="-52" y="10" width="104" height="92" rx="32" fill="#DC2626" />
          <rect x="-12" y="14" width="24" height="84" rx="8" fill="#FEF3C7" />
          <circle cx="-46" cy="20" r="14" fill="#FACC15" />
          <circle cx="46" cy="20" r="14" fill="#FACC15" />
          {/* Arms Holding Mini Sketchpad & Brush */}
          <path d="M -44 38 L -10 64" stroke="#DC2626" strokeWidth="24" strokeLinecap="round" />
          <path d={`M 44 38 L ${72 + brushMove * 0.5} ${50 + brushMove * 0.4}`} stroke="#DC2626" strokeWidth="24" strokeLinecap="round" />
          {/* Mini Sketchpad & Paintbrush */}
          <rect x="26" y="42" width="66" height="52" rx="8" fill="#FEF3C7" stroke="#78350F" strokeWidth="5" transform="rotate(-12 58 68)" />
          <line x1={74 + brushMove * 0.5} y1={52 + brushMove * 0.4} x2={48 + brushMove * 0.6} y2={62 + brushMove * 0.3} stroke="#F59E0B" strokeWidth="6" strokeLinecap="round" />
          {/* Head & 19th-Century Bicorn Hat */}
          <circle cx="0" cy="-30" r="42" fill="url(#sk2-skin)" />
          <path d="M -56 -44 Q 0 -106 56 -44 Q 0 -58 -56 -44 Z" fill="#1E293B" />
          <circle cx="0" cy="-64" r="9" fill="#FACC15" />
          <circle cx="-13" cy="-30" r="5" fill="#0F172A" />
          <circle cx="13" cy="-30" r="5" fill="#0F172A" />
          <path d="M -10 -12 Q 0 -6 10 -12" fill="none" stroke="#450A0A" strokeWidth="4.5" strokeLinecap="round" />
        </g>

        {/* Bottom Earthy Shadow for Safe Zone */}
        <rect x="0" y="1460" width="1080" height="460" fill="url(#sk2-wood)" opacity="0.65" />
      </svg>
    </div>
  );
};

/**
 * SCENE 3: Bagian 2 — Detektif AI Menyatukan Arsip ke Vicomte de Chabot
 * Translucent glowing clay neural cube floating above Montreal diary, 2014 dissertation & clues,
 * beaming golden threads upward into glowing silhouette portrait of French nobleman
 */
export const Sketsa1808Scene3Diorama: React.FC = () => {
  const step = useClayStep();
  const cubeBob = Math.sin(step * 1.2) * 14;
  const glowPulse = 0.72 + Math.sin(step * 1.7) * 0.28;
  const ringRot = (step * 10) % 360;

  return (
    <div className="relative h-full w-full overflow-hidden bg-[#060B18]">
      <svg viewBox="0 0 1080 1920" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
        <ClayArchiveDefs id="sk3" />
        <rect width="1080" height="1920" fill="#070D1D" />

        {/* Blue & Gold Studio Lighting Backglow */}
        <circle cx="540" cy="840" r="320" fill="url(#sk3-goldGlow)" opacity={0.34 * glowPulse} />
        <circle cx="540" cy="1160" r="360" fill="url(#sk3-cyanGlow)" opacity="0.34" />

        {/* Archive Wooden Desk Base */}
        <rect x="0" y="1295" width="1080" height="625" fill="url(#sk3-wood)" />
        <rect x="0" y="1295" width="1080" height="18" fill="#925D3C" opacity="0.45" />

        {/* Golden Detective Threads Connecting 3 Clues -> Neural Cube -> Nobleman Portrait */}
        <g filter="url(#sk3-glow)" opacity={glowPulse}>
          <path d="M 215 1365 Q 350 1240 540 1150" fill="none" stroke="#FACC15" strokeWidth="8" strokeDasharray="16 10" strokeLinecap="round" />
          <path d="M 540 1405 L 540 1150" fill="none" stroke="#38BDF8" strokeWidth="8" strokeDasharray="16 10" strokeLinecap="round" />
          <path d="M 865 1365 Q 730 1240 540 1150" fill="none" stroke="#FACC15" strokeWidth="8" strokeDasharray="16 10" strokeLinecap="round" />
          <line x1="540" y1={1085 + cubeBob} x2="540" y2="950" stroke="#FACC15" strokeWidth="10" strokeLinecap="round" />
        </g>

        {/* Top Center: Glowing Portrait Silhouette of Vicomte de Chabot (French Nobleman) */}
        <g transform="translate(540, 825)" filter="url(#sk3-shadow)">
          <ellipse cx="0" cy="0" rx="135" ry="155" fill="#1E1B4B" stroke="#FACC15" strokeWidth="14" />
          <ellipse cx="0" cy="0" rx="116" ry="136" fill="#0F172A" stroke="#FDE68A" strokeWidth="4" opacity="0.85" />
          {/* Golden Nobleman Bust Silhouette */}
          <path d="M -74 115 C -72 54 -38 34 0 34 C 38 34 72 54 74 115 Z" fill="#FACC15" opacity="0.92" />
          <polygon points="-24,38 0,72 24,38" fill="#FEF3C7" />
          <circle cx="0" cy="-22" r="44" fill="#FDE68A" />
          {/* 19th-Century Styled Nobleman Hair */}
          <path d="M -46 -22 C -48 -78 48 -78 46 -22 C 30 -44 -30 -44 -46 -22 Z" fill="#F59E0B" />
          {/* Subtle rotating halo ring */}
          <g transform={`rotate(${ringRot})`}>
            <circle cx="0" cy="0" r="162" fill="none" stroke="#38BDF8" strokeWidth="4" strokeDasharray="24 22" opacity="0.55" />
          </g>
        </g>

        {/* Center Floating Translucent Clay Neural Cube (GPT-6.2 Astra) */}
        <g transform={`translate(540, ${1140 + cubeBob})`} filter="url(#sk3-shadow)">
          {/* Isometric Clay Cube Faces */}
          <polygon points="0,-82 86,-36 0,10 -86,-36" fill="#7DD3FC" opacity="0.9" />
          <polygon points="-86,-36 0,10 0,98 -86,52" fill="#0284C7" opacity="0.9" />
          <polygon points="86,-36 0,10 0,98 86,52" fill="#1D4ED8" opacity="0.9" />
          <polygon points="0,-82 86,-36 86,52 0,98 -86,52 -86,-36" fill="none" stroke="#E0F2FE" strokeWidth="6" />
          {/* Glowing Golden Core Nodes inside cube */}
          <circle cx="0" cy="8" r="22" fill="#FACC15" filter="url(#sk3-glow)" />
          <circle cx="-38" cy="-16" r="8" fill="#FEF08A" />
          <circle cx="38" cy="-16" r="8" fill="#FEF08A" />
          <circle cx="0" cy="52" r="8" fill="#FEF08A" />
        </g>

        {/* Clue 1 (Left): Catatan Harian Montreal */}
        <g transform="translate(215, 1380) rotate(-8)" filter="url(#sk3-shadow)">
          <rect x="-110" y="-75" width="220" height="150" rx="18" fill="url(#sk3-parchment)" stroke="#B45309" strokeWidth="7" />
          <line x1="-75" y1="-34" x2="75" y2="-34" stroke="#78350F" strokeWidth="8" strokeLinecap="round" />
          <line x1="-75" y1="-4" x2="55" y2="-4" stroke="#92400E" strokeWidth="7" strokeLinecap="round" />
          <line x1="-75" y1="26" x2="68" y2="26" stroke="#92400E" strokeWidth="7" strokeLinecap="round" />
          <circle cx="72" cy="-58" r="18" fill="#FACC15" />
        </g>

        {/* Clue 2 (Center): Clay Magnifying Glass & Crossed-Out Candidates */}
        <g transform="translate(540, 1415)" filter="url(#sk3-shadow)">
          <rect x="-85" y="-55" width="170" height="110" rx="16" fill="#E2E8F0" stroke="#475569" strokeWidth="6" />
          <line x1="-58" y1="-18" x2="22" y2="-18" stroke="#DC2626" strokeWidth="8" strokeLinecap="round" />
          <line x1="-58" y1="16" x2="22" y2="16" stroke="#DC2626" strokeWidth="8" strokeLinecap="round" />
          {/* Magnifying glass */}
          <circle cx="48" cy="-8" r="42" fill="#38BDF8" fillOpacity="0.28" stroke="#FACC15" strokeWidth="10" />
          <line x1="78" y1="22" x2="112" y2="56" stroke="#78350F" strokeWidth="16" strokeLinecap="round" />
        </g>

        {/* Clue 3 (Right): Disertasi Akademik 2014 */}
        <g transform="translate(865, 1380) rotate(8)" filter="url(#sk3-shadow)">
          <rect x="-110" y="-75" width="220" height="150" rx="18" fill="#F8FAFC" stroke="#2563EB" strokeWidth="7" />
          <rect x="-82" y="-48" width="164" height="24" rx="8" fill="#1D4ED8" opacity="0.85" />
          <line x1="-78" y1="2" x2="72" y2="2" stroke="#475569" strokeWidth="7" strokeLinecap="round" />
          <line x1="-78" y1="30" x2="52" y2="30" stroke="#F59E0B" strokeWidth="9" strokeLinecap="round" />
          <circle cx="-72" cy="-58" r="18" fill="#FACC15" />
        </g>
      </svg>
    </div>
  );
};

/**
 * SCENE 4: Bagian 3 — Masa Depan Sejarawan & AI
 * Cozy clay university study, thoughtful history professor beside friendly glowing AI core
 * resting on stack of old history books, examining antique watercolor painting together
 */
export const Sketsa1808Scene4Diorama: React.FC = () => {
  const step = useClayStep();
  const corePulse = 1 + Math.sin(step * 1.2) * 0.05;
  const lensTilt = Math.sin(step * 1.3) * 6;

  return (
    <div className="relative h-full w-full overflow-hidden bg-[#0A0C16]">
      <svg viewBox="0 0 1080 1920" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
        <ClayArchiveDefs id="sk4" />
        <rect width="1080" height="1920" fill="url(#sk4-bgDark)" />

        {/* Cozy Dark Bookshelf Upper Tier */}
        <g opacity="0.48">
          <rect x="40" y="640" width="1000" height="22" rx="8" fill="#3B2316" />
          <rect x="40" y="835" width="1000" height="22" rx="8" fill="#3B2316" />
          {[80, 140, 200, 270, 740, 805, 870, 935].map((bx, i) => (
            <rect
              key={bx}
              x={bx}
              y={710 + (i % 2) * 14}
              width="44"
              height={125 - (i % 2) * 14}
              rx="8"
              fill={i % 2 === 0 ? "#7F1D1D" : "#1E3A5F"}
            />
          ))}
        </g>

        {/* Warm Study Lamp Ambiance */}
        <circle cx="540" cy="1080" r="460" fill="url(#sk4-goldGlow)" opacity="0.3" />

        {/* Framed Antique Watercolor River Painting on Study Easel/Wall */}
        <g transform="translate(540, 905)" filter="url(#sk4-shadow)">
          <rect x="-200" y="-128" width="400" height="256" rx="22" fill="#78350F" stroke="#F59E0B" strokeWidth="10" />
          <rect x="-172" y="-100" width="344" height="200" rx="10" fill="url(#sk4-parchment)" />
          {/* Mini Watercolor River & Cliffs inside Frame */}
          <polygon points="-172,40 -70,-52 45,40" fill="#64748B" opacity="0.72" />
          <polygon points="-20,40 95,-64 172,40" fill="#475569" opacity="0.78" />
          <rect x="-172" y="38" width="344" height="62" fill="#0284C7" opacity="0.65" />
          {/* Match Checkmark Badge */}
          <circle cx="132" cy="-66" r="28" fill="#16A34A" stroke="#DCFCE7" strokeWidth="5" />
          <path d="M 120 -66 L 129 -56 L 146 -76" fill="none" stroke="#FFFFFF" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
        </g>

        {/* Study Desk & Floor */}
        <rect x="0" y="1290" width="1080" height="630" fill="url(#sk4-wood)" />
        <rect x="0" y="1290" width="1080" height="18" fill="#8B5A3C" opacity="0.55" />

        {/* Left: Thoughtful History Professor Examining with Magnifying Glass */}
        <ClayProfessor x={330} y={1185} scale={1.32} surprised={false} prefix="sk4" />
        <g transform={`translate(465, 1145) rotate(${lensTilt})`} filter="url(#sk4-shadow)">
          <line x1="-32" y1="62" x2="-8" y2="28" stroke="#78350F" strokeWidth="18" strokeLinecap="round" />
          <circle cx="16" cy="-10" r="46" fill="#E0F2FE" fillOpacity="0.32" stroke="#FACC15" strokeWidth="11" />
        </g>

        {/* Right: Stack of Old History Books + Friendly Glowing Clay AI Core */}
        <g transform="translate(765, 1300)" filter="url(#sk4-shadow)">
          {/* Stacked Books */}
          <rect x="-135" y="10" width="270" height="46" rx="12" fill="#7F1D1D" stroke="#FEF3C7" strokeWidth="4" />
          <rect x="-122" y="-36" width="244" height="46" rx="12" fill="#1E3A5F" stroke="#FEF3C7" strokeWidth="4" />
          <rect x="-112" y="-82" width="224" height="46" rx="12" fill="#3F6212" stroke="#FEF3C7" strokeWidth="4" />
          {/* Friendly Glowing AI Core Resting on Top Book */}
          <g transform={`translate(0, -162) scale(${corePulse})`}>
            <circle cx="0" cy="0" r="128" fill="url(#sk4-cyanGlow)" opacity="0.65" />
            <rect x="-74" y="-74" width="148" height="148" rx="44" fill="url(#sk4-aiOrb)" stroke="#E0F2FE" strokeWidth="8" />
            {/* Friendly Glowing Eyes */}
            <circle cx="-26" cy="-8" r="12" fill="#FEF08A" />
            <circle cx="26" cy="-8" r="12" fill="#FEF08A" />
            <path d="M -22 24 Q 0 42 22 24" fill="none" stroke="#FFFFFF" strokeWidth="8" strokeLinecap="round" />
          </g>
        </g>
      </svg>
    </div>
  );
};
