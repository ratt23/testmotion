import React from "react";
import { interpolate, useCurrentFrame } from "remotion";

const useStep = () => {
  const frame = useCurrentFrame();
  return Math.floor(frame / 3);
};

export const VapeScene1Diorama: React.FC = () => {
  const step = useStep();
  const puffY = (step % 8) * 14;
  const skullScale = 0.9 + Math.sin(step * 1.4) * 0.1;

  return (
    <div
      className="relative flex h-full w-full items-center justify-center overflow-hidden"
      style={{
        background: "linear-gradient(180deg, #1E1B4B 0%, #312E81 52%, #13112E 100%)",
      }}
    >
      <svg viewBox="0 0 900 1200" className="h-[84%] w-[90%] drop-shadow-[0_24px_40px_rgba(0,0,0,0.45)]">
        {/* Cozy Indonesian Neighborhood Cafe Wood Backdrop */}
        <rect x="75" y="210" width="750" height="720" rx="56" fill="#3B2F4A" stroke="#F472B6" strokeWidth="6" opacity="0.45" />

        {/* Young Indonesian Clay Character */}
        <g transform="translate(290, 680)">
          {/* Casual Local Jacket */}
          <path d="M -160 245 C -160 110 -105 42 0 42 C 105 42 160 110 160 245 Z" fill="#38BDF8" stroke="#E0F2FE" strokeWidth="10" />
          <path d="M -42 46 L 0 150 L 42 46 Z" fill="#FFFDF8" />
          {/* Clay Head */}
          <g transform="translate(0, -68)">
            <circle cx="0" cy="0" r="92" fill="#E8B896" stroke="#FFF7ED" strokeWidth="8" />
            <path d="M -90 -18 C -85 -98 92 -95 90 -18 C 52 -52 -52 -52 -90 -18 Z" fill="#1E293B" />
            <circle cx="-26" cy="-6" r="9" fill="#1E293B" />
            <circle cx="28" cy="-6" r="9" fill="#1E293B" />
            {/* Surprised / Exhaling Mouth */}
            <circle cx="22" cy="36" r="14" fill="#7C2D12" />
          </g>
          {/* Vape Pod in Hand */}
          <rect x="78" y="-12" width="44" height="112" rx="18" fill="#1E293B" stroke="#F8FAFC" strokeWidth="7" transform="rotate(-18 100 44)" />
        </g>

        {/* Pink Strawberry Vapor Morphing into Gray-Purple Skull Cloud */}
        <g transform={`translate(565, ${535 - puffY * 0.45})`}>
          {/* Sweet Pink Strawberry Vapor Trail */}
          <circle cx="-115" cy="95" r="34" fill="#F472B6" opacity="0.88" />
          <circle cx="-70" cy="48" r="46" fill="#FB7185" opacity="0.88" />

          {/* Expressive Gray-Purple Clay Skull Cloud */}
          <g transform={`scale(${skullScale})`}>
            <circle cx="25" cy="-35" r="108" fill="#6B7280" stroke="#C084FC" strokeWidth="10" />
            <circle cx="-48" cy="-78" r="56" fill="#9CA3AF" />
            <circle cx="98" cy="-72" r="54" fill="#7E22CE" opacity="0.8" />
            <rect x="-32" y="32" width="114" height="62" rx="26" fill="#6B7280" stroke="#C084FC" strokeWidth="8" />
            {/* Skull Eyes & Nose */}
            <ellipse cx="-14" cy="-36" rx="24" ry="28" fill="#1E1B4B" />
            <ellipse cx="64" cy="-36" rx="24" ry="28" fill="#1E1B4B" />
            <circle cx="-14" cy="-36" r="8" fill="#FFD700" />
            <circle cx="64" cy="-36" r="8" fill="#FFD700" />
            <polygon points="25,-6 12,18 38,18" fill="#1E1B4B" />
            {/* Teeth */}
            <line x1="0" y1="50" x2="0" y2="82" stroke="#1E1B4B" strokeWidth="7" strokeLinecap="round" />
            <line x1="25" y1="50" x2="25" y2="82" stroke="#1E1B4B" strokeWidth="7" strokeLinecap="round" />
            <line x1="50" y1="50" x2="50" y2="82" stroke="#1E1B4B" strokeWidth="7" strokeLinecap="round" />
          </g>
        </g>
      </svg>
    </div>
  );
};

export const VapeScene2Diorama: React.FC = () => {
  const step = useStep();
  const dropOffset = (step % 6) * 26;
  const lungBreath = 1 + Math.sin(step * 1.1) * 0.03;

  return (
    <div
      className="relative flex h-full w-full items-center justify-center overflow-hidden"
      style={{
        background: "linear-gradient(180deg, #132A45 0%, #1B3A5C 55%, #0E1B2B 100%)",
      }}
    >
      <svg viewBox="0 0 900 1200" className="h-[84%] w-[88%] drop-shadow-[0_24px_40px_rgba(0,0,0,0.45)]">
        {/* Trachea */}
        <rect x="412" y="255" width="76" height="210" rx="34" fill="#FDA4AF" stroke="#FFF1F2" strokeWidth="10" />

        {/* Bright Pink Clay Lungs Getting Irritated */}
        <g transform={`translate(450, 620) scale(${lungBreath})`}>
          <path
            d="M -32 -165 C -165 -165 -255 -40 -245 145 C -238 245 -135 275 -45 235 C -18 220 -18 -135 -32 -165 Z"
            fill="#FB7185"
            stroke="#FFE4E6"
            strokeWidth="12"
          />
          <path
            d="M 32 -165 C 165 -165 255 -40 245 145 C 238 245 135 275 45 235 C 18 220 18 -135 32 -165 Z"
            fill="#FB7185"
            stroke="#FFE4E6"
            strokeWidth="12"
          />
        </g>

        {/* Expressive Purple & Orange Chemical Aerosol Clay Characters */}
        <g transform={`translate(450, ${205 + dropOffset})`}>
          <circle cx="-18" cy="0" r="34" fill="#A855F7" stroke="#FAF5FF" strokeWidth="7" />
          <circle cx="-26" cy="-4" r="5" fill="#1E1B4B" />
          <circle cx="-10" cy="-4" r="5" fill="#1E1B4B" />
          <circle cx="28" cy="52" r="30" fill="#F97316" stroke="#FFF7ED" strokeWidth="7" />
          <circle cx="21" cy="48" r="4.5" fill="#431407" />
          <circle cx="35" cy="48" r="4.5" fill="#431407" />
        </g>

        {/* Sticky Chemical Irritation Bumps */}
        <g opacity="0.92">
          <circle cx="325" cy="610" r="24" fill="#A855F7" stroke="#FFFDF8" strokeWidth="5" />
          <circle cx="575" cy="640" r="26" fill="#F97316" stroke="#FFFDF8" strokeWidth="5" />
          <circle cx="360" cy="720" r="20" fill="#DC2626" stroke="#FFFDF8" strokeWidth="5" />
          <circle cx="545" cy="545" r="22" fill="#A855F7" stroke="#FFFDF8" strokeWidth="5" />
          <circle cx="310" cy="530" r="18" fill="#F97316" stroke="#FFFDF8" strokeWidth="5" />
        </g>
      </svg>
    </div>
  );
};

export const VapeScene3Diorama: React.FC = () => {
  const step = useStep();
  const pulse = 1 + Math.sin(step * 1.9) * 0.055;

  return (
    <div
      className="relative flex h-full w-full items-center justify-center overflow-hidden"
      style={{
        background: "linear-gradient(180deg, #2A121D 0%, #451A2B 55%, #1A0B12 100%)",
      }}
    >
      <svg viewBox="0 0 900 1200" className="h-[84%] w-[88%] drop-shadow-[0_24px_40px_rgba(0,0,0,0.5)]">
        {/* Narrowed Airway */}
        <rect x="424" y="295" width="52" height="175" rx="24" fill="#FCA5A5" stroke="#FEF2F2" strokeWidth="10" />

        {/* Swollen Inflamed Clay Lungs with Thick Yellow-Orange Mucus */}
        <g transform={`translate(450, 645) scale(${pulse})`}>
          <path
            d="M -28 -175 C -180 -175 -270 -40 -260 150 C -250 255 -140 285 -45 245 C -18 228 -18 -140 -28 -175 Z"
            fill="#EF4444"
            stroke="#FEE2E2"
            strokeWidth="12"
          />
          <path
            d="M 28 -175 C 180 -175 270 -40 260 150 C 250 255 140 285 45 245 C 18 228 18 -140 28 -175 Z"
            fill="#DC2626"
            stroke="#FEE2E2"
            strokeWidth="12"
          />
          {/* Thick Yellow-Orange Clay Fluid / Mucus */}
          <ellipse cx="-135" cy="95" rx="76" ry="92" fill="#F59E0B" opacity="0.88" />
          <ellipse cx="135" cy="105" rx="82" ry="96" fill="#F97316" opacity="0.88" />
          <circle cx="-110" cy="-15" r="38" fill="#FACC15" opacity="0.9" />
          <circle cx="115" cy="-25" r="42" fill="#FACC15" opacity="0.9" />
        </g>

        {/* Embossed Clay Text: EVALI */}
        <g transform={`translate(450, 395) rotate(${Math.sin(step * 1.4) * 3})`}>
          <rect x="-175" y="-58" width="350" height="116" rx="38" fill="#FFD700" stroke="#FFFDF8" strokeWidth="10" />
          <text
            x="0"
            y="22"
            textAnchor="middle"
            fill="#0F172A"
            fontSize="66"
            fontWeight="900"
            fontFamily="sans-serif"
          >
            EVALI
          </text>
        </g>
      </svg>
    </div>
  );
};

export const VapeScene4Diorama: React.FC = () => {
  const frame = useCurrentFrame();
  const stepped = Math.floor(frame / 3) * 3;
  const collapseScaleX = interpolate(stepped, [25, 165], [1, 0.45], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const collapseScaleY = interpolate(stepped, [25, 165], [1, 0.6], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const airOpacity = interpolate(stepped, [18, 105], [0.15, 0.96], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const popFlash = stepped >= 18 && stepped <= 42 ? 1 : 0;

  return (
    <div
      className="relative flex h-full w-full items-center justify-center overflow-hidden"
      style={{
        background: "linear-gradient(180deg, #0E2439 0%, #173753 55%, #0A1926 100%)",
      }}
    >
      <svg viewBox="0 0 900 1200" className="h-[84%] w-[88%] drop-shadow-[0_24px_40px_rgba(0,0,0,0.45)]">
        <ellipse cx="450" cy="635" rx="335" ry="295" fill="#1E293B" stroke="#38BDF8" strokeWidth="10" strokeDasharray="24 16" />
        <rect x="414" y="295" width="72" height="165" rx="32" fill="#FDA4AF" stroke="#FFF1F2" strokeWidth="10" />

        {/* Healthy Left Lung */}
        <g transform="translate(450, 635)">
          <path
            d="M -32 -165 C -165 -165 -255 -40 -245 145 C -238 245 -135 275 -45 235 C -18 220 -18 -135 -32 -165 Z"
            fill="#FB7185"
            stroke="#FFE4E6"
            strokeWidth="12"
          />
        </g>

        {/* Trapped Air Bubbles pushing Right Lung */}
        <g opacity={airOpacity}>
          <circle cx="655" cy="545" r="46" fill="#38BDF8" stroke="#E0F2FE" strokeWidth="8" />
          <circle cx="685" cy="655" r="54" fill="#7DD3FC" stroke="#E0F2FE" strokeWidth="8" />
          <circle cx="635" cy="745" r="38" fill="#38BDF8" stroke="#E0F2FE" strokeWidth="8" />
          <path d="M 650 580 L 585 605" stroke="#FFD700" strokeWidth="12" strokeLinecap="round" />
          <path d="M 660 665 L 590 655" stroke="#FFD700" strokeWidth="12" strokeLinecap="round" />
        </g>

        {/* Alveoli Pop! Starburst */}
        {popFlash > 0 ? (
          <g transform="translate(650, 520)">
            <polygon
              points="0,-54 14,-16 54,-16 22,10 34,48 0,24 -34,48 -22,10 -54,-16 -14,-16"
              fill="#FFD700"
              stroke="#FFFDF8"
              strokeWidth="8"
            />
          </g>
        ) : null}

        {/* Deflating Right Lung ("Balon Kempes") */}
        <g transform={`translate(475, 635) scale(${collapseScaleX}, ${collapseScaleY})`}>
          <path
            d="M 8 -165 C 145 -165 235 -40 225 145 C 218 245 115 275 25 235 C 0 220 0 -135 8 -165 Z"
            fill="#F43F5E"
            stroke="#FFE4E6"
            strokeWidth="14"
          />
        </g>
      </svg>
    </div>
  );
};

export const VapeScene5Diorama: React.FC = () => {
  const step = useStep();
  const flash = step % 2 === 0 ? 1 : 0.65;
  const shake = Math.sin(step * 2.5) * 6;

  return (
    <div
      className="relative flex h-full w-full items-center justify-center overflow-hidden"
      style={{
        background: "linear-gradient(180deg, #3B0D14 0%, #5C1420 55%, #22070B 100%)",
      }}
    >
      <svg viewBox="0 0 900 1200" className="h-[84%] w-[88%] drop-shadow-[0_24px_40px_rgba(0,0,0,0.5)]">
        {/* Flashing Red Pain Halo */}
        <circle cx="450" cy="605" r="265" fill="#EF4444" opacity={0.25 * flash} />
        <circle cx="450" cy="605" r="185" fill="#EF4444" opacity={0.35 * flash} />

        {/* Young Clay Character Clutching Chest in Pain */}
        <g transform={`translate(450, 635) rotate(${shake * 0.4})`}>
          <path d="M -165 250 C -165 100 -110 35 0 35 C 110 35 165 100 165 250 Z" fill="#38BDF8" stroke="#E0F2FE" strokeWidth="10" />
          {/* Sharp Red Pain Lightning Bolt over Chest */}
          <polygon
            points="10,75 -38,145 8,145 -18,215 48,130 4,130"
            fill="#FFD700"
            stroke="#EF4444"
            strokeWidth="8"
            strokeLinejoin="round"
          />
          <g transform="translate(0, -72)">
            <circle cx="0" cy="0" r="90" fill="#E8B896" stroke="#FFF7ED" strokeWidth="8" />
            <path d="M -88 -18 C -85 -96 90 -94 88 -18 C 50 -50 -50 -50 -88 -18 Z" fill="#1E293B" />
            {/* Painful Squinting Eyes */}
            <path d="M -45 -8 L -18 4 L -45 14" stroke="#1E293B" strokeWidth="8" strokeLinecap="round" fill="none" />
            <path d="M 45 -8 L 18 4 L 45 14" stroke="#1E293B" strokeWidth="8" strokeLinecap="round" fill="none" />
            <path d="M -24 44 Q 0 26 24 44" stroke="#7C2D12" strokeWidth="8" strokeLinecap="round" fill="none" />
          </g>
        </g>

        {/* RED FLAG • IGD 24 JAM Badge */}
        <g transform={`translate(450, 885) rotate(${shake * 0.3})`}>
          <rect x="-245" y="-54" width="490" height="108" rx="34" fill="#FFFDF8" stroke="#EF4444" strokeWidth="10" />
          <text
            x="0"
            y="20"
            textAnchor="middle"
            fill="#B91C1C"
            fontSize="48"
            fontWeight="900"
            fontFamily="sans-serif"
          >
            🚩 RED FLAG • IGD 24 JAM
          </text>
        </g>
      </svg>
    </div>
  );
};

export const VapeScene6Diorama: React.FC = () => {
  const step = useStep();
  const breath = 1 + Math.sin(step * 1.2) * 0.055;
  const swirl = Math.sin(step * 1.5) * 14;

  return (
    <div
      className="relative flex h-full w-full items-center justify-center overflow-hidden"
      style={{
        background: "linear-gradient(180deg, #0D3B3E 0%, #135D66 55%, #09262A 100%)",
      }}
    >
      <svg viewBox="0 0 900 1200" className="h-[84%] w-[88%] drop-shadow-[0_24px_40px_rgba(0,0,0,0.4)]">
        {/* Clean Swirling Morning Breeze Lines */}
        <g transform={`translate(${swirl}, 0)`} stroke="#BAE6FD" strokeWidth="14" strokeLinecap="round" fill="none" opacity="0.72">
          <path d="M 110 385 Q 250 325 360 365" />
          <path d="M 540 365 Q 660 315 790 375" />
          <path d="M 135 765 Q 245 815 355 775" />
        </g>

        {/* Radiant Healthy Expanding Pink Clay Lungs */}
        <g transform={`translate(450, 560) scale(${breath})`}>
          <circle cx="0" cy="0" r="245" fill="#CCFBF1" stroke="#FFFDF8" strokeWidth="14" />
          <rect x="-26" y="-155" width="52" height="96" rx="24" fill="#FDA4AF" />
          <path d="M -22 -80 C -115 -80 -165 5 -155 105 C -145 168 -72 180 -22 145 Z" fill="#FB7185" stroke="#FFFDF8" strokeWidth="10" />
          <path d="M 22 -80 C 115 -80 165 5 155 105 C 145 168 72 180 22 145 Z" fill="#FB7185" stroke="#FFFDF8" strokeWidth="10" />
          {/* Fresh Mint Leaves & Checkmark */}
          <circle cx="155" cy="145" r="64" fill="#10B981" stroke="#FFFDF8" strokeWidth="12" />
          <path d="M 124 145 L 146 168 L 188 122" stroke="#FFFDF8" strokeWidth="16" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </g>

        {/* Banner: Sayangi Parumu Mulai Hari Ini */}
        <g transform="translate(450, 885)">
          <rect x="-320" y="-58" width="640" height="116" rx="38" fill="#FFFDF8" stroke="#5EEAD4" strokeWidth="10" />
          <text x="0" y="16" textAnchor="middle" fill="#0F766E" fontSize="38" fontWeight="900" fontFamily="sans-serif">
            SAYANGI PARUMU MULAI HARI INI
          </text>
        </g>
      </svg>
    </div>
  );
};
