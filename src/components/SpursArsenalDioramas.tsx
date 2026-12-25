import React from "react";
import { useCurrentFrame } from "remotion";

const useClayStep = () => {
  const frame = useCurrentFrame();
  return Math.floor(frame / 3);
};

const DerbyClayDefs: React.FC<{ id: string }> = ({ id }) => (
  <defs>
    <linearGradient id={`${id}-sky`} x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor="#060A15" />
      <stop offset="48%" stopColor="#121B32" />
      <stop offset="100%" stopColor="#0C1322" />
    </linearGradient>
    <linearGradient id={`${id}-pitch`} x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor="#16A34A" />
      <stop offset="52%" stopColor="#15803D" />
      <stop offset="100%" stopColor="#0B3019" />
    </linearGradient>
    <linearGradient id={`${id}-spurs`} x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor="#FFFFFF" />
      <stop offset="100%" stopColor="#CBD5E1" />
    </linearGradient>
    <linearGradient id={`${id}-arsenal`} x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor="#EF4444" />
      <stop offset="100%" stopColor="#991B1B" />
    </linearGradient>
    <radialGradient id={`${id}-skin`} cx="35%" cy="30%" r="65%">
      <stop offset="0%" stopColor="#F9CEA8" />
      <stop offset="65%" stopColor="#DCA074" />
      <stop offset="100%" stopColor="#A66A45" />
    </radialGradient>
    <radialGradient id={`${id}-skinDark`} cx="35%" cy="30%" r="65%">
      <stop offset="0%" stopColor="#A66E4E" />
      <stop offset="65%" stopColor="#7C4D34" />
      <stop offset="100%" stopColor="#4A2B1B" />
    </radialGradient>
    <radialGradient id={`${id}-warmGlow`} cx="50%" cy="50%" r="50%">
      <stop offset="0%" stopColor="#FEF08A" stopOpacity="0.95" />
      <stop offset="48%" stopColor="#F59E0B" stopOpacity="0.35" />
      <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
    </radialGradient>
    <radialGradient id={`${id}-navyGlow`} cx="50%" cy="50%" r="50%">
      <stop offset="0%" stopColor="#93C5FD" stopOpacity="0.85" />
      <stop offset="50%" stopColor="#2563EB" stopOpacity="0.32" />
      <stop offset="100%" stopColor="#2563EB" stopOpacity="0" />
    </radialGradient>
    <radialGradient id={`${id}-redGlow`} cx="50%" cy="50%" r="50%">
      <stop offset="0%" stopColor="#FCA5A5" stopOpacity="0.85" />
      <stop offset="50%" stopColor="#DC2626" stopOpacity="0.35" />
      <stop offset="100%" stopColor="#DC2626" stopOpacity="0" />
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

const ClayCoach: React.FC<{
  x: number;
  y: number;
  scale?: number;
  coatColor: string;
  hairColor: string;
  beard?: boolean;
  prefix: string;
  armLiftLeft?: number;
  armLiftRight?: number;
}> = ({
  x,
  y,
  scale = 1,
  coatColor,
  hairColor,
  beard = true,
  prefix,
  armLiftLeft = 0,
  armLiftRight = 0,
}) => (
  <g transform={`translate(${x}, ${y}) scale(${scale})`} filter={`url(#${prefix}-shadow)`}>
    {/* Trousers & Shoes */}
    <rect x="-34" y="128" width="28" height="66" rx="13" fill="#0F172A" />
    <rect x="6" y="128" width="28" height="66" rx="13" fill="#0F172A" />
    <ellipse cx="-20" cy="194" rx="20" ry="11" fill="#18181B" />
    <ellipse cx="20" cy="194" rx="20" ry="11" fill="#18181B" />
    {/* Tailored Coach Jacket */}
    <rect x="-56" y="12" width="112" height="128" rx="38" fill={coatColor} />
    <polygon points="-20,14 0,68 20,14" fill="#F8FAFC" />
    {/* Arms */}
    <g transform={`translate(-52, 34) rotate(${12 + armLiftLeft})`}>
      <rect x="-18" y="0" width="32" height="84" rx="16" fill={coatColor} />
      <circle cx="-2" cy="84" r="15" fill={`url(#${prefix}-skin)`} />
    </g>
    <g transform={`translate(52, 34) rotate(${-12 - armLiftRight})`}>
      <rect x="-14" y="0" width="32" height="84" rx="16" fill={coatColor} />
      <circle cx="2" cy="84" r="15" fill={`url(#${prefix}-skin)`} />
    </g>
    {/* Head */}
    <circle cx="0" cy="-34" r="46" fill={`url(#${prefix}-skin)`} />
    {/* Sculpted Hair */}
    <path d="M -46 -42 C -46 -90 46 -90 46 -42 C 26 -62 -26 -62 -46 -42 Z" fill={hairColor} />
    {/* Subtle Stubble / Beard */}
    {beard ? (
      <path d="M -36 -18 C -30 12 30 12 36 -18 C 22 -4 -22 -4 -36 -18 Z" fill={hairColor} opacity="0.48" />
    ) : null}
    {/* Eyes & Smile */}
    <circle cx="-15" cy="-36" r="5.5" fill="#0F172A" />
    <circle cx="15" cy="-36" r="5.5" fill="#0F172A" />
    <circle cx="-13" cy="-38" r="2" fill="#FFFFFF" />
    <circle cx="17" cy="-38" r="2" fill="#FFFFFF" />
    <path d="M -12 -14 Q 0 -6 12 -14" fill="none" stroke="#450A0A" strokeWidth="4.5" strokeLinecap="round" />
  </g>
);

const ClayBall: React.FC<{ x: number; y: number; r?: number }> = ({ x, y, r = 28 }) => (
  <g transform={`translate(${x}, ${y})`}>
    <circle cx="0" cy="0" r={r} fill="#FFFFFF" stroke="#0F172A" strokeWidth="5" />
    <polygon
      points={`0,${-r * 0.45} ${r * 0.42},${-r * 0.14} ${r * 0.26},${r * 0.36} ${-r * 0.26},${r * 0.36} ${-r * 0.42},${-r * 0.14}`}
      fill="#0F172A"
    />
  </g>
);

/**
 * SCENE 1: Hook — Putus Kutukan 5 Kekalahan Beruntun! Tottenham 1-1 Arsenal
 */
export const SpursArsenalScene1Diorama: React.FC = () => {
  const step = useClayStep();
  const pulse = 0.8 + Math.sin(step * 1.4) * 0.2;
  const sparkY = Math.sin(step * 1.6) * 8;

  return (
    <div className="relative h-full w-full overflow-hidden bg-[#060A15]">
      <svg viewBox="0 0 1080 1920" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
        <DerbyClayDefs id="d1" />
        <rect width="1080" height="1920" fill="url(#d1-sky)" />

        {/* Split Derby Atmosphere Glow: Navy Spurs (Left) vs Red Arsenal (Right) */}
        <circle cx="240" cy="1000" r="360" fill="url(#d1-navyGlow)" opacity="0.45" />
        <circle cx="840" cy="1000" r="360" fill="url(#d1-redGlow)" opacity="0.45" />

        {/* Floodlight Beams */}
        <polygon points="150,590 480,1150 20,1150" fill="#FEF08A" opacity="0.08" />
        <polygon points="930,590 1060,1150 600,1150" fill="#FEF08A" opacity="0.08" />

        {/* Stadium Stands Split */}
        <rect x="0" y="760" width="540" height="320" fill="#172554" opacity="0.85" />
        <rect x="540" y="760" width="540" height="320" fill="#7F1D1D" opacity="0.85" />

        {/* Floodlights */}
        <rect x="95" y="565" width="120" height="52" rx="14" fill="#FEF08A" />
        <rect x="865" y="565" width="120" height="52" rx="14" fill="#FEF08A" />

        {/* Green Pitch */}
        <rect x="0" y="1065" width="1080" height="855" fill="url(#d1-pitch)" />
        <line x1="540" y1="1065" x2="540" y2="1540" stroke="#F8FAFC" strokeWidth="8" opacity="0.65" />
        <circle cx="540" cy="1265" r="120" fill="none" stroke="#F8FAFC" strokeWidth="8" opacity="0.55" />

        {/* Glowing Derby Scoreboard: TOT 1 - 1 ARS */}
        <g transform="translate(540, 815)" filter="url(#d1-shadow)">
          <rect x="-335" y="-82" width="670" height="164" rx="34" fill="#0F172A" stroke="#FACC15" strokeWidth="8" />
          <text x="-220" y="18" textAnchor="middle" fill="#FFFFFF" fontSize="50" fontWeight="900">
            TOT
          </text>
          <text x="0" y="24" textAnchor="middle" fill="#FACC15" fontSize="72" fontWeight="900" fontFamily="monospace">
            1 - 1
          </text>
          <text x="220" y="18" textAnchor="middle" fill="#EF4444" fontSize="50" fontWeight="900">
            ARS
          </text>
        </g>

        {/* Broken Curse Pill */}
        <g transform={`translate(540, ${975 + sparkY * 0.5})`} filter="url(#d1-shadow)">
          <rect x="-245" y="-36" width="490" height="72" rx="28" fill="#1E3A8A" stroke="#93C5FD" strokeWidth="6" opacity={pulse} />
          <text x="0" y="11" textAnchor="middle" fill="#FEF08A" fontSize="30" fontWeight="900" fontFamily="monospace">
            PUTUS 5x KALAH BERUNTUN!
          </text>
        </g>

        {/* Clay Managers Facing on Touchline: De Zerbi (Left) & Arteta (Right) */}
        <ClayCoach x={315} y={1225} scale={1.26} coatColor="#1E3A8A" hairColor="#3F3F46" prefix="d1" armLiftRight={42} />
        <ClayCoach x={765} y={1225} scale={1.26} coatColor="#18181B" hairColor="#1C1917" prefix="d1" armLiftLeft={42} />

        {/* Clay Football at Center */}
        <g filter="url(#d1-shadow)">
          <ClayBall x={540} y={1390} r={34} />
        </g>
      </svg>
    </div>
  );
};

/**
 * SCENE 2: Jalannya Laga 1-1 — Voli Mohammed Kudus (34') vs Sundulan Gabriel Magalhaes (74')
 */
export const SpursArsenalScene2Diorama: React.FC = () => {
  const step = useClayStep();
  const ballFlight = (step % 6) * 20;
  const leap = Math.abs(Math.sin(step * 1.4)) * 22;

  return (
    <div className="relative h-full w-full overflow-hidden bg-[#060A15]">
      <svg viewBox="0 0 1080 1920" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
        <DerbyClayDefs id="d2" />
        <rect width="1080" height="1920" fill="url(#d2-sky)" />

        {/* Stadium Stands */}
        <rect x="0" y="790" width="1080" height="270" fill="#1E293B" />
        <rect x="0" y="1050" width="1080" height="870" fill="url(#d2-pitch)" />
        <rect x="110" y="1065" width="860" height="260" fill="none" stroke="#F8FAFC" strokeWidth="8" opacity="0.6" />

        {/* Center White Goal Net */}
        <g transform="translate(540, 1055)" filter="url(#d2-shadow)">
          <rect x="-210" y="-135" width="420" height="150" rx="14" fill="#FFFFFF" opacity="0.16" stroke="#FFFFFF" strokeWidth="14" />
          {[-140, -70, 0, 70, 140].map((gx) => (
            <line key={gx} x1={gx} y1="-135" x2={gx} y2="15" stroke="#FFFFFF" strokeWidth="3" opacity="0.4" />
          ))}
        </g>

        {/* Left: Spurs Mohammed Kudus (White Jersey) Volley Strike 34' */}
        <g transform="translate(275, 920)" filter="url(#d2-shadow)">
          <rect x="-125" y="-34" width="250" height="64" rx="22" fill="#FFFFFF" stroke="#1E3A8A" strokeWidth="6" />
          <text x="0" y="10" textAnchor="middle" fill="#0F172A" fontSize="28" fontWeight="900" fontFamily="monospace">
            34&apos; KUDUS
          </text>
        </g>
        <g transform="translate(265, 1245) rotate(-14) scale(1.18)" filter="url(#d2-shadow)">
          {/* Shorts & Kicking Leg */}
          <rect x="-42" y="68" width="84" height="44" rx="16" fill="#1E3A8A" />
          <rect x="-32" y="102" width="24" height="58" rx="11" fill="url(#d2-skinDark)" />
          <rect x="18" y="84" width="68" height="26" rx="12" fill="url(#d2-skinDark)" transform="rotate(-24 18 84)" />
          {/* Spurs White Jersey */}
          <rect x="-48" y="4" width="96" height="76" rx="28" fill="url(#d2-spurs)" />
          <path d="M -44 26 L -78 -10" stroke="#F8FAFC" strokeWidth="22" strokeLinecap="round" />
          <path d="M 44 26 L 76 -6" stroke="#F8FAFC" strokeWidth="22" strokeLinecap="round" />
          <circle cx="0" cy="-34" r="40" fill="url(#d2-skinDark)" />
          <path d="M -40 -42 C -38 -82 38 -82 40 -42 Z" fill="#18181B" />
          <circle cx="-12" cy="-34" r="5" fill="#09090B" />
          <circle cx="12" cy="-34" r="5" fill="#09090B" />
        </g>
        {/* Golden Volley Arc */}
        <path d="M 370 1240 Q 450 1120 515 1030" fill="none" stroke="#FACC15" strokeWidth="8" strokeDasharray="16 12" strokeLinecap="round" />
        <ClayBall x={410 + ballFlight * 0.75} y={1180 - ballFlight * 0.95} r={24} />

        {/* Right: Arsenal Gabriel Magalhaes (Red Jersey) Towering Header 74' */}
        <g transform="translate(805, 920)" filter="url(#d2-shadow)">
          <rect x="-135" y="-34" width="270" height="64" rx="22" fill="#DC2626" stroke="#FEF08A" strokeWidth="6" />
          <text x="0" y="10" textAnchor="middle" fill="#FFFFFF" fontSize="28" fontWeight="900" fontFamily="monospace">
            74&apos; GABRIEL
          </text>
        </g>
        <g transform={`translate(815, ${1220 - leap}) scale(1.18)`} filter="url(#d2-shadow)">
          <rect x="-42" y="68" width="84" height="44" rx="16" fill="#F8FAFC" />
          <rect x="-30" y="102" width="24" height="58" rx="11" fill="url(#d2-skin)" />
          <rect x="8" y="102" width="24" height="58" rx="11" fill="url(#d2-skin)" />
          {/* Arsenal Red Jersey with White Sleeves */}
          <rect x="-48" y="4" width="96" height="76" rx="28" fill="url(#d2-arsenal)" />
          <path d="M -46 24 L -78 -16" stroke="#FFFFFF" strokeWidth="22" strokeLinecap="round" />
          <path d="M 46 24 L 78 -16" stroke="#FFFFFF" strokeWidth="22" strokeLinecap="round" />
          <circle cx="0" cy="-34" r="40" fill="url(#d2-skin)" />
          <path d="M -40 -42 C -38 -80 38 -80 40 -42 Z" fill="#1C1917" />
          <circle cx="-12" cy="-34" r="5" fill="#09090B" />
          <circle cx="12" cy="-34" r="5" fill="#09090B" />
        </g>
        {/* Header Impact Ball */}
        <g transform={`translate(730, ${1140 - leap})`} filter="url(#d2-glow)">
          <ClayBall x={0} y={0} r={24} />
        </g>
      </svg>
    </div>
  );
};

/**
 * SCENE 3: Membangun Mentalitas Baru Tottenham — Belanja £400 Juta & 10 Pemain Baru
 */
export const SpursArsenalScene3Diorama: React.FC = () => {
  const step = useClayStep();
  const glowPulse = 0.78 + Math.sin(step * 1.4) * 0.22;
  const armWave = Math.sin(step * 1.5) * 14;

  // 10 united squad magnet positions in 4-3-3 tactical layout on board
  const magnets = [
    [-160, 45], [-55, 55], [55, 55], [160, 45],
    [-110, -20], [0, -10], [110, -20],
    [-130, -82], [0, -95], [130, -82],
  ];

  return (
    <div className="relative h-full w-full overflow-hidden bg-[#060A15]">
      <svg viewBox="0 0 1080 1920" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
        <DerbyClayDefs id="d3" />
        <rect width="1080" height="1920" fill="url(#d3-sky)" />

        <circle cx="540" cy="1050" r="410" fill="url(#d3-navyGlow)" opacity="0.38" />
        <rect x="0" y="1325" width="1080" height="595" fill="#0F172A" />
        <rect x="0" y="1325" width="1080" height="14" fill="#3B82F6" opacity="0.35" />

        {/* Glowing Tactical Pitch Board with 10 New Players United */}
        <g transform="translate(650, 1080)" filter="url(#d3-shadow)">
          <rect x="-285" y="-175" width="570" height="340" rx="34" fill="#0B3019" stroke="#F8FAFC" strokeWidth="10" />
          <line x1="-260" y1="0" x2="260" y2="0" stroke="#F8FAFC" strokeWidth="4" opacity="0.4" />
          <circle cx="0" cy="0" r="58" fill="none" stroke="#F8FAFC" strokeWidth="4" opacity="0.4" />
          {/* Golden connecting mentality threads */}
          <polyline
            points="-160,45 -55,55 55,55 160,45 110,-20 0,-10 -110,-20 -130,-82 0,-95 130,-82"
            fill="none"
            stroke="#FACC15"
            strokeWidth="5"
            strokeDasharray="10 8"
            opacity={glowPulse}
          />
          {magnets.map(([mx, my], idx) => (
            <g key={idx} transform={`translate(${mx}, ${my})`}>
              <circle cx="0" cy="0" r="20" fill="#FFFFFF" stroke="#1E3A8A" strokeWidth="6" />
              <circle cx="0" cy="0" r="7" fill="#FACC15" />
            </g>
          ))}
          <rect x="-205" y="102" width="410" height="46" rx="18" fill="#1E3A8A" />
          <text x="0" y="133" textAnchor="middle" fill="#FEF08A" fontSize="23" fontWeight="900" fontFamily="monospace">
            10 PEMAIN BARU • KOLEKTIF
          </text>
        </g>

        {/* Golden £400M Sculpted Clay Badge Floating Top-Left */}
        <g transform="translate(245, 975)" filter="url(#d3-shadow)">
          <circle cx="0" cy="0" r="96" fill="#FACC15" stroke="#FEF08A" strokeWidth="10" />
          <circle cx="0" cy="0" r="76" fill="#B45309" />
          <text x="0" y="-4" textAnchor="middle" fill="#FEF08A" fontSize="42" fontWeight="900" fontFamily="monospace">
            £400M
          </text>
          <text x="0" y="32" textAnchor="middle" fill="#FFFFFF" fontSize="22" fontWeight="800" fontFamily="monospace">
            REBUILD
          </text>
        </g>

        {/* Coach Roberto De Zerbi Pointing at Tactical Board */}
        <ClayCoach
          x={245}
          y={1235}
          scale={1.24}
          coatColor="#1E3A8A"
          hairColor="#3F3F46"
          prefix="d3"
          armLiftRight={70 + armWave}
        />
      </svg>
    </div>
  );
};

/**
 * SCENE 4: Permintaan Maaf De Zerbi ke Sahabatnya Mikel Arteta di Depan Bangku Cadangan Arsenal
 */
export const SpursArsenalScene4Diorama: React.FC = () => {
  const step = useClayStep();
  const bubbleBob = Math.sin(step * 1.2) * 10;
  const wave = Math.sin(step * 1.6) * 12;

  return (
    <div className="relative h-full w-full overflow-hidden bg-[#060A15]">
      <svg viewBox="0 0 1080 1920" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
        <DerbyClayDefs id="d4" />
        <rect width="1080" height="1920" fill="url(#d4-sky)" />

        <circle cx="540" cy="1060" r="420" fill="url(#d4-warmGlow)" opacity="0.24" />
        <rect x="0" y="1285" width="1080" height="635" fill="url(#d4-pitch)" />
        <line x1="0" y1="1295" x2="1080" y2="1295" stroke="#F8FAFC" strokeWidth="8" opacity="0.7" />

        {/* Arsenal Dugout Bench Backdrop on Right */}
        <g transform="translate(765, 1140)" filter="url(#d4-shadow)">
          <rect x="-215" y="-125" width="430" height="235" rx="28" fill="#450A0A" stroke="#EF4444" strokeWidth="8" />
          <rect x="-185" y="-95" width="370" height="58" rx="14" fill="#991B1B" />
          <text x="0" y="-56" textAnchor="middle" fill="#FEF2F2" fontSize="28" fontWeight="900" fontFamily="monospace">
            BANGKU ARSENAL
          </text>
          {/* Dugout Seats */}
          {[-115, 0, 115].map((sx) => (
            <rect key={sx} x={sx - 44} y="-12" width="88" height="104" rx="18" fill="#18181B" stroke="#DC2626" strokeWidth="5" />
          ))}
        </g>

        {/* Warm Apology Speech Bubble */}
        <g transform={`translate(470, ${850 + bubbleBob})`} filter="url(#d4-shadow)">
          <rect x="-285" y="-68" width="570" height="128" rx="38" fill="#0F172A" stroke="#FACC15" strokeWidth="8" />
          <polygon points="-40,60 -12,96 24,60" fill="#FACC15" />
          <text x="0" y="12" textAnchor="middle" fill="#FEF08A" fontSize="36" fontWeight="900" fontFamily="monospace">
            MAAF, SAHABAT! 🤝
          </text>
        </g>

        {/* De Zerbi (Left) Stepping Over with Apologetic Raised Hand */}
        <ClayCoach
          x={365}
          y={1210}
          scale={1.3}
          coatColor="#1E3A8A"
          hairColor="#3F3F46"
          prefix="d4"
          armLiftRight={68 + wave}
        />

        {/* Mikel Arteta (Right) Standing by Arsenal Dugout Accepting Peacefully */}
        <ClayCoach
          x={725}
          y={1210}
          scale={1.3}
          coatColor="#18181B"
          hairColor="#1C1917"
          prefix="d4"
          armLiftLeft={52 - wave * 0.5}
        />
      </svg>
    </div>
  );
};
