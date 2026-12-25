import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { EduClayScene } from "./components/EduClayScene";
import { HUKUM4_SEGMENTS } from "./data/hukum4Scenes";

export const PenjelasanHukumPart4Clay: React.FC = () => {
  const s0 = HUKUM4_SEGMENTS[0];
  const s1 = HUKUM4_SEGMENTS[1];
  const s2 = HUKUM4_SEGMENTS[2];
  const s3 = HUKUM4_SEGMENTS[3];

  const start1 = s0.durationInFrames;
  const start2 = start1 + s1.durationInFrames;
  const start3 = start2 + s2.durationInFrames;

  return (
    <AbsoluteFill className="font-sans antialiased">
      <Sequence durationInFrames={s0.durationInFrames} name="01 Hook Part 4">
        <EduClayScene segment={s0} />
      </Sequence>
      <Sequence
        from={start1}
        durationInFrames={s1.durationInFrames}
        name="02 Beban Pembuktian"
      >
        <EduClayScene segment={s1} />
      </Sequence>
      <Sequence
        from={start2}
        durationInFrames={s2.durationInFrames}
        name="03 Reformasi Pengawasan"
      >
        <EduClayScene segment={s2} />
      </Sequence>
      <Sequence
        from={start3}
        durationInFrames={s3.durationInFrames}
        name="04 Teaser Part 5 Final"
      >
        <EduClayScene segment={s3} />
      </Sequence>
    </AbsoluteFill>
  );
};
