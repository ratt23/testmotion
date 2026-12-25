import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { EduClayScene } from "./components/EduClayScene";
import {
  Android18Scene1Diorama,
  Android18Scene2Diorama,
  Android18Scene3Diorama,
  Android18Scene4Diorama,
} from "./components/Android18Dioramas";
import { ANDROID18_SEGMENTS } from "./data/android18Scenes";

export const Android18Beta1Clay: React.FC = () => {
  const [s0, s1, s2, s3] = ANDROID18_SEGMENTS;

  const start1 = s0.durationInFrames;
  const start2 = start1 + s1.durationInFrames;
  const start3 = start2 + s2.durationInFrames;

  return (
    <AbsoluteFill className="font-sans antialiased">
      <Sequence durationInFrames={s0.durationInFrames} name="01 Hook Android 18 Beta 1">
        <EduClayScene segment={s0} customVisual={<Android18Scene1Diorama />} />
      </Sequence>
      <Sequence
        from={start1}
        durationInFrames={s1.durationInFrames}
        name="02 Perangkat & Siklus 2 Minggu"
      >
        <EduClayScene segment={s1} customVisual={<Android18Scene2Diorama />} />
      </Sequence>
      <Sequence
        from={start2}
        durationInFrames={s2.durationInFrames}
        name="03 Perubahan Sistem & Fitur Awal"
      >
        <EduClayScene segment={s2} customVisual={<Android18Scene3Diorama />} />
      </Sequence>
      <Sequence
        from={start3}
        durationInFrames={s3.durationInFrames}
        name="04 Penutup & CTA"
      >
        <EduClayScene segment={s3} customVisual={<Android18Scene4Diorama />} />
      </Sequence>
    </AbsoluteFill>
  );
};
