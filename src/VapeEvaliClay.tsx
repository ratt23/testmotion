import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { EduClayScene } from "./components/EduClayScene";
import { VAPE_EVALI_SEGMENTS } from "./data/vapeEvaliScenes";

export const VapeEvaliClay: React.FC = () => {
  const [s0, s1, s2, s3, s4, s5] = VAPE_EVALI_SEGMENTS;

  const start1 = s0.durationInFrames;
  const start2 = start1 + s1.durationInFrames;
  const start3 = start2 + s2.durationInFrames;
  const start4 = start3 + s3.durationInFrames;
  const start5 = start4 + s4.durationInFrames;

  return (
    <AbsoluteFill className="font-sans antialiased">
      <Sequence durationInFrames={s0.durationInFrames} name="01 Hook Mitos Vape">
        <EduClayScene segment={s0} />
      </Sequence>
      <Sequence
        from={start1}
        durationInFrames={s1.durationInFrames}
        name="02 Miskonsepsi Uap Air"
      >
        <EduClayScene segment={s1} />
      </Sequence>
      <Sequence
        from={start2}
        durationInFrames={s2.durationInFrames}
        name="03 Sindrom EVALI"
      >
        <EduClayScene segment={s2} />
      </Sequence>
      <Sequence
        from={start3}
        durationInFrames={s3.durationInFrames}
        name="04 Paru Bocor Pneumotoraks"
      >
        <EduClayScene segment={s3} />
      </Sequence>
      <Sequence
        from={start4}
        durationInFrames={s4.durationInFrames}
        name="05 Red Flag IGD"
      >
        <EduClayScene segment={s4} />
      </Sequence>
      <Sequence
        from={start5}
        durationInFrames={s5.durationInFrames}
        name="06 Closing & CTA"
      >
        <EduClayScene segment={s5} />
      </Sequence>
    </AbsoluteFill>
  );
};
