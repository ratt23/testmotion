import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { EduClayScene } from "./components/EduClayScene";
import { KFC_SEGMENTS } from "./data/kfcScenes";

export const SejarahKfcClay: React.FC = () => {
  const [s0, s1, s2, s3] = KFC_SEGMENTS;

  const start1 = s0.durationInFrames;
  const start2 = start1 + s1.durationInFrames;
  const start3 = start2 + s2.durationInFrames;

  return (
    <AbsoluteFill className="font-sans antialiased">
      <Sequence durationInFrames={s0.durationInFrames} name="01 Hook Usia 65">
        <EduClayScene segment={s0} />
      </Sequence>
      <Sequence
        from={start1}
        durationInFrames={s1.durationInFrames}
        name="02 Pom Bensin 1930"
      >
        <EduClayScene segment={s1} />
      </Sequence>
      <Sequence
        from={start2}
        durationInFrames={s2.durationInFrames}
        name="03 Bangkrut & Bangkit"
      >
        <EduClayScene segment={s2} />
      </Sequence>
      <Sequence
        from={start3}
        durationInFrames={s3.durationInFrames}
        name="04 Mendunia & CTA"
      >
        <EduClayScene segment={s3} />
      </Sequence>
    </AbsoluteFill>
  );
};
