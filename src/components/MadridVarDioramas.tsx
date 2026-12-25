import React from "react";
import { useCurrentFrame } from "remotion";

const useClayStep = () => {
  const frame = useCurrentFrame();
  return Math.floor(frame / 3);
};

const MadridClayDefs: React.FC<{ id: string }> = ({ id }) => (
  <defs>
    <linearGradient id={`${id}-sky`} x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor="#070A16" />
      <stop offset="48%" stopColor="#141C33" />
      <stop offset="100%" stopColor="#0D1220" />
    </linearGradient>
    <linearGradient id={`${id}-pitch`} x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor="#16A34A" />
      <stop offset="52%" stopColor="#15803D" />
      <stop offset="100%" stopColor="#0A2E17" />
    </linearGradient>
    <linearGradient id={`${id}-whiteKit`} x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor="#FFFFFF" />
      <stop offset="100%" stopColor="#E2E8F0" />
    </linearGradient>
    <radialGradient id={`${id}-skin`} cx="35%" cy="30%" r="65%">
      <stop offset="0%" stopColor="#F9CEA8" />
      <stop offset="65%" stopColor="#DCA074" />
      <stop offset="100%" stopColor="#A66A45" />
    </radialGradient>
    <radialGradient id={`${id}-skinDark`} cx="35%" cy="30%" r="65%">
      <stop offset="0%" stopColor="#9C6644" />
      <stop offset="65%" stopColor="#73452C" />
      <stop offset="100%" stopColor="#452516" />
    </radialGradient>
    <radialGradient id={`${id}-redGlow`} cx="50%" cy="50%" r="50%">
      <stop offset="0%" stopColor="#FCA5A5" stopOpacity="0.95" />
      <stop offset="48%" stopColor="#DC2626" stopOpacity="0.4" />
      <stop offset="100%" stopColor="#DC2626" stopOpacity="0" />
    </radialGradient>
    <radialGradient id={`${id}-goldGlow`} cx="50%" cy="50%" r="50%">
      <stop offset="0%" stopColor="#FEF08A" stopOpacity="0.95" />
      <stop offset="48%" stopColor="#F59E0B" stopOpacity="0.38" />
      <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
    </radialGradient>
    <radialGradient id={`${id}-blueGlow`} cx="50%" cy="50%" r="50%">
      <stop offset="0%" stopColor="#93C5FD" stopOpacity="0.9" />
      <stop offset="48%" stopColor="#2563EB" stopOpacity="0.35" />
      <stop offset="100%" stopColor="#2563EB" stopOpacity="0" />
    </radialGradient>
    <filter id={`${id}-shadow`} x="-25%" y="-25%" width="150%" height="150%">
      <feDropShadow dx="0" dy="16" stdDeviation="14" floodColor="#000000" floodOpacity="0.58" />
    </filter>
    <filter id={`${id}-glow`} x="-35%" y="-35%" width="170%" height="170%">
      <feGaussianBlur stdDeviation="10" result="blur" />
      <feMerge>
        <feMergeNode in="blur" />
        <feMergeNode in="SourceGraphic" />
      </feMerge>
    </filter>
  </defs>
);

const ClayMourinho: React.FC<{
  x: number;
  y: number;
  scale?: number;
  prefix: string;
  skeptical?: boolean;
  armLift?: number;
}> = ({ x, y, scale = 1, prefix, skeptical = true, armLift = 0 }) => (
  <g transform={`translate(${x}, ${y}) scale(${scale})`} filter={`url(#${prefix}-shadow)`}>
    {/* Trousers & Shoes */}
    <rect x="-34" y="128" width="28" height="66" rx="13" fill="#0F172A" />
    <rect x="6" y="128" width="28" height="66" rx="13" fill="#0F172A" />
    <ellipse cx="-20" cy="194" rx="20" ry="11" fill="#18181B" />
    <ellipse cx="20" cy="194" rx="20" ry="11" fill="#18181B" />
    {/* Dark Tailored Overcoat */}
    <rect x="-58" y="12" width="116" height="128" rx="38" fill="#1E293B" />
    <polygon points="-18,14 0,68 18,14" fill="#E2E8F0" />
    {/* Scarf / Collar Accent */}
    <rect x="-44" y="8" width="88" height="22" rx="11" fill="#334155" />
    {/* Arms */}
    <g transform={`translate(-54, 34) rotate(${24 + armLift})`}>
      <rect x="-18" y="0" width="32" height="84" rx="16" fill="#1E293B" />
      <circle cx="-2" cy="84" r="15" fill={`url(#${prefix}-skin)`} />
    </g>
    <g transform={`translate(54, 34) rotate(${-24 - armLift})`}>
      <rect x="-14" y="0" width="32" height="84" rx="16" fill="#1E293B" />
      <circle cx="2" cy="84" r="15" fill={`url(#${prefix}-skin)`} />
    </g>
    {/* Head */}
    <circle cx="0" cy="-34" r="46" fill={`url(#${prefix}-skin)`} />
    {/* Iconic Silver-Gray Textured Hair */}
    <path d="M -46 -40 C -48 -90 48 -90 46 -40 C 26 -62 -26 -62 -46 -40 Z" fill="#CBD5E1" />
    <path d="M -38 -56 C -15 -74 15 -74 38 -56" fill="none" stroke="#94A3B8" strokeWidth="7" strokeLinecap="round" />
    {/* Light Silver Stubble */}
    <path d="M -34 -16 C -28 12 28 12 34 -16 C 20 -4 -20 -4 -34 -16 Z" fill="#94A3B8" opacity="0.45" />
    {/* Eyes & Expressive Eyebrows */}
    <circle cx="-15" cy="-34" r="5.5" fill="#0F172A" />
    <circle cx="15" cy="-34" r="5.5" fill="#0F172A" />
    <circle cx="-13" cy="-36" r="2" fill="#FFFFFF" />
    <circle cx="17" cy="-36" r="2" fill="#FFFFFF" />
    {skeptical ? (
      <>
        <path d="M -27 -50 Q -15 -58 -6 -46" fill="none" stroke="#64748B" strokeWidth="5.5" strokeLinecap="round" />
        <line x1="6" y1="-44" x2="26" y2="-48" stroke="#64748B" strokeWidth="5.5" strokeLinecap="round" />
        <path d="M -12 -10 Q 0 -18 14 -12" fill="none" stroke="#450A0A" strokeWidth="4.5" strokeLinecap="round" />
      </>
    ) : (
      <>
        <line x1="-26" y1="-48" x2="-6" y2="-44" stroke="#64748B" strokeWidth="5.5" strokeLinecap="round" />
        <line x1="26" y1="-48" x2="6" y2="-44" stroke="#64748B" strokeWidth="5.5" strokeLinecap="round" />
        <path d="M -12 -12 Q 0 -6 12 -12" fill="none" stroke="#450A0A" strokeWidth="4.5" strokeLinecap="round" />
      </>
    )}
  </g>
);

const ClayBall: React.FC<{ x: number; y: number; r?: number }> = ({ x, y, r = 26 }) => (
  <g transform={`translate(${x}, ${y})`}>
    <circle cx="0" cy="0" r={r} fill="#FFFFFF" stroke="#0F172A" strokeWidth="5" />
    <polygon
      points={`0,${-r * 0.45} ${r * 0.42},${-r * 0.14} ${r * 0.26},${r * 0.36} ${-r * 0.26},${r * 0.36} ${-r * 0.42},${-r * 0.14}`}
      fill="#0F172A"
    />
  </g>
);

/**
 * SCENE 1: Hook — Kartu Merah Tchouameni 33' & Reaksi Mourinho ke VAR
 */
export const MadridVarScene1Diorama: React.FC = () => {
  const step = useClayStep();
  const cardPulse = 1 + Math.sin(step * 1.6) * 0.08;
  const armWave = Math.sin(step * 1.4) * 14;

  return (
    <div className="relative h-full w-full overflow-hidden bg-[#070A16]">
      <svg viewBox="0 0 1080 1920" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
        <MadridClayDefs id="m1" />
        <rect width="1080" height="1920" fill="url(#m1-sky)" />

        {/* San Mames Night Red Glow & Floodlights */}
        <circle cx="320" cy="1000" r="340" fill="url(#m1-redGlow)" opacity="0.45" />
        <circle cx="780" cy="960" r="300" fill="url(#m1-blueGlow)" opacity="0.35" />

        <rect x="0" y="790" width="1080" height="280" fill="#450A0A" opacity="0.78" />
        <rect x="0" y="1065" width="1080" height="855" fill="url(#m1-pitch)" />
        <line x1="0" y1="1275" x2="1080" y2="1275" stroke="#F8FAFC" strokeWidth="7" opacity="0.55" />

        {/* Floating Glowing VAR Monitor Icon Top-Right */}
        <g transform="translate(775, 895)" filter="url(#m1-shadow)">
          <rect x="-150" y="-76" width="300" height="145" rx="28" fill="#0F172A" stroke="#38BDF8" strokeWidth="8" />
          <text x="0" y="12" textAnchor="middle" fill="#38BDF8" fontSize="54" fontWeight="900" fontFamily="monospace">
            VAR ?
          </text>
          <rect x="-56" y="68" width="112" height="18" rx="9" fill="#475569" />
        </g>

        {/* Left: Clay Referee Holding Glowing Red Card */}
        <g transform="translate(245, 1185) scale(1.16)" filter="url(#m1-shadow)">
          <rect x="-32" y="105" width="26" height="62" rx="12" fill="#09090B" />
          <rect x="6" y="105" width="26" height="62" rx="12" fill="#09090B" />
          <rect x="-48" y="8" width="96" height="104" rx="32" fill="#18181B" />
          <rect x="-12" y="14" width="24" height="28" rx="6" fill="#FACC15" />
          {/* Raised Right Arm with Red Card */}
          <path d="M 42 32 L 76 -46" stroke="#18181B" strokeWidth="24" strokeLinecap="round" />
          <g transform={`translate(84, -84) scale(${cardPulse})`} filter="url(#m1-glow)">
            <rect x="-26" y="-40" width="52" height="76" rx="10" fill="#EF4444" stroke="#FEF2F2" strokeWidth="5" />
          </g>
          <circle cx="0" cy="-32" r="40" fill="url(#m1-skin)" />
          <path d="M -40 -40 C -38 -78 38 -78 40 -40 Z" fill="#1C1917" />
          <circle cx="-12" cy="-32" r="5" fill="#09090B" />
          <circle cx="12" cy="-32" r="5" fill="#09090B" />
        </g>

        {/* Center-Left: Stunned Tchouameni in All-White Real Madrid Kit */}
        <g transform="translate(495, 1215) scale(1.14)" filter="url(#m1-shadow)">
          <rect x="-32" y="102" width="24" height="58" rx="11" fill="url(#m1-skinDark)" />
          <rect x="8" y="102" width="24" height="58" rx="11" fill="url(#m1-skinDark)" />
          <rect x="-44" y="72" width="88" height="42" rx="16" fill="#F8FAFC" />
          <rect x="-48" y="8" width="96" height="76" rx="28" fill="url(#m1-whiteKit)" />
          <circle cx="20" cy="34" r="9" fill="#FACC15" />
          <circle cx="0" cy="-32" r="40" fill="url(#m1-skinDark)" />
          <path d="M -40 -40 C -38 -80 38 -80 40 -40 Z" fill="#18181B" />
          <circle cx="-12" cy="-32" r="5.5" fill="#09090B" />
          <circle cx="12" cy="-32" r="5.5" fill="#09090B" />
          <ellipse cx="0" cy="-12" rx="10" ry="8" fill="#450A0A" />
        </g>

        {/* Right Foreground: Skeptical Jose Mourinho Questioning VAR */}
        <ClayMourinho x={815} y={1210} scale={1.24} prefix="m1" skeptical armLift={28 + armWave} />
      </svg>
    </div>
  );
};

/**
 * SCENE 2: Drama 10 Pemain — ATH 1 - 1 RMA (Laporte 51' vs Penyelamat Dean Huijsen 56')
 */
export const MadridVarScene2Diorama: React.FC = () => {
  const step = useClayStep();
  const jump = Math.abs(Math.sin(step * 1.4)) * 24;

  return (
    <div className="relative h-full w-full overflow-hidden bg-[#070A16]">
      <svg viewBox="0 0 1080 1920" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
        <MadridClayDefs id="m2" />
        <rect width="1080" height="1920" fill="url(#m2-sky)" />

        {/* San Mames Red-White Stands */}
        <rect x="0" y="820" width="1080" height="250" fill="#7F1D1D" opacity="0.72" />
        <rect x="0" y="1060" width="1080" height="860" fill="url(#m2-pitch)" />
        <rect x="130" y="1070" width="820" height="245" fill="none" stroke="#F8FAFC" strokeWidth="8" opacity="0.6" />

        {/* Scoreboard ATH 1 - 1 RMA */}
        <g transform="translate(540, 895)" filter="url(#m2-shadow)">
          <rect x="-325" y="-68" width="650" height="136" rx="32" fill="#0F172A" stroke="#FACC15" strokeWidth="8" />
          <text x="-215" y="16" textAnchor="middle" fill="#EF4444" fontSize="48" fontWeight="900">
            ATH
          </text>
          <text x="0" y="20" textAnchor="middle" fill="#FACC15" fontSize="66" fontWeight="900" fontFamily="monospace">
            1 - 1
          </text>
          <text x="215" y="16" textAnchor="middle" fill="#FFFFFF" fontSize="48" fontWeight="900">
            RMA
          </text>
        </g>

        {/* Goal Net with Equalizer Ball Inside */}
        <g transform="translate(540, 1085)" filter="url(#m2-shadow)">
          <rect x="-185" y="-110" width="370" height="125" rx="14" fill="#FFFFFF" opacity="0.14" stroke="#FFFFFF" strokeWidth="12" />
          <ClayBall x={72} y={-32} r={24} />
        </g>

        {/* Left: Athletic Bilbao Player (Red-White Stripes, 51' Laporte) */}
        <g transform="translate(275, 1265) scale(1.16)" filter="url(#m2-shadow)">
          <rect x="-42" y="68" width="84" height="44" rx="16" fill="#0F172A" />
          <rect x="-30" y="102" width="24" height="54" rx="11" fill="url(#m2-skin)" />
          <rect x="8" y="102" width="24" height="54" rx="11" fill="url(#m2-skin)" />
          <rect x="-48" y="4" width="96" height="76" rx="28" fill="#FFFFFF" />
          <rect x="-34" y="6" width="18" height="72" fill="#DC2626" />
          <rect x="-4" y="6" width="18" height="72" fill="#DC2626" />
          <rect x="24" y="6" width="16" height="72" fill="#DC2626" />
          <circle cx="0" cy="-34" r="40" fill="url(#m2-skin)" />
          <path d="M -40 -42 C -38 -80 38 -80 40 -42 Z" fill="#57534E" />
          <circle cx="-12" cy="-34" r="5" fill="#09090B" />
          <circle cx="12" cy="-34" r="5" fill="#09090B" />
        </g>
        <g transform="translate(275, 1130)">
          <rect x="-112" y="-28" width="224" height="52" rx="18" fill="#DC2626" />
          <text x="0" y="8" textAnchor="middle" fill="#FFFFFF" fontSize="24" fontWeight="900" fontFamily="monospace">
            51&apos; LAPORTE
          </text>
        </g>

        {/* Right: Celebrating Tall Defender Dean Huijsen (56' Equalizer, All-White Madrid Kit) */}
        <g transform={`translate(780, ${1240 - jump}) scale(1.24)`} filter="url(#m2-shadow)">
          <rect x="-42" y="68" width="84" height="44" rx="16" fill="#F8FAFC" />
          <rect x="-30" y="102" width="24" height="56" rx="11" fill="url(#m2-skin)" />
          <rect x="8" y="102" width="24" height="56" rx="11" fill="url(#m2-skin)" />
          <rect x="-48" y="4" width="96" height="76" rx="28" fill="url(#m2-whiteKit)" />
          <circle cx="22" cy="30" r="9" fill="#FACC15" />
          <path d="M -44 22 L -84 -38" stroke="#FFFFFF" strokeWidth="22" strokeLinecap="round" />
          <path d="M 44 22 L 84 -38" stroke="#FFFFFF" strokeWidth="22" strokeLinecap="round" />
          <circle cx="-86" cy="-44" r="15" fill="url(#m2-skin)" />
          <circle cx="86" cy="-44" r="15" fill="url(#m2-skin)" />
          <circle cx="0" cy="-34" r="40" fill="url(#m2-skin)" />
          <path d="M -40 -42 C -38 -82 38 -82 40 -42 Z" fill="#A16207" />
          <circle cx="-12" cy="-34" r="5" fill="#09090B" />
          <circle cx="12" cy="-34" r="5" fill="#09090B" />
          <path d="M -14 -14 Q 0 0 14 -14" fill="#FFFFFF" />
        </g>
        <g transform="translate(780, 1085)">
          <rect x="-120" y="-28" width="240" height="52" rx="18" fill="#FFFFFF" stroke="#FACC15" strokeWidth="5" />
          <text x="0" y="8" textAnchor="middle" fill="#0F172A" fontSize="24" fontWeight="900" fontFamily="monospace">
            56&apos; HUIJSEN
          </text>
        </g>
      </svg>
    </div>
  );
};

/**
 * SCENE 3: Ruang Kontrol VAR — Konsistensi VAR (San Mames AKTIF vs Elche DIAM)
 */
export const MadridVarScene3Diorama: React.FC = () => {
  const step = useClayStep();
  const blink = step % 2 === 0 ? 1 : 0.45;
  const armWave = Math.sin(step * 1.4) * 12;

  return (
    <div className="relative h-full w-full overflow-hidden bg-[#060A15]">
      <svg viewBox="0 0 1080 1920" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
        <MadridClayDefs id="m3" />
        <rect width="1080" height="1920" fill="#080D1B" />

        <circle cx="290" cy="1050" r="300" fill="url(#m3-redGlow)" opacity="0.32" />
        <circle cx="790" cy="1050" r="300" fill="url(#m3-blueGlow)" opacity="0.25" />

        {/* VAR Control Desk Surface */}
        <rect x="0" y="1290" width="1080" height="630" fill="#1E293B" />
        <rect x="0" y="1290" width="1080" height="16" fill="#475569" />

        {/* Left Monitor: vs BILBAO — VAR AKTIF (Bright Red Card Check) */}
        <g transform="translate(290, 1060)" filter="url(#m3-shadow)">
          <rect x="-215" y="-145" width="430" height="275" rx="30" fill="#0F172A" stroke="#EF4444" strokeWidth="9" />
          <rect x="-185" y="-115" width="370" height="170" rx="16" fill="#1E1B4B" />
          <rect x="-32" y="-88" width="64" height="92" rx="10" fill="#EF4444" stroke="#FFFFFF" strokeWidth="5" opacity={blink} />
          <text x="0" y="34" textAnchor="middle" fill="#86EFAC" fontSize="28" fontWeight="900" fontFamily="monospace">
            VAR AKTIF ✓
          </text>
          <text x="0" y="102" textAnchor="middle" fill="#FFFFFF" fontSize="28" fontWeight="900" fontFamily="monospace">
            vs ATHLETIC BILBAO
          </text>
        </g>

        {/* Right Monitor: vs ELCHE — VAR DIAM (Dimmed / Sleeping Eye) */}
        <g transform="translate(790, 1060)" filter="url(#m3-shadow)">
          <rect x="-215" y="-145" width="430" height="275" rx="30" fill="#0F172A" stroke="#64748B" strokeWidth="9" />
          <rect x="-185" y="-115" width="370" height="170" rx="16" fill="#111827" />
          {/* Closed Eyes / Dimmed 2x Red Cards */}
          <path d="M -90 -42 Q -55 -14 -20 -42" fill="none" stroke="#94A3B8" strokeWidth="9" strokeLinecap="round" />
          <path d="M 20 -42 Q 55 -14 90 -42" fill="none" stroke="#94A3B8" strokeWidth="9" strokeLinecap="round" />
          <text x="0" y="34" textAnchor="middle" fill="#FACC15" fontSize="28" fontWeight="900" fontFamily="monospace">
            2 INSIDEN • DIAM?
          </text>
          <text x="0" y="102" textAnchor="middle" fill="#CBD5E1" fontSize="28" fontWeight="900" fontFamily="monospace">
            vs ELCHE
          </text>
        </g>

        {/* Center Foreground: Skeptical Jose Mourinho Pointing at Both Screens */}
        <ClayMourinho x={540} y={1300} scale={1.18} prefix="m3" skeptical armLift={42 + armWave} />
      </svg>
    </div>
  );
};

/**
 * SCENE 4: Tertinggal 8 Poin dari Barcelona & Lanjut Tantang Arsenal di Liga Champions
 */
export const MadridVarScene4Diorama: React.FC = () => {
  const step = useClayStep();
  const starPulse = 0.72 + Math.sin(step * 1.4) * 0.28;

  return (
    <div className="relative h-full w-full overflow-hidden bg-[#060A15]">
      <svg viewBox="0 0 1080 1920" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
        <MadridClayDefs id="m4" />
        <rect width="1080" height="1920" fill="url(#m4-sky)" />

        <circle cx="540" cy="960" r="420" fill="url(#m4-blueGlow)" opacity="0.34" />
        <rect x="0" y="1290" width="1080" height="630" fill="url(#m4-pitch)" />

        {/* Starry UCL Archway ("NEXT: ARSENAL • EMIRATES • 10 DES") */}
        <g transform="translate(540, 915)" filter="url(#m4-shadow)">
          <rect x="-360" y="-92" width="720" height="176" rx="36" fill="#0F172A" stroke="#38BDF8" strokeWidth="8" />
          <text x="0" y="-22" textAnchor="middle" fill="#93C5FD" fontSize="28" fontWeight="900" fontFamily="monospace">
            ★ LIGA CHAMPIONS • KAMIS 10 DES ★
          </text>
          <text x="0" y="38" textAnchor="middle" fill="#FFFFFF" fontSize="48" fontWeight="900">
            ARSENAL <tspan fill="#FACC15">vs</tspan> REAL MADRID
          </text>
        </g>

        {/* LaLiga Gap Progress Bar (-8 Poin dari Barcelona) */}
        <g transform="translate(540, 1085)" filter="url(#m4-shadow)">
          <rect x="-340" y="-42" width="680" height="84" rx="28" fill="#1E293B" stroke="#FACC15" strokeWidth="6" />
          <text x="0" y="12" textAnchor="middle" fill="#FEF08A" fontSize="30" fontWeight="900" fontFamily="monospace" opacity={starPulse}>
            LALIGA: 37 POIN (-8 DARI BARCELONA)
          </text>
        </g>

        {/* Determined Mourinho & 2 Real Madrid Players Facing Forward */}
        <ClayMourinho x={540} y={1265} scale={1.26} prefix="m4" skeptical={false} armLift={12} />

        {[275, 805].map((px) => (
          <g key={px} transform={`translate(${px}, 1285) scale(1.12)`} filter="url(#m4-shadow)">
            <rect x="-42" y="68" width="84" height="44" rx="16" fill="#F8FAFC" />
            <rect x="-30" y="102" width="24" height="54" rx="11" fill="url(#m4-skin)" />
            <rect x="8" y="102" width="24" height="54" rx="11" fill="url(#m4-skin)" />
            <rect x="-48" y="4" width="96" height="76" rx="28" fill="url(#m4-whiteKit)" />
            <circle cx="20" cy="30" r="9" fill="#FACC15" />
            <circle cx="0" cy="-34" r="40" fill="url(#m4-skin)" />
            <path d="M -40 -42 C -38 -80 38 -80 40 -42 Z" fill="#1E293B" />
            <circle cx="-12" cy="-34" r="5" fill="#09090B" />
            <circle cx="12" cy="-34" r="5" fill="#09090B" />
          </g>
        ))}
      </svg>
    </div>
  );
};
