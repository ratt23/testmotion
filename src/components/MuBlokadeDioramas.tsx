import React from "react";
import { useCurrentFrame } from "remotion";

const useClayStep = () => {
  const frame = useCurrentFrame();
  return Math.floor(frame / 3);
};

/** Shared SVG defs for handcrafted plasticine / 3D clay lighting & texture */
const ClayDefs: React.FC<{ idPrefix: string }> = ({ idPrefix }) => (
  <defs>
    <linearGradient id={`${idPrefix}-sky`} x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor="#070B16" />
      <stop offset="48%" stopColor="#131E36" />
      <stop offset="100%" stopColor="#1A1F2E" />
    </linearGradient>
    <linearGradient id={`${idPrefix}-busRed`} x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor="#EF4444" />
      <stop offset="55%" stopColor="#B91C1C" />
      <stop offset="100%" stopColor="#7F1D1D" />
    </linearGradient>
    <linearGradient id={`${idPrefix}-brick`} x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stopColor="#9A4B33" />
      <stop offset="100%" stopColor="#5C2819" />
    </linearGradient>
    <radialGradient id={`${idPrefix}-skin`} cx="35%" cy="30%" r="65%">
      <stop offset="0%" stopColor="#F8C8A0" />
      <stop offset="65%" stopColor="#DF9F73" />
      <stop offset="100%" stopColor="#A66B46" />
    </radialGradient>
    <radialGradient id={`${idPrefix}-warmGlow`} cx="50%" cy="50%" r="50%">
      <stop offset="0%" stopColor="#FDE68A" stopOpacity="0.95" />
      <stop offset="45%" stopColor="#F59E0B" stopOpacity="0.4" />
      <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
    </radialGradient>
    <radialGradient id={`${idPrefix}-blueGlow`} cx="50%" cy="50%" r="50%">
      <stop offset="0%" stopColor="#60A5FA" stopOpacity="0.95" />
      <stop offset="45%" stopColor="#2563EB" stopOpacity="0.42" />
      <stop offset="100%" stopColor="#2563EB" stopOpacity="0" />
    </radialGradient>
    <radialGradient id={`${idPrefix}-redGlow`} cx="50%" cy="50%" r="50%">
      <stop offset="0%" stopColor="#FCA5A5" stopOpacity="0.95" />
      <stop offset="45%" stopColor="#DC2626" stopOpacity="0.45" />
      <stop offset="100%" stopColor="#DC2626" stopOpacity="0" />
    </radialGradient>
    <linearGradient id={`${idPrefix}-asphalt`} x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor="#1F2430" />
      <stop offset="100%" stopColor="#090C12" />
    </linearGradient>
    <linearGradient id={`${idPrefix}-grass`} x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor="#15803D" />
      <stop offset="55%" stopColor="#166534" />
      <stop offset="100%" stopColor="#0B2E18" />
    </linearGradient>
    <filter id={`${idPrefix}-clayShadow`} x="-20%" y="-20%" width="140%" height="140%">
      <feDropShadow dx="0" dy="14" stdDeviation="12" floodColor="#000000" floodOpacity="0.55" />
    </filter>
    <filter id={`${idPrefix}-softBlur`} x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="16" />
    </filter>
  </defs>
);

const ClaySupporter: React.FC<{
  x: number;
  y: number;
  scale?: number;
  coatColor: string;
  hairColor?: string;
  armLift?: number;
  prefix: string;
  angry?: boolean;
}> = ({
  x,
  y,
  scale = 1,
  coatColor,
  hairColor = "#2A1F1A",
  armLift = 0,
  prefix,
  angry = true,
}) => (
  <g transform={`translate(${x}, ${y}) scale(${scale})`} filter={`url(#${prefix}-clayShadow)`}>
    {/* Boots */}
    <ellipse cx="-24" cy="182" rx="22" ry="13" fill="#18181B" />
    <ellipse cx="24" cy="182" rx="22" ry="13" fill="#18181B" />
    {/* Legs */}
    <rect x="-38" y="112" width="30" height="72" rx="14" fill="#1E293B" />
    <rect x="8" y="112" width="30" height="72" rx="14" fill="#1E293B" />
    {/* Parka Body */}
    <rect x="-54" y="10" width="108" height="118" rx="38" fill={coatColor} />
    <rect x="-44" y="18" width="28" height="76" rx="14" fill="#FFFFFF" opacity="0.1" />
    {/* Arms */}
    <g transform={`translate(-50, 32) rotate(${-18 - armLift})`}>
      <rect x="-18" y="0" width="32" height="84" rx="16" fill={coatColor} />
      <circle cx="-2" cy="84" r="16" fill={`url(#${prefix}-skin)`} />
    </g>
    <g transform={`translate(50, 32) rotate(${18 + armLift})`}>
      <rect x="-14" y="0" width="32" height="84" rx="16" fill={coatColor} />
      <circle cx="2" cy="84" r="16" fill={`url(#${prefix}-skin)`} />
    </g>
    {/* Red MU Scarf */}
    <rect x="-48" y="2" width="96" height="28" rx="14" fill="#DC2626" />
    <rect x="-38" y="7" width="76" height="6" rx="3" fill="#FFFFFF" opacity="0.22" />
    <rect x="14" y="18" width="24" height="64" rx="10" fill="#B91C1C" />
    <rect x="14" y="64" width="24" height="8" fill="#F8FAFC" opacity="0.85" />
    {/* Head */}
    <circle cx="0" cy="-34" r="46" fill={`url(#${prefix}-skin)`} />
    {/* Hair / Beanie */}
    <path d="M -46 -42 C -46 -86 46 -86 46 -42 C 28 -58 -28 -58 -46 -42 Z" fill={hairColor} />
    {/* Eyes & Expression */}
    <circle cx="-15" cy="-34" r="6" fill="#18181B" />
    <circle cx="15" cy="-34" r="6" fill="#18181B" />
    <circle cx="-13" cy="-36" r="2" fill="#FFFFFF" />
    <circle cx="17" cy="-36" r="2" fill="#FFFFFF" />
    {angry ? (
      <>
        <line x1="-26" y1="-48" x2="-7" y2="-42" stroke="#18181B" strokeWidth="5" strokeLinecap="round" />
        <line x1="26" y1="-48" x2="7" y2="-42" stroke="#18181B" strokeWidth="5" strokeLinecap="round" />
        <ellipse cx="0" cy="-12" rx="13" ry="9" fill="#450A0A" />
      </>
    ) : (
      <>
        <path d="M -25 -46 Q -15 -54 -6 -45" fill="none" stroke="#18181B" strokeWidth="4.5" strokeLinecap="round" />
        <path d="M 6 -45 Q 15 -54 25 -46" fill="none" stroke="#18181B" strokeWidth="4.5" strokeLinecap="round" />
        <path d="M -14 -12 Q 0 -22 14 -12" fill="none" stroke="#450A0A" strokeWidth="5" strokeLinecap="round" />
      </>
    )}
  </g>
);

/**
 * SCENE 1: Bus MU Diblokade 3 Jam di Gerbang Carrington (Status Siaga Keamanan)
 */
export const MuBlokadeScene1Diorama: React.FC = () => {
  const step = useClayStep();
  const sirenRed = step % 2 === 0 ? 1 : 0.25;
  const sirenBlue = step % 2 === 1 ? 1 : 0.25;
  const armWave = Math.sin(step * 1.4) * 20;
  const signTilt = Math.sin(step * 1.2) * 5;
  const busIdleY = Math.sin(step * 2.1) * 2.5;

  return (
    <div className="relative h-full w-full overflow-hidden bg-[#070B16]">
      <svg viewBox="0 0 1080 1920" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
        <ClayDefs idPrefix="s1" />

        {/* Sky */}
        <rect width="1080" height="1920" fill="url(#s1-sky)" />

        {/* Sculpted Clay Clouds */}
        <g opacity="0.55">
          <ellipse cx="220" cy="480" rx="180" ry="62" fill="#1E293B" />
          <ellipse cx="340" cy="460" rx="130" ry="52" fill="#273549" />
          <ellipse cx="830" cy="520" rx="190" ry="65" fill="#1E293B" />
          <ellipse cx="720" cy="500" rx="120" ry="48" fill="#273549" />
        </g>

        {/* Distant Carrington Training Complex Silhouette */}
        <rect x="60" y="760" width="960" height="250" rx="22" fill="#111827" />
        <rect x="130" y="810" width="120" height="58" rx="8" fill="#FDE68A" opacity="0.22" />
        <rect x="290" y="810" width="120" height="58" rx="8" fill="#FDE68A" opacity="0.16" />
        <rect x="670" y="810" width="120" height="58" rx="8" fill="#FDE68A" opacity="0.24" />
        <rect x="830" y="810" width="110" height="58" rx="8" fill="#FDE68A" opacity="0.18" />

        {/* Carrington Brick Pillars & Iron Gate */}
        <rect x="52" y="690" width="118" height="450" rx="14" fill="url(#s1-brick)" filter="url(#s1-clayShadow)" />
        <rect x="910" y="690" width="118" height="450" rx="14" fill="url(#s1-brick)" filter="url(#s1-clayShadow)" />
        {/* Gate Arch */}
        <path d="M 160 760 Q 540 650 920 760" fill="none" stroke="#334155" strokeWidth="18" />
        {[220, 300, 380, 460, 540, 620, 700, 780, 860].map((gx) => (
          <line key={gx} x1={gx} y1="735" x2={gx} y2="1120" stroke="#1E293B" strokeWidth="10" />
        ))}

        {/* Flashing Security Beacons on Gate Pillars */}
        <circle cx="111" cy="672" r="24" fill="#EF4444" opacity={sirenRed} />
        <circle cx="111" cy="672" r="140" fill="url(#s1-redGlow)" opacity={sirenRed * 0.9} />
        <circle cx="969" cy="672" r="24" fill="#3B82F6" opacity={sirenBlue} />
        <circle cx="969" cy="672" r="140" fill="url(#s1-blueGlow)" opacity={sirenBlue * 0.9} />

        {/* Wet British Asphalt Road */}
        <rect x="0" y="1110" width="1080" height="810" fill="url(#s1-asphalt)" />
        <ellipse cx="540" cy="1270" rx="460" ry="70" fill="#F59E0B" opacity="0.12" filter="url(#s1-softBlur)" />
        <ellipse cx="320" cy="1460" rx="220" ry="30" fill="#DC2626" opacity={0.18 * sirenRed} filter="url(#s1-softBlur)" />
        <ellipse cx="780" cy="1480" rx="220" ry="30" fill="#2563EB" opacity={0.18 * sirenBlue} filter="url(#s1-softBlur)" />

        {/* Miniature 3D Clay Manchester United Team Coach Bus */}
        <g transform={`translate(540, ${985 + busIdleY})`} filter="url(#s1-clayShadow)">
          {/* Wheels */}
          <rect x="-285" y="115" width="76" height="68" rx="24" fill="#09090B" />
          <rect x="209" y="115" width="76" height="68" rx="24" fill="#09090B" />
          {/* Main Red Clay Bus Body */}
          <rect x="-310" y="-175" width="620" height="315" rx="54" fill="url(#s1-busRed)" />
          {/* Glossy Clay Roof Highlight */}
          <rect x="-270" y="-160" width="540" height="24" rx="12" fill="#FCA5A5" opacity="0.35" />
          {/* Dark Windshield */}
          <rect x="-272" y="-122" width="544" height="145" rx="28" fill="#0F172A" stroke="#1E293B" strokeWidth="8" />
          {/* Reflection Glare on Windshield */}
          <polygon points="-240,-112 -140,-112 -195,12 -260,12" fill="#FFFFFF" opacity="0.1" />
          <polygon points="80,-112 145,-112 90,12 30,12" fill="#FFFFFF" opacity="0.08" />
          {/* Tiny Driver Silhouette Inside */}
          <circle cx="155" cy="-35" r="24" fill="#334155" />
          <rect x="125" y="-10" width="60" height="32" rx="14" fill="#1E293B" />
          {/* Gold Accent Crest Emblem (abstract clay shield, no text) */}
          <polygon points="0,42 30,54 22,88 0,100 -22,88 -30,54" fill="#FACC15" stroke="#FEF08A" strokeWidth="4" />
          <circle cx="0" cy="69" r="11" fill="#DC2626" />
          {/* Bumper */}
          <rect x="-305" y="102" width="610" height="38" rx="18" fill="#18181B" />
          {/* Glowing Headlights */}
          <rect x="-265" y="52" width="76" height="34" rx="14" fill="#FEF08A" />
          <rect x="189" y="52" width="76" height="34" rx="14" fill="#FEF08A" />
          <circle cx="-227" cy="69" r="115" fill="url(#s1-warmGlow)" opacity="0.7" />
          <circle cx="227" cy="69" r="115" fill="url(#s1-warmGlow)" opacity="0.7" />
          {/* Side Mirrors */}
          <rect x="-346" y="-80" width="28" height="72" rx="12" fill="#18181B" />
          <rect x="318" y="-80" width="28" height="72" rx="12" fill="#18181B" />
        </g>

        {/* Crowd of Clay Supporters Blocking the Bus */}
        <g transform={`translate(215, 1140) rotate(${signTilt})`}>
          <rect x="-6" y="-160" width="12" height="190" rx="6" fill="#78350F" />
          <rect x="-92" y="-215" width="184" height="92" rx="16" fill="#FEF3C7" stroke="#DC2626" strokeWidth="8" />
          <line x1="-60" y1="-182" x2="60" y2="-182" stroke="#DC2626" strokeWidth="10" strokeLinecap="round" />
          <line x1="-45" y1="-154" x2="45" y2="-154" stroke="#1E293B" strokeWidth="8" strokeLinecap="round" />
        </g>

        <g transform={`translate(865, 1140) rotate(${-signTilt})`}>
          <rect x="-6" y="-160" width="12" height="190" rx="6" fill="#78350F" />
          <rect x="-92" y="-215" width="184" height="92" rx="16" fill="#FEE2E2" stroke="#991B1B" strokeWidth="8" />
          <line x1="-58" y1="-182" x2="58" y2="-182" stroke="#991B1B" strokeWidth="10" strokeLinecap="round" />
          <line x1="-40" y1="-154" x2="40" y2="-154" stroke="#1E293B" strokeWidth="8" strokeLinecap="round" />
        </g>

        <ClaySupporter x={195} y={1185} scale={1.12} coatColor="#334155" armLift={32 + armWave * 0.6} prefix="s1" />
        <ClaySupporter x={395} y={1210} scale={1.2} coatColor="#1E293B" hairColor="#78350F" armLift={42 - armWave * 0.6} prefix="s1" />
        <ClaySupporter x={655} y={1208} scale={1.2} coatColor="#27272A" hairColor="#1C1917" armLift={36 + armWave * 0.6} prefix="s1" />
        <ClaySupporter x={875} y={1185} scale={1.12} coatColor="#374151" hairColor="#92400E" armLift={30 - armWave * 0.6} prefix="s1" />
      </svg>
    </div>
  );
};

/**
 * SCENE 2: Kekecewaan Suporter Musim 2026-2027 Jelang MU vs Coventry City (5 Desember)
 */
export const MuBlokadeScene2Diorama: React.FC = () => {
  const step = useClayStep();
  const rainOffset = (step % 6) * 45;
  const headShake = Math.sin(step * 1.5) * 4;
  const pulse = 0.78 + Math.sin(step * 1.1) * 0.22;

  return (
    <div className="relative h-full w-full overflow-hidden bg-[#070B16]">
      <svg viewBox="0 0 1080 1920" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
        <ClayDefs idPrefix="s2" />
        <rect width="1080" height="1920" fill="url(#s2-sky)" />

        {/* Overcast December Storm Clouds */}
        <g opacity="0.68">
          <ellipse cx="260" cy="520" rx="220" ry="74" fill="#1E293B" />
          <ellipse cx="560" cy="495" rx="240" ry="82" fill="#253146" />
          <ellipse cx="860" cy="530" rx="210" ry="72" fill="#1E293B" />
        </g>

        {/* Stadium Floodlight Beams */}
        <polygon points="180,680 420,1040 50,1040" fill="#FDE68A" opacity="0.09" />
        <polygon points="900,680 1030,1040 660,1040" fill="#FDE68A" opacity="0.09" />

        {/* Distant Red Stadium Facade (Old Trafford silhouette) */}
        <g filter="url(#s2-clayShadow)">
          <rect x="95" y="790" width="890" height="320" rx="34" fill="#7F1D1D" />
          <rect x="135" y="755" width="810" height="48" rx="18" fill="#E2E8F0" />
          {/* Stadium Glass Windows */}
          {[165, 295, 425, 555, 685, 815].map((wx) => (
            <rect key={wx} x={wx} y="835" width="96" height="115" rx="14" fill="#0F172A" opacity="0.82" />
          ))}
          {/* Glowing Red Stadium Trim */}
          <rect x="140" y="975" width="800" height="22" rx="11" fill="#EF4444" opacity={pulse} />
        </g>

        {/* Floodlight Towers */}
        <rect x="168" y="640" width="22" height="135" rx="8" fill="#475569" />
        <rect x="135" y="618" width="88" height="44" rx="12" fill="#FEF08A" />
        <circle cx="179" cy="640" r="95" fill="url(#s2-warmGlow)" opacity="0.55" />

        <rect x="890" y="640" width="22" height="135" rx="8" fill="#475569" />
        <rect x="857" y="618" width="88" height="44" rx="12" fill="#FEF08A" />
        <circle cx="901" cy="640" r="95" fill="url(#s2-warmGlow)" opacity="0.55" />

        {/* Concourse Pavement */}
        <rect x="0" y="1095" width="1080" height="825" fill="url(#s2-asphalt)" />

        {/* Sculpted Clay Matchday Tension Board */}
        <g transform="translate(540, 1015)" filter="url(#s2-clayShadow)">
          <rect x="-250" y="-70" width="500" height="132" rx="30" fill="#0F172A" stroke="#EF4444" strokeWidth="7" />
          <circle cx="-165" cy="-4" r="34" fill="#DC2626" stroke="#FACC15" strokeWidth="6" />
          <circle cx="165" cy="-4" r="34" fill="#38BDF8" stroke="#E0F2FE" strokeWidth="6" />
          <text x="0" y="8" textAnchor="middle" fill="#FACC15" fontSize="42" fontWeight="900" fontFamily="monospace">
            VS
          </text>
          <text x="-165" y="6" textAnchor="middle" fill="#FFFFFF" fontSize="26" fontWeight="900">
            MU
          </text>
          <text x="165" y="6" textAnchor="middle" fill="#0F172A" fontSize="22" fontWeight="900">
            COV
          </text>
        </g>

        {/* Three Frustrated Supporters in Foreground */}
        <ClaySupporter x={235} y={1245} scale={1.18} coatColor="#1E293B" hairColor="#57534E" armLift={25} prefix="s2" angry />
        <ClaySupporter x={845} y={1245} scale={1.18} coatColor="#334155" hairColor="#78350F" armLift={30} prefix="s2" angry />

        {/* Central Stressed Supporter Holding Head */}
        <g transform={`translate(540, 1255) scale(1.42) rotate(${headShake * 0.4})`} filter="url(#s2-clayShadow)">
          <rect x="-38" y="110" width="30" height="72" rx="14" fill="#0F172A" />
          <rect x="8" y="110" width="30" height="72" rx="14" fill="#0F172A" />
          <rect x="-56" y="8" width="112" height="120" rx="40" fill="#991B1B" />
          <rect x="-46" y="18" width="26" height="76" rx="13" fill="#FFFFFF" opacity="0.12" />
          {/* Scarf */}
          <rect x="-48" y="0" width="96" height="28" rx="14" fill="#F8FAFC" />
          <rect x="-48" y="8" width="96" height="12" fill="#DC2626" />
          {/* Hands gripping head in exasperation */}
          <path d="M -52 38 C -92 10 -86 -48 -46 -50" fill="none" stroke="#991B1B" strokeWidth="26" strokeLinecap="round" />
          <path d="M 52 38 C 92 10 86 -48 46 -50" fill="none" stroke="#991B1B" strokeWidth="26" strokeLinecap="round" />
          <circle cx="-44" cy="-50" r="16" fill="url(#s2-skin)" />
          <circle cx="44" cy="-50" r="16" fill="url(#s2-skin)" />
          {/* Head */}
          <g transform={`rotate(${headShake})`}>
            <circle cx="0" cy="-38" r="48" fill="url(#s2-skin)" />
            <path d="M -48 -46 C -48 -92 48 -92 48 -46 C 30 -64 -30 -64 -48 -46 Z" fill="#1C1917" />
            {/* Wide stressed eyes */}
            <circle cx="-16" cy="-38" r="10" fill="#FFFFFF" />
            <circle cx="16" cy="-38" r="10" fill="#FFFFFF" />
            <circle cx="-16" cy="-38" r="5" fill="#09090B" />
            <circle cx="16" cy="-38" r="5" fill="#09090B" />
            <path d="M -28 -55 L -8 -48" stroke="#18181B" strokeWidth="5" strokeLinecap="round" />
            <path d="M 28 -55 L 8 -48" stroke="#18181B" strokeWidth="5" strokeLinecap="round" />
            {/* Grimace mouth */}
            <rect x="-18" y="-18" width="36" height="14" rx="7" fill="#450A0A" />
            <line x1="-12" y1="-11" x2="12" y2="-11" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" />
          </g>
        </g>

        {/* Stop-Motion Rain Streaks */}
        <g stroke="#93C5FD" strokeWidth="3.5" strokeLinecap="round" opacity="0.28">
          {[110, 260, 410, 560, 710, 860, 980].map((rx, idx) => {
            const ry = 500 + ((rainOffset + idx * 130) % 780);
            return <line key={rx} x1={rx} y1={ry} x2={rx - 14} y2={ry + 44} />;
          })}
        </g>
      </svg>
    </div>
  );
};

/**
 * SCENE 3: ±100 Suporter Blokade Bus 3 Jam, Polisi Inggris Berjaga, Laga Tertunda 95 Menit
 */
export const MuBlokadeScene3Diorama: React.FC = () => {
  const step = useClayStep();
  const flashA = step % 2 === 0 ? 1 : 0.2;
  const flashB = step % 2 === 1 ? 1 : 0.2;
  const clockAngle = (step * 18) % 360;
  const crowdBob = Math.sin(step * 1.6) * 5;

  return (
    <div className="relative h-full w-full overflow-hidden bg-[#070B16]">
      <svg viewBox="0 0 1080 1920" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
        <ClayDefs idPrefix="s3" />
        <rect width="1080" height="1920" fill="url(#s3-sky)" />

        {/* Clay Pine Trees Lining Carrington Lane */}
        {[90, 220, 860, 990].map((tx) => (
          <g key={tx} transform={`translate(${tx}, 790)`}>
            <rect x="-14" y="140" width="28" height="110" rx="10" fill="#451A03" />
            <polygon points="0,-90 -78,60 78,60" fill="#14532D" />
            <polygon points="0,-20 -92,145 92,145" fill="#166534" />
          </g>
        ))}

        {/* Lane Road */}
        <rect x="0" y="960" width="1080" height="960" fill="url(#s3-asphalt)" />
        <line x1="0" y1="1170" x2="1080" y2="1170" stroke="#FACC15" strokeWidth="8" strokeDasharray="38 30" opacity="0.35" />

        {/* Stalled Red Team Bus (Angled Side-Quarter View) */}
        <g transform="translate(560, 960)" filter="url(#s3-clayShadow)">
          <rect x="-360" y="-120" width="720" height="215" rx="44" fill="url(#s3-busRed)" />
          <rect x="-330" y="-92" width="660" height="84" rx="18" fill="#0F172A" />
          {/* Window mullions */}
          {[-190, -50, 90, 220].map((mx) => (
            <rect key={mx} x={mx} y="-92" width="14" height="84" fill="#991B1B" />
          ))}
          <rect x="-345" y="14" width="690" height="16" rx="8" fill="#F8FAFC" opacity="0.85" />
          <circle cx="-215" cy="96" r="46" fill="#09090B" />
          <circle cx="-215" cy="96" r="20" fill="#94A3B8" />
          <circle cx="215" cy="96" r="46" fill="#09090B" />
          <circle cx="215" cy="96" r="20" fill="#94A3B8" />
        </g>

        {/* Police Patrol Car Beacon Glow on Left & Right */}
        <circle cx="155" cy="1085" r="130" fill="url(#s3-blueGlow)" opacity={flashA} />
        <circle cx="925" cy="1085" r="130" fill="url(#s3-blueGlow)" opacity={flashB} />

        {/* Dense Back-Row Crowd of Clay Supporters */}
        <g transform={`translate(0, ${crowdBob})`}>
          {[140, 260, 385, 515, 645, 775, 910].map((cx, i) => (
            <g key={cx} transform={`translate(${cx}, 1110)`}>
              <rect x="-38" y="18" width="76" height="85" rx="26" fill={i % 2 === 0 ? "#991B1B" : "#1E293B"} />
              <rect x="-34" y="12" width="68" height="18" rx="9" fill="#DC2626" />
              <circle cx="0" cy="-16" r="32" fill="url(#s3-skin)" />
              <path d="M -32 -22 C -32 -54 32 -54 32 -22 Z" fill="#1C1917" />
            </g>
          ))}
        </g>

        {/* British Police Cordon in Neon High-Vis Vests */}
        {[240, 440, 640, 840].map((px) => (
          <g key={px} transform={`translate(${px}, 1265) scale(1.16)`} filter="url(#s3-clayShadow)">
            {/* Legs */}
            <rect x="-34" y="105" width="28" height="68" rx="12" fill="#0F172A" />
            <rect x="6" y="105" width="28" height="68" rx="12" fill="#0F172A" />
            {/* Neon Yellow High-Vis Police Jacket */}
            <rect x="-52" y="8" width="104" height="110" rx="34" fill="#D9F99D" />
            <rect x="-52" y="8" width="104" height="110" rx="34" fill="#BEF264" opacity="0.85" />
            {/* Reflective Silver Stripes */}
            <rect x="-50" y="54" width="100" height="12" fill="#F8FAFC" opacity="0.9" />
            <rect x="-50" y="80" width="100" height="12" fill="#F8FAFC" opacity="0.9" />
            {/* Arms Holding Cordon */}
            <rect x="-76" y="24" width="28" height="72" rx="14" fill="#A3E635" />
            <rect x="48" y="24" width="28" height="72" rx="14" fill="#A3E635" />
            {/* Head */}
            <circle cx="0" cy="-30" r="40" fill="url(#s3-skin)" />
            {/* British Police Custodian Helmet */}
            <path d="M -42 -40 C -40 -95 40 -95 42 -40 Z" fill="#0F172A" />
            <rect x="-46" y="-44" width="92" height="12" rx="6" fill="#1E293B" />
            <rect x="-40" y="-48" width="80" height="7" fill="#E2E8F0" strokeDasharray="10 10" />
            <circle cx="-13" cy="-26" r="5" fill="#09090B" />
            <circle cx="13" cy="-26" r="5" fill="#09090B" />
          </g>
        ))}

        {/* Floating Sculpted Clay Stopwatch (+95 MENIT / 3 JAM) */}
        <g transform="translate(865, 815)" filter="url(#s3-clayShadow)">
          <rect x="-18" y="-118" width="36" height="24" rx="10" fill="#FACC15" />
          <circle cx="0" cy="0" r="96" fill="#FEF3C7" stroke="#DC2626" strokeWidth="16" />
          <circle cx="0" cy="0" r="74" fill="#0F172A" />
          <g transform={`rotate(${clockAngle})`}>
            <line x1="0" y1="0" x2="0" y2="-52" stroke="#FACC15" strokeWidth="9" strokeLinecap="round" />
          </g>
          <line x1="0" y1="0" x2="36" y2="14" stroke="#EF4444" strokeWidth="8" strokeLinecap="round" />
          <circle cx="0" cy="0" r="10" fill="#FFFFFF" />
          <rect x="-64" y="64" width="128" height="40" rx="16" fill="#DC2626" />
          <text x="0" y="92" textAnchor="middle" fill="#FFFFFF" fontSize="26" fontWeight="900" fontFamily="monospace">
            +95 MIN
          </text>
        </g>
      </svg>
    </div>
  );
};

/**
 * SCENE 4: Tetap Menang 3-1 di Old Trafford (2 Gol Matheus Cunha + 1 Gol Bruno Fernandes)
 */
export const MuBlokadeScene4Diorama: React.FC = () => {
  const step = useClayStep();
  const jump = Math.abs(Math.sin(step * 1.4)) * 28;
  const clap = Math.sin(step * 2.0) * 14;
  const sparkScale = 0.85 + (step % 3) * 0.14;

  return (
    <div className="relative h-full w-full overflow-hidden bg-[#070B16]">
      <svg viewBox="0 0 1080 1920" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
        <ClayDefs idPrefix="s4" />
        <rect width="1080" height="1920" fill="url(#s4-sky)" />

        {/* Night Stadium Floodlight Beams */}
        <polygon points="150,580 540,1220 20,1220" fill="#FEF08A" opacity="0.1" />
        <polygon points="930,580 1060,1220 540,1220" fill="#FEF08A" opacity="0.1" />

        {/* Old Trafford Glowing Red Stands */}
        <rect x="0" y="740" width="1080" height="330" fill="#450A0A" />
        <rect x="40" y="790" width="1000" height="190" rx="22" fill="#7F1D1D" />
        {/* Tiny Clay Crowd Dots in Stands */}
        {Array.from({ length: 18 }).map((_, i) => (
          <circle
            key={i}
            cx={95 + i * 52}
            cy={845 + (i % 2) * 28}
            r="12"
            fill={i % 3 === 0 ? "#F8FAFC" : i % 3 === 1 ? "#EF4444" : "#FACC15"}
            opacity="0.72"
          />
        ))}
        {/* Floodlight Banks */}
        <rect x="95" y="560" width="130" height="58" rx="14" fill="#FEF08A" />
        <circle cx="160" cy="589" r="110" fill="url(#s4-warmGlow)" opacity="0.6" />
        <rect x="855" y="560" width="130" height="58" rx="14" fill="#FEF08A" />
        <circle cx="920" cy="589" r="110" fill="url(#s4-warmGlow)" opacity="0.6" />

        {/* Glowing Scoreboard: 3 - 1 */}
        <g transform="translate(540, 865)" filter="url(#s4-clayShadow)">
          <rect x="-315" y="-82" width="630" height="164" rx="34" fill="#0F172A" stroke="#FACC15" strokeWidth="8" />
          <text x="-215" y="18" textAnchor="middle" fill="#EF4444" fontSize="50" fontWeight="900">
            MU
          </text>
          <text x="0" y="22" textAnchor="middle" fill="#FACC15" fontSize="68" fontWeight="900" fontFamily="monospace">
            3 - 1
          </text>
          <text x="215" y="18" textAnchor="middle" fill="#38BDF8" fontSize="46" fontWeight="900">
            COV
          </text>
        </g>

        {/* Sculpted Clay Green Pitch */}
        <rect x="0" y="1060" width="1080" height="860" fill="url(#s4-grass)" />
        {/* Alternating Mowed Pitch Stripes */}
        <rect x="0" y="1140" width="1080" height="90" fill="#15803D" opacity="0.45" />
        <rect x="0" y="1320" width="1080" height="90" fill="#15803D" opacity="0.45" />
        {/* White Penalty Box Lines */}
        <rect x="170" y="1065" width="740" height="225" fill="none" stroke="#F8FAFC" strokeWidth="9" opacity="0.7" />

        {/* Miniature White Goal Net with Soccer Ball Inside */}
        <g transform="translate(540, 1085)" filter="url(#s4-clayShadow)">
          <rect x="-190" y="-125" width="380" height="140" rx="14" fill="#F8FAFC" opacity="0.16" stroke="#FFFFFF" strokeWidth="14" />
          {[-130, -70, -10, 50, 110].map((nx) => (
            <line key={nx} x1={nx} y1="-125" x2={nx} y2="15" stroke="#FFFFFF" strokeWidth="3" opacity="0.38" />
          ))}
          {/* Clay Football in the Net */}
          <circle cx="88" cy="-35" r="28" fill="#FFFFFF" stroke="#0F172A" strokeWidth="5" />
          <polygon points="88,-48 100,-39 95,-25 81,-25 76,-39" fill="#0F172A" />
        </g>

        {/* Celebratory Sparks */}
        <g transform={`translate(350, 1050) scale(${sparkScale})`} fill="#FACC15">
          <circle cx="-60" cy="-40" r="10" />
          <circle cx="40" cy="-65" r="13" />
          <circle cx="320" cy="-50" r="11" />
          <circle cx="410" cy="-20" r="9" />
        </g>

        {/* Player 1 (Matheus Cunha - Red MU Jersey, Jumping Celebration) */}
        <g transform={`translate(355, ${1265 - jump}) scale(1.24)`} filter="url(#s4-clayShadow)">
          <rect x="-34" y="102" width="26" height="62" rx="12" fill="url(#s4-skin)" />
          <rect x="8" y="102" width="26" height="62" rx="12" fill="url(#s4-skin)" />
          <rect x="-36" y="138" width="30" height="32" rx="10" fill="#18181B" />
          <rect x="6" y="138" width="30" height="32" rx="10" fill="#18181B" />
          {/* White Shorts */}
          <rect x="-46" y="76" width="92" height="44" rx="18" fill="#F8FAFC" />
          {/* Red MU Jersey */}
          <rect x="-50" y="6" width="100" height="82" rx="28" fill="#DC2626" />
          <circle cx="24" cy="34" r="10" fill="#FACC15" />
          {/* Raised Celebrating Arms */}
          <path d="M -46 24 L -88 -45" stroke="#DC2626" strokeWidth="26" strokeLinecap="round" />
          <path d="M 46 24 L 88 -45" stroke="#DC2626" strokeWidth="26" strokeLinecap="round" />
          <circle cx="-90" cy="-52" r="16" fill="url(#s4-skin)" />
          <circle cx="90" cy="-52" r="16" fill="url(#s4-skin)" />
          {/* Head */}
          <circle cx="0" cy="-34" r="42" fill="url(#s4-skin)" />
          <path d="M -42 -42 C -40 -84 40 -84 42 -42 C 20 -58 -20 -58 -42 -42 Z" fill="#18181B" />
          <circle cx="-13" cy="-34" r="5.5" fill="#09090B" />
          <circle cx="13" cy="-34" r="5.5" fill="#09090B" />
          <path d="M -16 -14 Q 0 2 16 -14" fill="#FFFFFF" />
        </g>

        {/* Player 2 (Bruno Fernandes - Red MU Jersey, Fist Pump Celebration) */}
        <g transform={`translate(665, ${1275 - jump * 0.65}) scale(1.22)`} filter="url(#s4-clayShadow)">
          <rect x="-34" y="102" width="26" height="62" rx="12" fill="url(#s4-skin)" />
          <rect x="8" y="102" width="26" height="62" rx="12" fill="url(#s4-skin)" />
          <rect x="-36" y="138" width="30" height="32" rx="10" fill="#18181B" />
          <rect x="6" y="138" width="30" height="32" rx="10" fill="#18181B" />
          <rect x="-46" y="76" width="92" height="44" rx="18" fill="#F8FAFC" />
          <rect x="-50" y="6" width="100" height="82" rx="28" fill="#DC2626" />
          {/* Captain Armband */}
          <path d="M -46 24 L -84 -32" stroke="#DC2626" strokeWidth="26" strokeLinecap="round" />
          <rect x="-78" y="-12" width="24" height="12" rx="4" fill="#FACC15" transform="rotate(-55 -66 -6)" />
          <path d="M 46 24 L 84 -38" stroke="#DC2626" strokeWidth="26" strokeLinecap="round" />
          <circle cx="-86" cy="-38" r="16" fill="url(#s4-skin)" />
          <circle cx="86" cy="-44" r="16" fill="url(#s4-skin)" />
          <circle cx="0" cy="-34" r="42" fill="url(#s4-skin)" />
          <path d="M -42 -42 C -40 -82 40 -82 42 -42 C 22 -58 -22 -58 -42 -42 Z" fill="#292524" />
          <circle cx="-13" cy="-34" r="5.5" fill="#09090B" />
          <circle cx="13" cy="-34" r="5.5" fill="#09090B" />
          <path d="M -16 -14 Q 0 2 16 -14" fill="#FFFFFF" />
        </g>

        {/* Manager (Pochettino) Applauding Calmly on Right Touchline */}
        <g transform="translate(925, 1340) scale(1.06)" filter="url(#s4-clayShadow)">
          <rect x="-48" y="8" width="96" height="145" rx="32" fill="#1E293B" />
          <polygon points="-16,8 0,54 16,8" fill="#F8FAFC" />
          <path d={`M -44 45 L ${-10 + clap * 0.4} 64`} stroke="#1E293B" strokeWidth="24" strokeLinecap="round" />
          <path d={`M 44 45 L ${10 - clap * 0.4} 64`} stroke="#1E293B" strokeWidth="24" strokeLinecap="round" />
          <circle cx={-8 + clap * 0.4} cy="64" r="14" fill="url(#s4-skin)" />
          <circle cx={8 - clap * 0.4} cy="64" r="14" fill="url(#s4-skin)" />
          <circle cx="0" cy="-32" r="40" fill="url(#s4-skin)" />
          <path d="M -40 -40 C -38 -80 38 -80 40 -40 Z" fill="#3F3F46" />
          <circle cx="-12" cy="-32" r="5" fill="#09090B" />
          <circle cx="12" cy="-32" r="5" fill="#09090B" />
          <path d="M -12 -14 Q 0 -4 12 -14" fill="none" stroke="#450A0A" strokeWidth="5" strokeLinecap="round" />
        </g>
      </svg>
    </div>
  );
};
