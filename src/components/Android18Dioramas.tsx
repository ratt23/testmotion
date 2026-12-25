import React from "react";
import { useCurrentFrame } from "remotion";

const useClayStep = () => {
  const frame = useCurrentFrame();
  return Math.floor(frame / 3);
};

const AndroidClayDefs: React.FC<{ id: string }> = ({ id }) => (
  <defs>
    <linearGradient id={`${id}-bg`} x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor="#070D14" />
      <stop offset="48%" stopColor="#0D1F28" />
      <stop offset="100%" stopColor="#081018" />
    </linearGradient>
    <linearGradient id={`${id}-desk`} x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor="#1E293B" />
      <stop offset="100%" stopColor="#0B1120" />
    </linearGradient>
    <linearGradient id={`${id}-android`} x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor="#4ADE80" />
      <stop offset="55%" stopColor="#22C55E" />
      <stop offset="100%" stopColor="#15803D" />
    </linearGradient>
    <linearGradient id={`${id}-pixel`} x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stopColor="#334155" />
      <stop offset="100%" stopColor="#0F172A" />
    </linearGradient>
    <radialGradient id={`${id}-greenGlow`} cx="50%" cy="50%" r="50%">
      <stop offset="0%" stopColor="#86EFAC" stopOpacity="0.9" />
      <stop offset="48%" stopColor="#22C55E" stopOpacity="0.35" />
      <stop offset="100%" stopColor="#22C55E" stopOpacity="0" />
    </radialGradient>
    <radialGradient id={`${id}-goldGlow`} cx="50%" cy="50%" r="50%">
      <stop offset="0%" stopColor="#FDE68A" stopOpacity="0.9" />
      <stop offset="48%" stopColor="#F59E0B" stopOpacity="0.35" />
      <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
    </radialGradient>
    <radialGradient id={`${id}-skin`} cx="35%" cy="30%" r="65%">
      <stop offset="0%" stopColor="#F8CBA6" />
      <stop offset="65%" stopColor="#DC9E72" />
      <stop offset="100%" stopColor="#A66B46" />
    </radialGradient>
    <filter id={`${id}-shadow`} x="-25%" y="-25%" width="150%" height="150%">
      <feDropShadow dx="0" dy="16" stdDeviation="14" floodColor="#000000" floodOpacity="0.55" />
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

const ClayAndroidBot: React.FC<{
  x: number;
  y: number;
  scale?: number;
  prefix: string;
  armWave?: number;
}> = ({ x, y, scale = 1, prefix, armWave = 0 }) => (
  <g transform={`translate(${x}, ${y}) scale(${scale})`} filter={`url(#${prefix}-shadow)`}>
    {/* Antennae */}
    <line x1="-38" y1="-82" x2="-58" y2="-118" stroke="#4ADE80" strokeWidth="12" strokeLinecap="round" />
    <line x1="38" y1="-82" x2="58" y2="-118" stroke="#4ADE80" strokeWidth="12" strokeLinecap="round" />
    <circle cx="-58" cy="-118" r="8" fill="#86EFAC" />
    <circle cx="58" cy="-118" r="8" fill="#86EFAC" />
    {/* Head Dome */}
    <path d="M -78 -22 A 78 72 0 0 1 78 -22 Z" fill={`url(#${prefix}-android)`} />
    <path d="M -56 -56 A 56 36 0 0 1 20 -72" fill="none" stroke="#DCFCE7" strokeWidth="9" strokeLinecap="round" opacity="0.45" />
    {/* Eyes */}
    <circle cx="-30" cy="-46" r="10" fill="#052E16" />
    <circle cx="30" cy="-46" r="10" fill="#052E16" />
    <circle cx="-27" cy="-49" r="3.5" fill="#FFFFFF" />
    <circle cx="33" cy="-49" r="3.5" fill="#FFFFFF" />
    {/* Torso */}
    <rect x="-78" y="-12" width="156" height="132" rx="34" fill={`url(#${prefix}-android)`} />
    {/* "18" Chest Emblem */}
    <rect x="-46" y="20" width="92" height="58" rx="18" fill="#052E16" opacity="0.88" />
    <text x="0" y="61" textAnchor="middle" fill="#86EFAC" fontSize="42" fontWeight="900" fontFamily="monospace">
      18
    </text>
    {/* Arms */}
    <rect x="-112" y="-4" width="28" height="92" rx="14" fill="#22C55E" transform={`rotate(${18 + armWave} -98 10)`} />
    <rect x="84" y="-4" width="28" height="92" rx="14" fill="#22C55E" transform={`rotate(${-18 - armWave} 98 10)`} />
    {/* Legs */}
    <rect x="-46" y="106" width="32" height="54" rx="16" fill="#15803D" />
    <rect x="14" y="106" width="32" height="54" rx="16" fill="#15803D" />
  </g>
);

const ClayPixelPhone: React.FC<{
  x: number;
  y: number;
  scale?: number;
  label: string;
  active?: boolean;
  prefix: string;
}> = ({ x, y, scale = 1, label, active = true, prefix }) => (
  <g transform={`translate(${x}, ${y}) scale(${scale})`} filter={`url(#${prefix}-shadow)`}>
    <rect
      x="-68"
      y="-124"
      width="136"
      height="248"
      rx="28"
      fill={active ? `url(#${prefix}-pixel)` : "#1F2937"}
      stroke={active ? "#4ADE80" : "#EF4444"}
      strokeWidth="7"
      opacity={active ? 1 : 0.72}
    />
    {/* Iconic Pixel Camera Visor Bar */}
    <rect x="-64" y="-82" width="128" height="32" rx="12" fill="#020617" />
    <circle cx="-26" cy="-66" r="10" fill="#334155" stroke="#64748B" strokeWidth="3" />
    <circle cx="8" cy="-66" r="10" fill="#334155" stroke="#64748B" strokeWidth="3" />
    <circle cx="42" cy="-66" r="5" fill="#FDE68A" />
    {/* Label */}
    <text x="0" y="18" textAnchor="middle" fill={active ? "#FFFFFF" : "#94A3B8"} fontSize="22" fontWeight="900" fontFamily="monospace">
      {label}
    </text>
    {/* Status Badge */}
    <circle cx="0" cy="76" r="26" fill={active ? "#16A34A" : "#DC2626"} />
    {active ? (
      <path d="M -11 76 L -2 85 L 13 67" fill="none" stroke="#FFFFFF" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
    ) : (
      <>
        <line x1="-10" y1="66" x2="10" y2="86" stroke="#FFFFFF" strokeWidth="7" strokeLinecap="round" />
        <line x1="10" y1="66" x2="-10" y2="86" stroke="#FFFFFF" strokeWidth="7" strokeLinecap="round" />
      </>
    )}
  </g>
);

/**
 * SCENE 1: Hook — Google Tancap Gas! Android 18 Beta 1 Lebih Cepat 2 Bulan, 1 Pixel Pensiun
 */
export const Android18Scene1Diorama: React.FC = () => {
  const step = useClayStep();
  const hoverY = Math.sin(step * 1.4) * 14;
  const flameScale = 0.85 + (step % 3) * 0.16;
  const speedX = (step % 5) * 32;

  return (
    <div className="relative h-full w-full overflow-hidden bg-[#070D14]">
      <svg viewBox="0 0 1080 1920" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
        <AndroidClayDefs id="a1" />
        <rect width="1080" height="1920" fill="url(#a1-bg)" />

        {/* Glow Aura */}
        <circle cx="440" cy="1020" r="380" fill="url(#a1-greenGlow)" opacity="0.34" />

        {/* Subtle Speed Lines */}
        <g stroke="#4ADE80" strokeWidth="7" strokeLinecap="round" opacity="0.32">
          <line x1={60 + speedX} y1="860" x2={220 + speedX} y2="860" />
          <line x1={20 + speedX} y1="955" x2={180 + speedX} y2="955" />
          <line x1={90 + speedX} y1="1065" x2={260 + speedX} y2="1065" />
        </g>

        {/* Studio Floor */}
        <rect x="0" y="1310" width="1080" height="610" fill="url(#a1-desk)" />
        <rect x="0" y="1310" width="1080" height="14" fill="#22C55E" opacity="0.35" />

        {/* Glowing "2 BLN LEBIH CEPAT" Speed Arch */}
        <g transform="translate(540, 745)" filter="url(#a1-shadow)">
          <rect x="-295" y="-54" width="590" height="104" rx="34" fill="#052E16" stroke="#4ADE80" strokeWidth="7" />
          <text x="0" y="12" textAnchor="middle" fill="#86EFAC" fontSize="34" fontWeight="900" fontFamily="monospace">
            ⚡ 2 BULAN LEBIH CEPAT
          </text>
        </g>

        {/* Rocket Sled + Android 18 Bot Zooming Forward */}
        <g transform={`translate(390, ${1125 + hoverY})`}>
          {/* Exhaust Flame */}
          <g transform={`translate(-210, 92) scale(${flameScale})`} filter="url(#a1-glow)">
            <polygon points="0,-28 -115,0 0,28" fill="#F97316" />
            <polygon points="0,-16 -72,0 0,16" fill="#FDE047" />
          </g>
          {/* Clay Speed Pod / Board */}
          <rect x="-215" y="58" width="380" height="68" rx="34" fill="#0F172A" stroke="#38BDF8" strokeWidth="8" filter="url(#a1-shadow)" />
          <text x="-25" y="104" textAnchor="middle" fill="#FACC15" fontSize="34" fontWeight="900" fontFamily="monospace">
            BETA 1
          </text>
          <ClayAndroidBot x={-20} y={-95} scale={1.12} prefix="a1" armWave={Math.sin(step * 1.8) * 14} />
        </g>

        {/* Right Side: Retired Pixel 6a on Dimmed Pedestal */}
        <g transform="translate(835, 1185)">
          <rect x="-112" y="120" width="224" height="36" rx="14" fill="#334155" />
          <ClayPixelPhone x={0} y={-20} scale={0.96} label="PIXEL 6a" active={false} prefix="a1" />
          <rect x="-92" y="-178" width="184" height="44" rx="18" fill="#991B1B" stroke="#FCA5A5" strokeWidth="4" />
          <text x="0" y="-149" textAnchor="middle" fill="#FFFFFF" fontSize="24" fontWeight="900" fontFamily="monospace">
            PENSIUN
          </text>
        </g>
      </svg>
    </div>
  );
};

/**
 * SCENE 2: Daftar Perangkat Pixel 7+ vs Pixel 6a & Siklus Rilis Tiap 2 Minggu Menuju 2027
 */
export const Android18Scene2Diorama: React.FC = () => {
  const step = useClayStep();
  const pulse = 0.72 + Math.sin(step * 1.5) * 0.28;
  const activeNode = step % 3;

  return (
    <div className="relative h-full w-full overflow-hidden bg-[#070D14]">
      <svg viewBox="0 0 1080 1920" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
        <AndroidClayDefs id="a2" />
        <rect width="1080" height="1920" fill="url(#a2-bg)" />

        <circle cx="340" cy="1000" r="300" fill="url(#a2-greenGlow)" opacity="0.28" />
        <rect x="0" y="1330" width="1080" height="590" fill="url(#a2-desk)" />

        {/* Pixel Lineup Showcase */}
        <ClayPixelPhone x={210} y={1020} scale={0.92} label="PIXEL 7+" active prefix="a2" />
        <ClayPixelPhone x={415} y={1000} scale={0.98} label="PIXEL 8/9" active prefix="a2" />
        <ClayPixelPhone x={625} y={1020} scale={0.92} label="PIXEL 10" active prefix="a2" />
        <ClayPixelPhone x={865} y={1040} scale={0.86} label="PIXEL 6a" active={false} prefix="a2" />

        {/* Sculpted Clay Roadmap Timeline Bar (Tiap 2 Minggu -> Feb 2027 -> Q2 2027) */}
        <g transform="translate(540, 1300)" filter="url(#a2-shadow)">
          <rect x="-455" y="-92" width="910" height="184" rx="38" fill="#0F172A" stroke="#38BDF8" strokeWidth="7" />
          {/* Track */}
          <line x1="-310" y1="-10" x2="310" y2="-10" stroke="#334155" strokeWidth="14" strokeLinecap="round" />
          <line x1="-310" y1="-10" x2={activeNode === 0 ? -120 : activeNode === 1 ? 80 : 310} y2="-10" stroke="#4ADE80" strokeWidth="14" strokeLinecap="round" />

          {/* Node 1 */}
          <circle cx="-310" cy="-10" r="30" fill="#22C55E" stroke="#DCFCE7" strokeWidth="6" opacity={activeNode === 0 ? pulse : 1} />
          <text x="-310" y="54" textAnchor="middle" fill="#86EFAC" fontSize="24" fontWeight="900" fontFamily="monospace">
            TIAP 2 MINGGU
          </text>

          {/* Node 2 */}
          <circle cx="0" cy="-10" r="30" fill={activeNode >= 1 ? "#FACC15" : "#475569"} stroke="#FEF08A" strokeWidth="6" />
          <text x="0" y="54" textAnchor="middle" fill="#FDE68A" fontSize="24" fontWeight="900" fontFamily="monospace">
            FEB 2027 STABILITAS
          </text>

          {/* Node 3 */}
          <circle cx="310" cy="-10" r="30" fill={activeNode >= 2 ? "#38BDF8" : "#475569"} stroke="#E0F2FE" strokeWidth="6" />
          <text x="310" y="54" textAnchor="middle" fill="#BAE6FD" fontSize="24" fontWeight="900" fontFamily="monospace">
            Q2 2027 FINAL
          </text>
        </g>
      </svg>
    </div>
  );
};

/**
 * SCENE 3: Perubahan Sistem & Fitur Awal (RAM, Rust PNG, Desktop Windowing, HEIF->JPEG, Badge)
 */
export const Android18Scene3Diorama: React.FC = () => {
  const step = useClayStep();
  const bob = Math.sin(step * 1.2) * 10;
  const badgePop = 1 + Math.sin(step * 1.8) * 0.1;

  return (
    <div className="relative h-full w-full overflow-hidden bg-[#070D14]">
      <svg viewBox="0 0 1080 1920" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
        <AndroidClayDefs id="a3" />
        <rect width="1080" height="1920" fill="url(#a3-bg)" />

        <circle cx="540" cy="1130" r="390" fill="url(#a3-greenGlow)" opacity="0.28" />
        <rect x="0" y="1380" width="1080" height="540" fill="url(#a3-desk)" />

        {/* Central Clay Android 18 Tablet/Phone displaying Desktop Windowing */}
        <g transform={`translate(540, ${1140 + bob * 0.4})`} filter="url(#a3-shadow)">
          <rect x="-175" y="-130" width="350" height="255" rx="34" fill="#0F172A" stroke="#4ADE80" strokeWidth="8" />
          {/* Multi-window floating clay apps */}
          <rect x="-148" y="-98" width="165" height="122" rx="18" fill="#1E3A8A" stroke="#60A5FA" strokeWidth="5" />
          <rect x="-132" y="-76" width="90" height="14" rx="7" fill="#93C5FD" />
          <rect x="-132" y="-48" width="128" height="12" rx="6" fill="#38BDF8" opacity="0.7" />
          <rect x="-10" y="-48" width="158" height="135" rx="18" fill="#14532D" stroke="#4ADE80" strokeWidth="5" />
          <rect x="8" y="-22" width="118" height="14" rx="7" fill="#86EFAC" />
          <rect x="8" y="8" width="96" height="14" rx="7" fill="#4ADE80" opacity="0.7" />
          <text x="0" y="108" textAnchor="middle" fill="#E2E8F0" fontSize="22" fontWeight="900" fontFamily="monospace">
            DESKTOP WINDOWING
          </text>
        </g>

        {/* Pod 1 (Top-Left): Rust PNG Security Shield */}
        <g transform={`translate(225, ${965 - bob})`} filter="url(#a3-shadow)">
          <path d="M 0 -76 L 86 -44 L 74 44 L 0 84 L -74 44 L -86 -44 Z" fill="#C2410C" stroke="#FDBA74" strokeWidth="8" />
          <text x="0" y="-4" textAnchor="middle" fill="#FFFFFF" fontSize="34" fontWeight="900" fontFamily="monospace">
            RUST
          </text>
          <text x="0" y="34" textAnchor="middle" fill="#FED7AA" fontSize="24" fontWeight="800" fontFamily="monospace">
            PNG SAFE
          </text>
        </g>

        {/* Pod 2 (Top-Right): Lock Screen + Numbered Notification Badge */}
        <g transform={`translate(855, ${965 + bob})`} filter="url(#a3-shadow)">
          <rect x="-86" y="-68" width="172" height="136" rx="30" fill="#1E293B" stroke="#38BDF8" strokeWidth="7" />
          <rect x="-34" y="-8" width="68" height="52" rx="14" fill="#FACC15" />
          <path d="M -20 -8 V -26 A 20 20 0 0 1 20 -26 V -8" fill="none" stroke="#FACC15" strokeWidth="10" />
          {/* Bouncy Red Numbered Badge */}
          <g transform={`translate(68, -56) scale(${badgePop})`}>
            <circle cx="0" cy="0" r="34" fill="#EF4444" stroke="#FFFFFF" strokeWidth="6" />
            <text x="0" y="12" textAnchor="middle" fill="#FFFFFF" fontSize="36" fontWeight="900">
              9
            </text>
          </g>
        </g>

        {/* Pod 3 (Bottom-Left): Tight Background RAM Management */}
        <g transform={`translate(230, ${1320 + bob * 0.7})`} filter="url(#a3-shadow)">
          <rect x="-120" y="-56" width="240" height="112" rx="26" fill="#064E3B" stroke="#34D399" strokeWidth="7" />
          <text x="0" y="-6" textAnchor="middle" fill="#6EE7B7" fontSize="28" fontWeight="900" fontFamily="monospace">
            RAM GUARD
          </text>
          <rect x="-88" y="16" width="176" height="20" rx="10" fill="#022C22" />
          <rect x="-88" y="16" width="132" height="20" rx="10" fill="#4ADE80" />
        </g>

        {/* Pod 4 (Bottom-Right): Auto HEIF -> JPEG Conversion */}
        <g transform={`translate(850, ${1320 - bob * 0.7})`} filter="url(#a3-shadow)">
          <rect x="-126" y="-56" width="252" height="112" rx="26" fill="#312E81" stroke="#A5B4FC" strokeWidth="7" />
          <text x="0" y="12" textAnchor="middle" fill="#FFFFFF" fontSize="30" fontWeight="900" fontFamily="monospace">
            HEIF → JPG
          </text>
        </g>
      </svg>
    </div>
  );
};

/**
 * SCENE 4: Penutup & CTA — Developer Menyiapkan Aplikasi + Android 18 Mascot
 */
export const Android18Scene4Diorama: React.FC = () => {
  const step = useClayStep();
  const wave = Math.sin(step * 1.6) * 16;
  const bubbleBob = Math.sin(step * 1.2) * 10;

  return (
    <div className="relative h-full w-full overflow-hidden bg-[#070D14]">
      <svg viewBox="0 0 1080 1920" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
        <AndroidClayDefs id="a4" />
        <rect width="1080" height="1920" fill="url(#a4-bg)" />

        <circle cx="540" cy="1080" r="420" fill="url(#a4-greenGlow)" opacity="0.28" />
        <rect x="0" y="1285" width="1080" height="635" fill="url(#a4-desk)" />
        <rect x="0" y="1285" width="1080" height="14" fill="#38BDF8" opacity="0.35" />

        {/* Floating Comment CTA Speech Bubble */}
        <g transform={`translate(540, ${845 + bubbleBob})`} filter="url(#a4-shadow)">
          <rect x="-285" y="-68" width="570" height="128" rx="38" fill="#0F172A" stroke="#FACC15" strokeWidth="8" />
          <polygon points="-28,60 0,94 28,60" fill="#FACC15" />
          <text x="0" y="12" textAnchor="middle" fill="#FACC15" fontSize="38" fontWeight="900" fontFamily="monospace">
            FITUR FAVORITMU? 💬
          </text>
        </g>

        {/* Left: Friendly Clay Developer with Laptop */}
        <g transform="translate(325, 1185) scale(1.22)" filter="url(#a4-shadow)">
          <rect x="-56" y="18" width="112" height="120" rx="38" fill="#2563EB" />
          <rect x="-36" y="18" width="72" height="32" rx="14" fill="#60A5FA" opacity="0.35" />
          <circle cx="0" cy="-34" r="46" fill="url(#a4-skin)" />
          <path d="M -46 -42 C -46 -88 46 -88 46 -42 C 26 -62 -26 -62 -46 -42 Z" fill="#1E293B" />
          <circle cx="-15" cy="-34" r="5.5" fill="#0F172A" />
          <circle cx="15" cy="-34" r="5.5" fill="#0F172A" />
          <path d="M -14 -14 Q 0 -2 14 -14" fill="none" stroke="#450A0A" strokeWidth="5" strokeLinecap="round" />
          {/* Clay Laptop in front */}
          <rect x="-86" y="72" width="172" height="96" rx="18" fill="#334155" stroke="#94A3B8" strokeWidth="6" />
          <circle cx="0" cy="120" r="14" fill="#4ADE80" />
        </g>

        {/* Right: Cheerful Clay Android 18 Mascot Waving */}
        <ClayAndroidBot x={760} y={1180} scale={1.25} prefix="a4" armWave={wave} />
      </svg>
    </div>
  );
};
