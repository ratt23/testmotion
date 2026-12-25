import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { EduClayScene } from "./components/EduClayScene";
import { KYBER_SPACE_SEGMENTS } from "./data/kyberSpaceScenes";

export const KyberGalaxySpaceClay: React.FC = () => {
  const [s0, s1, s2, s3] = KYBER_SPACE_SEGMENTS;

  const start1 = s0.durationInFrames;
  const start2 = start1 + s1.durationInFrames;
  const start3 = start2 + s2.durationInFrames;

  return (
    <AbsoluteFill className="font-sans antialiased">
      <Sequence durationInFrames={s0.durationInFrames} name="01 Hook AI di Orbit">
        <EduClayScene segment={s0} />
      </Sequence>
      <Sequence
        from={start1}
        durationInFrames={s1.durationInFrames}
        name="02 Kyber Galaxy NVL72"
      >
        <EduClayScene segment={s1} />
      </Sequence>
      <Sequence
        from={start2}
        durationInFrames={s2.durationInFrames}
        name="03 Manfaat di Orbit"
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
