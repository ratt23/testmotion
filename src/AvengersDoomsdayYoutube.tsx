import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { LandscapeClayScene } from "./components/LandscapeClayScene";
import { YT_DOOMSDAY_CHAPTERS } from "./data/ytDoomsdayScenes";

export const AvengersDoomsdayYoutube: React.FC = () => {
  const [c0, c1, c2, c3, c4] = YT_DOOMSDAY_CHAPTERS;

  const start1 = c0.durationInFrames;
  const start2 = start1 + c1.durationInFrames;
  const start3 = start2 + c2.durationInFrames;
  const start4 = start3 + c3.durationInFrames;

  return (
    <AbsoluteFill className="bg-black font-sans antialiased">
      <Sequence durationInFrames={c0.durationInFrames} name="Bab 1 Hook & Opening">
        <LandscapeClayScene chapter={c0} />
      </Sequence>
      <Sequence from={start1} durationInFrames={c1.durationInFrames} name="Bab 2 Anak Steve & Fantastic Four">
        <LandscapeClayScene chapter={c1} />
      </Sequence>
      <Sequence from={start2} durationInFrames={c2.durationInFrames} name="Bab 3 Peran Loki & Endgame Encore">
        <LandscapeClayScene chapter={c2} />
      </Sequence>
      <Sequence from={start3} durationInFrames={c3.durationInFrames} name="Bab 4 Dendam Doctor Doom">
        <LandscapeClayScene chapter={c3} />
      </Sequence>
      <Sequence from={start4} durationInFrames={c4.durationInFrames} name="Bab 5 Closing & CTA">
        <LandscapeClayScene chapter={c4} />
      </Sequence>
    </AbsoluteFill>
  );
};
