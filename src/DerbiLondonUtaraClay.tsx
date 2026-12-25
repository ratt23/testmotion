import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { EduClayScene } from "./components/EduClayScene";
import {
  SpursArsenalScene1Diorama,
  SpursArsenalScene2Diorama,
  SpursArsenalScene3Diorama,
  SpursArsenalScene4Diorama,
} from "./components/SpursArsenalDioramas";
import { SPURS_ARSENAL_SEGMENTS } from "./data/spursArsenalScenes";

export const DerbiLondonUtaraClay: React.FC = () => {
  const [s0, s1, s2, s3] = SPURS_ARSENAL_SEGMENTS;

  const start1 = s0.durationInFrames;
  const start2 = start1 + s1.durationInFrames;
  const start3 = start2 + s2.durationInFrames;

  return (
    <AbsoluteFill className="font-sans antialiased">
      <Sequence durationInFrames={s0.durationInFrames} name="01 Hook Derbi London Utara">
        <EduClayScene segment={s0} customVisual={<SpursArsenalScene1Diorama />} />
      </Sequence>
      <Sequence
        from={start1}
        durationInFrames={s1.durationInFrames}
        name="02 Jalannya Laga 1-1"
      >
        <EduClayScene segment={s1} customVisual={<SpursArsenalScene2Diorama />} />
      </Sequence>
      <Sequence
        from={start2}
        durationInFrames={s2.durationInFrames}
        name="03 Mentalitas Baru Spurs"
      >
        <EduClayScene segment={s2} customVisual={<SpursArsenalScene3Diorama />} />
      </Sequence>
      <Sequence
        from={start3}
        durationInFrames={s3.durationInFrames}
        name="04 Maaf ke Arteta & CTA"
      >
        <EduClayScene segment={s3} customVisual={<SpursArsenalScene4Diorama />} />
      </Sequence>
    </AbsoluteFill>
  );
};
