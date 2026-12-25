import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { EduClayScene } from "./components/EduClayScene";
import {
  MuBlokadeScene1Diorama,
  MuBlokadeScene2Diorama,
  MuBlokadeScene3Diorama,
  MuBlokadeScene4Diorama,
} from "./components/MuBlokadeDioramas";
import { MU_BLOKADE_SEGMENTS } from "./data/muBlokadeScenes";

export const MuBlokadeCarringtonClay: React.FC = () => {
  const [s0, s1, s2, s3, s4] = MU_BLOKADE_SEGMENTS;

  const start1 = s0.durationInFrames;
  const start2 = start1 + s1.durationInFrames;
  const start3 = start2 + s2.durationInFrames;
  const start4 = start3 + s3.durationInFrames;

  return (
    <AbsoluteFill className="font-sans antialiased">
      <Sequence durationInFrames={s0.durationInFrames} name="01 Hook Siaga Keamanan">
        <EduClayScene segment={s0} customVisual={<MuBlokadeScene1Diorama />} />
      </Sequence>
      <Sequence
        from={start1}
        durationInFrames={s1.durationInFrames}
        name="02 Kekecewaan Jelang Laga"
      >
        <EduClayScene segment={s1} customVisual={<MuBlokadeScene2Diorama />} />
      </Sequence>
      <Sequence
        from={start2}
        durationInFrames={s2.durationInFrames}
        name="03 Blokade Carrington"
      >
        <EduClayScene segment={s2} customVisual={<MuBlokadeScene3Diorama />} />
      </Sequence>
      <Sequence
        from={start3}
        durationInFrames={s3.durationInFrames}
        name="04 Menang 3-1 Old Trafford"
      >
        <EduClayScene segment={s3} customVisual={<MuBlokadeScene4Diorama />} />
      </Sequence>
      <Sequence
        from={start4}
        durationInFrames={s4.durationInFrames}
        name="05 Rumah CEO & Siaga Demo"
      >
        <EduClayScene segment={s4} />
      </Sequence>
    </AbsoluteFill>
  );
};
