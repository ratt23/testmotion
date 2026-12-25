import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { LandscapeClayScene } from "./components/LandscapeClayScene";
import { YT_POCHETTINO_CHAPTERS } from "./data/ytPochettinoScenes";

export const PochettinoMuYoutube: React.FC = () => {
  const [c0, c1, c2, c3, c4, c5] = YT_POCHETTINO_CHAPTERS;

  const start1 = c0.durationInFrames;
  const start2 = start1 + c1.durationInFrames;
  const start3 = start2 + c2.durationInFrames;
  const start4 = start3 + c3.durationInFrames;
  const start5 = start4 + c4.durationInFrames;

  return (
    <AbsoluteFill className="bg-[#090D16] font-sans antialiased">
      <Sequence durationInFrames={c0.durationInFrames} name="Bab 1 Hook & Opening">
        <LandscapeClayScene chapter={c0} />
      </Sequence>
      <Sequence from={start1} durationInFrames={c1.durationInFrames} name="Bab 2 Kronologi 4 Laga">
        <LandscapeClayScene chapter={c1} />
      </Sequence>
      <Sequence from={start2} durationInFrames={c2.durationInFrames} name="Bab 3 Kritik Carragher">
        <LandscapeClayScene chapter={c2} />
      </Sequence>
      <Sequence from={start3} durationInFrames={c3.durationInFrames} name="Bab 4 Taktik vs Mental">
        <LandscapeClayScene chapter={c3} />
      </Sequence>
      <Sequence from={start4} durationInFrames={c4.durationInFrames} name="Bab 5 vs Coventry City">
        <LandscapeClayScene chapter={c4} />
      </Sequence>
      <Sequence from={start5} durationInFrames={c5.durationInFrames} name="Bab 6 Closing & CTA">
        <LandscapeClayScene chapter={c5} />
      </Sequence>
    </AbsoluteFill>
  );
};
