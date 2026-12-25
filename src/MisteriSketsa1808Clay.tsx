import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { EduClayScene } from "./components/EduClayScene";
import {
  Sketsa1808Scene1Diorama,
  Sketsa1808Scene2Diorama,
  Sketsa1808Scene3Diorama,
  Sketsa1808Scene4Diorama,
} from "./components/Sketsa1808Dioramas";
import { SKETSA_1808_SEGMENTS } from "./data/sketsa1808Scenes";

export const MisteriSketsa1808Clay: React.FC = () => {
  const [s0, s1, s2, s3] = SKETSA_1808_SEGMENTS;

  const start1 = s0.durationInFrames;
  const start2 = start1 + s1.durationInFrames;
  const start3 = start2 + s2.durationInFrames;

  const sourceLabel = "Sumber: Kompas.com";

  return (
    <AbsoluteFill className="font-sans antialiased">
      <Sequence durationInFrames={s0.durationInFrames} name="01 Hook Misteri 218 Tahun">
        <EduClayScene
          segment={s0}
          customVisual={<Sketsa1808Scene1Diorama />}
          sourceLabel={sourceLabel}
        />
      </Sequence>
      <Sequence
        from={start1}
        durationInFrames={s1.durationInFrames}
        name="02 Teka-Teki Buku Sketsa 1808"
      >
        <EduClayScene
          segment={s1}
          customVisual={<Sketsa1808Scene2Diorama />}
          sourceLabel={sourceLabel}
        />
      </Sequence>
      <Sequence
        from={start2}
        durationInFrames={s2.durationInFrames}
        name="03 Cara Kerja Detektif AI"
      >
        <EduClayScene
          segment={s2}
          customVisual={<Sketsa1808Scene3Diorama />}
          sourceLabel={sourceLabel}
        />
      </Sequence>
      <Sequence
        from={start3}
        durationInFrames={s3.durationInFrames}
        name="04 Penutup & CTA"
      >
        <EduClayScene
          segment={s3}
          customVisual={<Sketsa1808Scene4Diorama />}
          sourceLabel={sourceLabel}
        />
      </Sequence>
    </AbsoluteFill>
  );
};
