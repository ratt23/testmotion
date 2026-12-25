import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { EduClayScene } from "./components/EduClayScene";
import {
  MadridVarScene1Diorama,
  MadridVarScene2Diorama,
  MadridVarScene3Diorama,
  MadridVarScene4Diorama,
} from "./components/MadridVarDioramas";
import { MADRID_VAR_SEGMENTS } from "./data/madridVarScenes";

export const MadridVarMourinhoClay: React.FC = () => {
  const [s0, s1, s2, s3] = MADRID_VAR_SEGMENTS;

  const start1 = s0.durationInFrames;
  const start2 = start1 + s1.durationInFrames;
  const start3 = start2 + s2.durationInFrames;

  const sourceLabel = "Sumber: Kompas.com";

  return (
    <AbsoluteFill className="font-sans antialiased">
      <Sequence durationInFrames={s0.durationInFrames} name="01 Hook Kartu Merah & VAR">
        <EduClayScene
          segment={s0}
          customVisual={<MadridVarScene1Diorama />}
          sourceLabel={sourceLabel}
        />
      </Sequence>
      <Sequence
        from={start1}
        durationInFrames={s1.durationInFrames}
        name="02 Drama 10 Pemain San Mames"
      >
        <EduClayScene
          segment={s1}
          customVisual={<MadridVarScene2Diorama />}
          sourceLabel={sourceLabel}
        />
      </Sequence>
      <Sequence
        from={start2}
        durationInFrames={s2.durationInFrames}
        name="03 Konsistensi VAR vs Elche"
      >
        <EduClayScene
          segment={s2}
          customVisual={<MadridVarScene3Diorama />}
          sourceLabel={sourceLabel}
        />
      </Sequence>
      <Sequence
        from={start3}
        durationInFrames={s3.durationInFrames}
        name="04 Klasemen & Next Arsenal UCL"
      >
        <EduClayScene
          segment={s3}
          customVisual={<MadridVarScene4Diorama />}
          sourceLabel={sourceLabel}
        />
      </Sequence>
    </AbsoluteFill>
  );
};
