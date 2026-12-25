import React from "react";
import { useCurrentFrame } from "remotion";

const useStopMotionStep = () => {
  const frame = useCurrentFrame();
  return Math.floor(frame / 3);
};

export const DadarScene1Diorama: React.FC = () => {
  const step = useStopMotionStep();
  const bob = Math.sin(step * 1.5) * 7;
  const starTilt = Math.sin(step * 1.3) * 10;

  return (
    <div
      className="relative flex h-full w-full items-center justify-center overflow-hidden"
      style={{
        background: "linear-gradient(180deg, #E6FCF5 0%, #FFF7E8 65%, #FFE8D6 100%)",
      }}
    >
      <svg viewBox="0 0 800 860" className="h-[88%] w-[88%] drop-shadow-[0_24px_30px_rgba(74,52,40,0.2)]">
        <defs>
          <linearGradient id="pandanSkin" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#74C69D" />
            <stop offset="65%" stopColor="#52B788" />
            <stop offset="100%" stopColor="#40916C" />
          </linearGradient>
        </defs>

        {/* Floating Golden Clay Stars */}
        <g transform={`translate(140, 175) rotate(${starTilt})`}>
          <polygon
            points="0,-32 9,-9 34,-9 14,6 21,30 0,15 -21,30 -14,6 -34,-9 -9,-9"
            fill="#FFE066"
            stroke="#FFFDF8"
            strokeWidth="6"
            strokeLinejoin="round"
          />
        </g>
        <g transform={`translate(665, 200) rotate(${-starTilt})`}>
          <polygon
            points="0,-26 8,-7 28,-7 12,5 17,24 0,12 -17,24 -12,5 -28,-7 -8,-7"
            fill="#FFE066"
            stroke="#FFFDF8"
            strokeWidth="5"
            strokeLinejoin="round"
          />
        </g>

        {/* Pastel Peach Ceramic Plate */}
        <ellipse cx="400" cy="645" rx="310" ry="96" fill="#FFD8BE" stroke="#FFFDF8" strokeWidth="14" />
        <ellipse cx="400" cy="640" rx="245" ry="66" fill="#FFF1E6" />

        {/* Cute Pandan Leaves behind rolls */}
        <ellipse cx="215" cy="560" rx="115" ry="34" fill="#40916C" stroke="#FFFDF8" strokeWidth="8" transform="rotate(-22 215 560)" />
        <ellipse cx="585" cy="560" rx="115" ry="34" fill="#40916C" stroke="#FFFDF8" strokeWidth="8" transform="rotate(22 585 560)" />

        {/* Stacked Smiling Clay Dadar Gulung Rolls */}
        <g transform={`translate(0, ${bob})`}>
          {/* Bottom Left Roll */}
          <rect x="175" y="485" width="235" height="128" rx="64" fill="url(#pandanSkin)" stroke="#FFFDF8" strokeWidth="10" />
          <circle cx="235" cy="549" r="44" fill="#B7E4C7" />
          <circle cx="235" cy="549" r="24" fill="#A66A4C" />

          {/* Bottom Right Roll */}
          <rect x="395" y="485" width="235" height="128" rx="64" fill="url(#pandanSkin)" stroke="#FFFDF8" strokeWidth="10" />
          <circle cx="568" cy="549" r="44" fill="#B7E4C7" />
          <circle cx="568" cy="549" r="24" fill="#A66A4C" />

          {/* Top Smiling Hero Dadar Gulung Roll */}
          <rect x="265" y="345" width="270" height="150" rx="75" fill="url(#pandanSkin)" stroke="#FFFDF8" strokeWidth="12" />
          {/* Cute Porous Crepe Dots */}
          <g fill="#2D6A4F" opacity="0.28">
            <circle cx="320" cy="390" r="8" />
            <circle cx="485" cy="385" r="7" />
            <circle cx="465" cy="455" r="8" />
            <circle cx="335" cy="455" r="6" />
          </g>
          {/* Smiling Face */}
          <circle cx="368" cy="415" r="10" fill="#3B2314" />
          <circle cx="432" cy="415" r="10" fill="#3B2314" />
          <circle cx="371" cy="411" r="3.5" fill="#FFFDF8" />
          <circle cx="435" cy="411" r="3.5" fill="#FFFDF8" />
          <ellipse cx="348" cy="432" rx="13" ry="7" fill="#FF8FA3" opacity="0.85" />
          <ellipse cx="452" cy="432" rx="13" ry="7" fill="#FF8FA3" opacity="0.85" />
          <path d="M 384 434 Q 400 452 416 434" stroke="#3B2314" strokeWidth="7" strokeLinecap="round" fill="none" />
        </g>
      </svg>
    </div>
  );
};

export const DadarScene2Diorama: React.FC = () => {
  const step = useStopMotionStep();
  const dropY = (step % 5) * 28;
  const leafSway = Math.sin(step * 1.4) * 6;

  return (
    <div
      className="relative flex h-full w-full items-center justify-center overflow-hidden"
      style={{
        background: "linear-gradient(180deg, #D8F3DC 0%, #E7F5FF 65%, #FFFDF8 100%)",
      }}
    >
      <svg viewBox="0 0 800 860" className="h-[88%] w-[88%] drop-shadow-[0_24px_30px_rgba(74,52,40,0.18)]">
        {/* Fresh Sculpted Pandan & Suji Leaves */}
        <g transform={`translate(400, 210) rotate(${leafSway})`}>
          <path d="M -220 45 Q -60 -95 25 -15 Q -65 75 -220 45 Z" fill="#40916C" stroke="#FFFDF8" strokeWidth="10" />
          <path d="M 220 35 Q 70 -105 -20 -10 Q 75 80 220 35 Z" fill="#52B788" stroke="#FFFDF8" strokeWidth="10" />
          <path d="M 0 -130 Q 45 -35 0 55 Q -45 -35 0 -130 Z" fill="#74C69D" stroke="#FFFDF8" strokeWidth="10" />
        </g>

        {/* Falling Emerald Pandan Extract Droplet */}
        <g transform={`translate(400, ${320 + dropY})`}>
          <path
            d="M 0 -30 C 26 6 26 32 0 32 C -26 32 -26 6 0 -30 Z"
            fill="#40916C"
            stroke="#FFFDF8"
            strokeWidth="7"
          />
        </g>

        {/* Wooden Whisk */}
        <g transform={`translate(495, 455) rotate(${18 + leafSway * 1.2})`}>
          <rect x="-18" y="-120" width="36" height="150" rx="18" fill="#E6B89C" stroke="#FFFDF8" strokeWidth="8" />
        </g>

        {/* Cream Clay Mixing Bowl with Green Pandan Batter */}
        <path
          d="M 155 490 C 155 675 260 735 400 735 C 540 735 645 675 645 490 Z"
          fill="#FFFDF8"
          stroke="#FFE066"
          strokeWidth="14"
        />
        <ellipse cx="400" cy="490" rx="245" ry="60" fill="#74C69D" stroke="#FFFDF8" strokeWidth="10" />
        <ellipse cx="355" cy="485" rx="52" ry="16" fill="#B7E4C7" opacity="0.8" />
      </svg>
    </div>
  );
};

export const DadarScene3Diorama: React.FC = () => {
  const step = useStopMotionStep();
  const flameScale = 0.92 + (step % 3) * 0.1;
  const stirX = Math.sin(step * 1.7) * 14;

  return (
    <div
      className="relative flex h-full w-full items-center justify-center overflow-hidden"
      style={{
        background: "linear-gradient(180deg, #FFF3D6 0%, #FFE3DC 65%, #FFD6BA 100%)",
      }}
    >
      <svg viewBox="0 0 800 860" className="h-[88%] w-[88%] drop-shadow-[0_24px_30px_rgba(74,52,40,0.18)]">
        {/* Half Coconut Clay Piece */}
        <g transform="translate(215, 250) rotate(-14)">
          <circle cx="0" cy="0" r="95" fill="#8D5524" stroke="#FFFDF8" strokeWidth="10" />
          <circle cx="0" cy="0" r="74" fill="#FFFDF8" />
          <circle cx="0" cy="0" r="46" fill="#E7F5FF" />
        </g>

        {/* Palm Sugar (Gula Merah) Clay Cylinder */}
        <g transform="translate(575, 245) rotate(12)">
          <rect x="-78" y="-56" width="156" height="112" rx="34" fill="#9C5621" stroke="#FFFDF8" strokeWidth="10" />
          <ellipse cx="0" cy="-42" rx="74" ry="24" fill="#C87A38" />
        </g>

        {/* Playful Sculpted Clay Flames under Pan */}
        <g transform={`translate(400, 695) scale(${flameScale})`}>
          <path d="M -85 45 Q -65 -35 -35 15 Q 0 -75 35 15 Q 65 -35 85 45 Z" fill="#FF7B54" stroke="#FFFDF8" strokeWidth="8" />
          <path d="M -45 45 Q 0 -25 45 45 Z" fill="#FFE066" />
        </g>

        {/* Wooden Spatula stirring Unti */}
        <g transform={`translate(${435 + stirX}, 440) rotate(24)`}>
          <rect x="-22" y="-120" width="44" height="175" rx="22" fill="#E6B89C" stroke="#FFFDF8" strokeWidth="8" />
        </g>

        {/* Pastel Coral Frying Pan with Caramelized Unti Kelapa */}
        <rect x="575" y="510" width="145" height="44" rx="22" fill="#4A3428" stroke="#FFFDF8" strokeWidth="8" />
        <path
          d="M 155 510 C 155 625 245 660 390 660 C 535 660 620 625 620 510 Z"
          fill="#FF8FA3"
          stroke="#FFFDF8"
          strokeWidth="12"
        />
        <ellipse cx="388" cy="510" rx="232" ry="58" fill="#B5651D" stroke="#FFFDF8" strokeWidth="10" />
        {/* Grated Coconut Shavings */}
        <g fill="#F4C98E" opacity="0.88">
          <ellipse cx="305" cy="505" rx="22" ry="9" transform="rotate(-12 305 505)" />
          <ellipse cx="385" cy="522" rx="24" ry="9" transform="rotate(14 385 522)" />
          <ellipse cx="465" cy="500" rx="22" ry="9" transform="rotate(-18 465 500)" />
          <ellipse cx="345" cy="488" rx="20" ry="8" transform="rotate(8 345 488)" />
        </g>
      </svg>
    </div>
  );
};

export const DadarScene4Diorama: React.FC = () => {
  const step = useStopMotionStep();
  const starTilt = Math.sin(step * 1.5) * 12;
  const steamY = (step % 6) * 5;

  return (
    <div
      className="relative flex h-full w-full items-center justify-center overflow-hidden"
      style={{
        background: "linear-gradient(180deg, #FFE8DF 0%, #FFF3D6 55%, #E6FCF5 100%)",
      }}
    >
      <svg viewBox="0 0 800 840" className="h-[88%] w-[88%] drop-shadow-[0_24px_30px_rgba(74,52,40,0.2)]">
        {/* Pastel Sky-Blue Serving Tray */}
        <rect x="95" y="255" width="610" height="445" rx="72" fill="#A5D8FF" stroke="#FFFDF8" strokeWidth="16" />
        <rect x="135" y="295" width="530" height="365" rx="48" fill="#E7F5FF" />

        {/* Classic Pandan Roll Slice */}
        <g transform="translate(275, 420)">
          <circle cx="0" cy="0" r="88" fill="#52B788" stroke="#FFFDF8" strokeWidth="10" />
          <circle cx="0" cy="0" r="62" fill="#B7E4C7" />
          <circle cx="0" cy="0" r="38" fill="#9C5621" />
        </g>

        {/* Chocolate Modern Roll Slice */}
        <g transform="translate(495, 405)">
          <circle cx="0" cy="0" r="84" fill="#8D5524" stroke="#FFFDF8" strokeWidth="10" />
          <circle cx="0" cy="0" r="58" fill="#C87A38" />
          <circle cx="0" cy="0" r="34" fill="#4A2C11" />
        </g>

        {/* Cheese & Vanilla Vla Roll Slice */}
        <g transform="translate(385, 565)">
          <circle cx="0" cy="0" r="86" fill="#FFD166" stroke="#FFFDF8" strokeWidth="10" />
          <circle cx="0" cy="0" r="60" fill="#FFF3B0" />
          <circle cx="0" cy="0" r="34" fill="#FFFDF8" />
        </g>

        {/* Steaming Mini Tea Cup */}
        <g transform={`translate(585, 575)`}>
          <circle cx="0" cy="0" r="58" fill="#FF8FA3" stroke="#FFFDF8" strokeWidth="10" />
          <circle cx="0" cy="0" r="38" fill="#D97706" />
          <path d="M -12 -70 Q -22 -95 -5 -115" transform={`translate(0, ${-steamY})`} stroke="#FFFDF8" strokeWidth="10" strokeLinecap="round" fill="none" />
          <path d="M 16 -70 Q 26 -95 10 -115" transform={`translate(0, ${-steamY})`} stroke="#FFFDF8" strokeWidth="10" strokeLinecap="round" fill="none" />
        </g>

        {/* Floating Golden Stars */}
        <g transform={`translate(140, 175) rotate(${starTilt})`}>
          <polygon
            points="0,-34 10,-10 36,-10 15,6 22,32 0,16 -22,32 -15,6 -36,-10 -10,-10"
            fill="#FFE066"
            stroke="#FFFDF8"
            strokeWidth="6"
            strokeLinejoin="round"
          />
        </g>
        <g transform={`translate(665, 170) rotate(${-starTilt})`}>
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
