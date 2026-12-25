import React from "react";
import { useCurrentFrame } from "remotion";

const useStopMotionStep = () => {
  const frame = useCurrentFrame();
  return Math.floor(frame / 3);
};

export const BaksoScene1Diorama: React.FC = () => {
  const step = useStopMotionStep();
  const bounce = Math.sin(step * 1.6) * 8;
  const steamY = (step % 6) * 6;

  return (
    <div
      className="relative flex h-full w-full items-center justify-center overflow-hidden"
      style={{
        background: "linear-gradient(180deg, #FFF5E4 0%, #FFE0CC 60%, #FFD6BA 100%)",
      }}
    >
      <svg viewBox="0 0 800 860" className="h-[88%] w-[88%] drop-shadow-[0_24px_30px_rgba(74,52,40,0.2)]">
        <defs>
          <radialGradient id="clayMeat" cx="35%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#D49A7A" />
            <stop offset="65%" stopColor="#A66A4C" />
            <stop offset="100%" stopColor="#7C4A32" />
          </radialGradient>
          <linearGradient id="bowlBlue" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#90E0EF" />
            <stop offset="100%" stopColor="#48CAE4" />
          </linearGradient>
        </defs>

        {/* Decorative Pastel Lanterns */}
        <g transform={`translate(145, 130) rotate(${Math.sin(step * 1.1) * 5})`}>
          <line x1="0" y1="-130" x2="0" y2="-45" stroke="#B07D62" strokeWidth="8" />
          <ellipse cx="0" cy="0" rx="46" ry="52" fill="#FF8FA3" stroke="#FFFDF8" strokeWidth="8" />
          <rect x="-18" y="-58" width="36" height="14" rx="7" fill="#FFE066" />
          <rect x="-18" y="44" width="36" height="14" rx="7" fill="#FFE066" />
        </g>
        <g transform={`translate(655, 150) rotate(${-Math.sin(step * 1.1) * 5})`}>
          <line x1="0" y1="-150" x2="0" y2="-45" stroke="#B07D62" strokeWidth="8" />
          <ellipse cx="0" cy="0" rx="40" ry="46" fill="#FFE066" stroke="#FFFDF8" strokeWidth="8" />
          <rect x="-15" y="-52" width="30" height="12" rx="6" fill="#FF8FA3" />
          <rect x="-15" y="40" width="30" height="12" rx="6" fill="#FF8FA3" />
        </g>

        {/* Rising Clay Steam */}
        <g transform={`translate(0, ${-steamY})`} stroke="#FFFDF8" strokeWidth="16" strokeLinecap="round" fill="none" opacity="0.82">
          <path d="M 290 310 Q 265 265 295 225" />
          <path d="M 400 280 Q 430 235 395 195" />
          <path d="M 510 310 Q 485 265 515 225" />
        </g>

        {/* Broth & Cute Smiling Clay Meatballs */}
        <ellipse cx="400" cy="485" rx="255" ry="72" fill="#FFF1C1" stroke="#FFFDF8" strokeWidth="10" />
        <g transform={`translate(0, ${bounce})`}>
          <circle cx="290" cy="455" r="76" fill="url(#clayMeat)" stroke="#FFFDF8" strokeWidth="8" />
          <circle cx="505" cy="455" r="76" fill="url(#clayMeat)" stroke="#FFFDF8" strokeWidth="8" />
          <circle cx="400" cy="415" r="88" fill="url(#clayMeat)" stroke="#FFFDF8" strokeWidth="10" />
          {/* Cute Smiling Face on Center Bakso */}
          <circle cx="372" cy="405" r="9" fill="#3B2314" />
          <circle cx="428" cy="405" r="9" fill="#3B2314" />
          <circle cx="375" cy="401" r="3" fill="#FFFDF8" />
          <circle cx="431" cy="401" r="3" fill="#FFFDF8" />
          <ellipse cx="354" cy="422" rx="12" ry="7" fill="#FF8FA3" opacity="0.85" />
          <ellipse cx="446" cy="422" rx="12" ry="7" fill="#FF8FA3" opacity="0.85" />
          <path d="M 384 426 Q 400 444 416 426" stroke="#3B2314" strokeWidth="7" strokeLinecap="round" fill="none" />
        </g>

        {/* Pastel Sky-Blue Ceramic Bowl */}
        <path
          d="M 135 485 C 135 665 250 725 400 725 C 550 725 665 665 665 485 Z"
          fill="url(#bowlBlue)"
          stroke="#FFFDF8"
          strokeWidth="14"
        />
        <rect x="295" y="718" width="210" height="36" rx="18" fill="#00B4D8" stroke="#FFFDF8" strokeWidth="8" />
        <path d="M 205 560 Q 400 615 595 560" stroke="#FFFDF8" strokeWidth="12" strokeLinecap="round" fill="none" opacity="0.65" />
      </svg>
    </div>
  );
};

export const BaksoScene2Diorama: React.FC = () => {
  const step = useStopMotionStep();
  const poundY = (step % 4 < 2 ? -18 : 8);
  const heartScale = 1 + Math.sin(step * 1.5) * 0.08;

  return (
    <div
      className="relative flex h-full w-full items-center justify-center overflow-hidden"
      style={{
        background: "linear-gradient(180deg, #FFFBE6 0%, #FFE5EC 65%, #FFD6E0 100%)",
      }}
    >
      <svg viewBox="0 0 800 860" className="h-[88%] w-[88%] drop-shadow-[0_24px_30px_rgba(74,52,40,0.18)]">
        {/* Floating Warm Clay Heart (Bakti Meng Bo) */}
        <g transform={`translate(400, 195) scale(${heartScale})`}>
          <path
            d="M 0 68 C -105 -5 -105 -88 -48 -88 C -15 -88 0 -62 0 -46 C 0 -62 15 -88 48 -88 C 105 -88 105 -5 0 68 Z"
            fill="#FF758F"
            stroke="#FFFDF8"
            strokeWidth="12"
          />
          <ellipse cx="-38" cy="-42" rx="16" ry="10" fill="#FFFDF8" opacity="0.65" transform="rotate(-30 -38 -42)" />
        </g>

        {/* Wooden Pestle pounding gently on threes */}
        <g transform={`translate(430, ${380 + poundY}) rotate(22)`}>
          <rect x="-36" y="-145" width="72" height="230" rx="36" fill="#E6B89C" stroke="#FFFDF8" strokeWidth="10" />
        </g>

        {/* Soft Sculpted Meatballs around Mortar */}
        <circle cx="190" cy="675" r="52" fill="#B57A5B" stroke="#FFFDF8" strokeWidth="8" />
        <circle cx="615" cy="670" r="56" fill="#B57A5B" stroke="#FFFDF8" strokeWidth="8" />
        <circle cx="560" cy="725" r="44" fill="#C98D6C" stroke="#FFFDF8" strokeWidth="8" />

        {/* Pastel Clay Mortar (Lesung) */}
        <path
          d="M 190 480 C 190 660 280 720 400 720 C 520 720 610 660 610 480 Z"
          fill="#C8B6FF"
          stroke="#FFFDF8"
          strokeWidth="14"
        />
        <ellipse cx="400" cy="480" rx="210" ry="52" fill="#E7C6FF" stroke="#FFFDF8" strokeWidth="10" />
        <ellipse cx="400" cy="485" rx="145" ry="30" fill="#B57A5B" />
      </svg>
    </div>
  );
};

export const BaksoScene3Diorama: React.FC = () => {
  const step = useStopMotionStep();
  const cartBob = Math.sin(step * 1.8) * 5;
  const wheelRot = (step * 22) % 360;

  return (
    <div
      className="relative flex h-full w-full items-center justify-center overflow-hidden"
      style={{
        background: "linear-gradient(180deg, #E7F5FF 0%, #D8F3DC 68%, #B7E4C7 100%)",
      }}
    >
      <svg viewBox="0 0 800 860" className="h-[88%] w-[88%] drop-shadow-[0_24px_30px_rgba(74,52,40,0.18)]">
        {/* Road Shadow */}
        <ellipse cx="400" cy="745" rx="285" ry="26" fill="#74C69D" opacity="0.6" />

        <g transform={`translate(0, ${cartBob})`}>
          {/* Pastel Bakso Cart Canopy */}
          <path d="M 155 215 L 645 215 L 675 285 L 125 285 Z" fill="#FF8FA3" stroke="#FFFDF8" strokeWidth="12" strokeLinejoin="round" />
          <line x1="210" y1="285" x2="210" y2="430" stroke="#FFFDF8" strokeWidth="14" />
          <line x1="590" y1="285" x2="590" y2="430" stroke="#FFFDF8" strokeWidth="14" />

          {/* Glass Display Showcase */}
          <rect x="200" y="310" width="230" height="125" rx="22" fill="#E0FBFC" stroke="#FFFDF8" strokeWidth="10" />
          <circle cx="260" cy="390" r="24" fill="#B57A5B" />
          <circle cx="310" cy="390" r="24" fill="#B57A5B" />
          <circle cx="360" cy="390" r="24" fill="#B57A5B" />
          <rect x="255" y="340" width="110" height="22" rx="11" fill="#FFE066" />

          {/* Steaming Soup Pot */}
          <rect x="460" y="335" width="125" height="100" rx="20" fill="#CBD5E1" stroke="#FFFDF8" strokeWidth="10" />
          <path d="M 495 315 Q 485 285 505 265" stroke="#FFFDF8" strokeWidth="10" strokeLinecap="round" fill="none" />
          <path d="M 545 315 Q 555 285 535 265" stroke="#FFFDF8" strokeWidth="10" strokeLinecap="round" fill="none" />

          {/* Cart Body */}
          <rect x="165" y="430" width="470" height="205" rx="34" fill="#74C0FC" stroke="#FFFDF8" strokeWidth="14" />
          <rect x="205" y="470" width="390" height="125" rx="22" fill="#FFFDF8" opacity="0.88" />
          <circle cx="315" cy="532" r="34" fill="#FF7B54" />
          <circle cx="400" cy="532" r="34" fill="#FFE066" />
          <circle cx="485" cy="532" r="34" fill="#52B788" />

          {/* Push Handle */}
          <path d="M 635 465 L 700 465 L 700 500" stroke="#4A3428" strokeWidth="14" strokeLinecap="round" fill="none" />

          {/* Rolling Clay Wheels */}
          <g transform={`translate(265, 675) rotate(${wheelRot})`}>
            <circle cx="0" cy="0" r="58" fill="#4A3428" stroke="#FFFDF8" strokeWidth="10" />
            <circle cx="0" cy="0" r="22" fill="#FFE066" />
            <line x1="-45" y1="0" x2="45" y2="0" stroke="#FFFDF8" strokeWidth="8" />
            <line x1="0" y1="-45" x2="0" y2="45" stroke="#FFFDF8" strokeWidth="8" />
          </g>
          <g transform={`translate(535, 675) rotate(${wheelRot})`}>
            <circle cx="0" cy="0" r="58" fill="#4A3428" stroke="#FFFDF8" strokeWidth="10" />
            <circle cx="0" cy="0" r="22" fill="#FFE066" />
            <line x1="-45" y1="0" x2="45" y2="0" stroke="#FFFDF8" strokeWidth="8" />
            <line x1="0" y1="-45" x2="0" y2="45" stroke="#FFFDF8" strokeWidth="8" />
          </g>
        </g>
      </svg>
    </div>
  );
};

export const BaksoScene4Diorama: React.FC = () => {
  const step = useStopMotionStep();
  const starTilt = Math.sin(step * 1.5) * 12;

  return (
    <div
      className="relative flex h-full w-full items-center justify-center overflow-hidden"
      style={{
        background: "linear-gradient(180deg, #FFE8DF 0%, #FFF3D6 55%, #E6FCF5 100%)",
      }}
    >
      <svg viewBox="0 0 800 840" className="h-[88%] w-[88%] drop-shadow-[0_24px_30px_rgba(74,52,40,0.22)]">
        <defs>
          <radialGradient id="baksoBig" cx="35%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#D49A7A" />
            <stop offset="65%" stopColor="#A66A4C" />
            <stop offset="100%" stopColor="#7C4A32" />
          </radialGradient>
        </defs>

        {/* Overhead Peach Clay Bowl */}
        <circle cx="400" cy="450" r="315" fill="#FFADAD" stroke="#FFFDF8" strokeWidth="16" />
        <circle cx="400" cy="450" r="262" fill="#FFF1C1" stroke="#FFD6A5" strokeWidth="8" />

        {/* Yellow Clay Noodles */}
        <g stroke="#FFD166" strokeWidth="18" strokeLinecap="round" fill="none">
          <path d="M 215 470 Q 280 560 360 535 T 520 555" />
          <path d="M 235 520 Q 320 605 425 575 T 565 510" />
          <path d="M 245 390 Q 315 315 415 340 T 565 395" />
        </g>

        {/* Green Sawi Leaves & Fried Tofu */}
        <ellipse cx="245" cy="365" rx="68" ry="38" fill="#52B788" stroke="#FFFDF8" strokeWidth="6" transform="rotate(-24 245 365)" />
        <rect x="495" y="495" width="96" height="82" rx="20" fill="#F4A261" stroke="#FFFDF8" strokeWidth="8" transform="rotate(14 543 536)" />

        {/* Giant Clay Bakso Urat + Mini Bakso */}
        <circle cx="375" cy="435" r="102" fill="url(#baksoBig)" stroke="#FFFDF8" strokeWidth="10" />
        <circle cx="520" cy="365" r="68" fill="url(#baksoBig)" stroke="#FFFDF8" strokeWidth="8" />
        <circle cx="290" cy="545" r="64" fill="url(#baksoBig)" stroke="#FFFDF8" strokeWidth="8" />

        {/* Spicy Red Sambal Swirl & Scallions */}
        <circle cx="435" cy="560" r="42" fill="#FF595E" stroke="#FFFDF8" strokeWidth="6" />
        <g fill="#40916C">
          <circle cx="355" cy="390" r="11" />
          <circle cx="415" cy="465" r="11" />
          <circle cx="505" cy="345" r="10" />
          <circle cx="285" cy="525" r="10" />
        </g>

        {/* Floating Golden Stars */}
        <g transform={`translate(135, 195) rotate(${starTilt})`}>
          <polygon
            points="0,-34 10,-10 36,-10 15,6 22,32 0,16 -22,32 -15,6 -36,-10 -10,-10"
            fill="#FFE066"
            stroke="#FFFDF8"
            strokeWidth="6"
            strokeLinejoin="round"
          />
        </g>
        <g transform={`translate(665, 200) rotate(${-starTilt})`}>
          <polygon
            points="0,-28 8,-8 30,-8 12,5 18,26 0,14 -18,26 -12,5 -30,-8 -8,-8"
            fill="#FFE066"
            stroke="#FFFDF8"
            strokeWidth="5"
            strokeLinejoin="round"
          />
        </g>
      </svg>
    </div>
  );
};
