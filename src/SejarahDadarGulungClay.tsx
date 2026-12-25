import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { ClayScene } from "./components/ClayScene";
import {
  DadarScene1Diorama,
  DadarScene2Diorama,
  DadarScene3Diorama,
  DadarScene4Diorama,
} from "./components/DadarGulungClayDioramas";
import { DADAR_SCENES } from "./data/dadarScenes";

export const SejarahDadarGulungClay: React.FC = () => {
  const s0 = DADAR_SCENES[0];
  const s1 = DADAR_SCENES[1];
  const s2 = DADAR_SCENES[2];
  const s3 = DADAR_SCENES[3];

  const start1 = s0.durationInFrames;
  const start2 = start1 + s1.durationInFrames;
  const start3 = start2 + s2.durationInFrames;

  return (
    <AbsoluteFill className="font-sans antialiased">
      <Sequence durationInFrames={s0.durationInFrames} name="01 Kue Klasik Jawa">
        <ClayScene scene={s0} customVisual={<DadarScene1Diorama />} />
      </Sequence>
      <Sequence
        from={start1}
        durationInFrames={s1.durationInFrames}
        name="02 Wangi Pandan"
      >
        <ClayScene scene={s1} customVisual={<DadarScene2Diorama />} />
      </Sequence>
      <Sequence
        from={start2}
        durationInFrames={s2.durationInFrames}
        name="03 Unti Gula Merah"
      >
        <ClayScene scene={s2} customVisual={<DadarScene3Diorama />} />
      </Sequence>
      <Sequence
        from={start3}
        durationInFrames={s3.durationInFrames}
        name="04 Makin Kekinian"
      >
        <ClayScene scene={s3} customVisual={<DadarScene4Diorama />} />
      </Sequence>
    </AbsoluteFill>
  );
};
