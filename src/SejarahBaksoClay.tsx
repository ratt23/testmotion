import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { ClayScene } from "./components/ClayScene";
import {
  BaksoScene1Diorama,
  BaksoScene2Diorama,
  BaksoScene3Diorama,
  BaksoScene4Diorama,
} from "./components/BaksoClayDioramas";
import { BAKSO_SCENES } from "./data/baksoScenes";

export const SejarahBaksoClay: React.FC = () => {
  const s0 = BAKSO_SCENES[0];
  const s1 = BAKSO_SCENES[1];
  const s2 = BAKSO_SCENES[2];
  const s3 = BAKSO_SCENES[3];

  const start1 = s0.durationInFrames;
  const start2 = start1 + s1.durationInFrames;
  const start3 = start2 + s2.durationInFrames;

  return (
    <AbsoluteFill className="font-sans antialiased">
      <Sequence durationInFrames={s0.durationInFrames} name="01 Asal Hokkien">
        <ClayScene scene={s0} customVisual={<BaksoScene1Diorama />} />
      </Sequence>
      <Sequence
        from={start1}
        durationInFrames={s1.durationInFrames}
        name="02 Kisah Meng Bo"
      >
        <ClayScene scene={s1} customVisual={<BaksoScene2Diorama />} />
      </Sequence>
      <Sequence
        from={start2}
        durationInFrames={s2.durationInFrames}
        name="03 Adaptasi Halal"
      >
        <ClayScene scene={s2} customVisual={<BaksoScene3Diorama />} />
      </Sequence>
      <Sequence
        from={start3}
        durationInFrames={s3.durationInFrames}
        name="04 Sejuta Umat"
      >
        <ClayScene scene={s3} customVisual={<BaksoScene4Diorama />} />
      </Sequence>
    </AbsoluteFill>
  );
};
