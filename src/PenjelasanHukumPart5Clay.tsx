import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { EduClayScene } from "./components/EduClayScene";
import { HUKUM5_SEGMENTS } from "./data/hukum5Scenes";

export const PenjelasanHukumPart5Clay: React.FC = () => {
  const s0 = HUKUM5_SEGMENTS[0];
  const s1 = HUKUM5_SEGMENTS[1];
  const s2 = HUKUM5_SEGMENTS[2];
  const s3 = HUKUM5_SEGMENTS[3];

  const start1 = s0.durationInFrames;
  const start2 = start1 + s1.durationInFrames;
  const start3 = start2 + s2.durationInFrames;

  return (
    <AbsoluteFill className="font-sans antialiased">
      <Sequence durationInFrames={s0.durationInFrames} name="01 Hook Final">
        <EduClayScene segment={s0} />
      </Sequence>
      <Sequence
        from={start1}
        durationInFrames={s1.durationInFrames}
        name="02 Benang Merah"
      >
        <EduClayScene segment={s1} />
      </Sequence>
      <Sequence
        from={start2}
        durationInFrames={s2.durationInFrames}
        name="03 Pesan Kunci"
      >
        <EduClayScene segment={s2} />
      </Sequence>
      <Sequence
        from={start3}
        durationInFrames={s3.durationInFrames}
        name="04 Penutup & CTA"
      >
        <EduClayScene segment={s3} />
      </Sequence>
    </AbsoluteFill>
  );
};
