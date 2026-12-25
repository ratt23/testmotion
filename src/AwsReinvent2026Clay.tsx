import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { EduClayScene } from "./components/EduClayScene";
import { AWS_REINVENT_SEGMENTS } from "./data/awsReinventScenes";

export const AwsReinvent2026Clay: React.FC = () => {
  const [s0, s1, s2, s3, s4] = AWS_REINVENT_SEGMENTS;

  const start1 = s0.durationInFrames;
  const start2 = start1 + s1.durationInFrames;
  const start3 = start2 + s2.durationInFrames;
  const start4 = start3 + s3.durationInFrames;

  return (
    <AbsoluteFill className="font-sans antialiased">
      <Sequence durationInFrames={s0.durationInFrames} name="01 Hook re:Invent 2026">
        <EduClayScene segment={s0} />
      </Sequence>
      <Sequence
        from={start1}
        durationInFrames={s1.durationInFrames}
        name="02 Trainium4"
      >
        <EduClayScene segment={s1} />
      </Sequence>
      <Sequence
        from={start2}
        durationInFrames={s2.durationInFrames}
        name="03 Graviton5"
      >
        <EduClayScene segment={s2} />
      </Sequence>
      <Sequence
        from={start3}
        durationInFrames={s3.durationInFrames}
        name="04 Nitro v7"
      >
        <EduClayScene segment={s3} />
      </Sequence>
      <Sequence
        from={start4}
        durationInFrames={s4.durationInFrames}
        name="05 Penutup & CTA"
      >
        <EduClayScene segment={s4} />
      </Sequence>
    </AbsoluteFill>
  );
};
