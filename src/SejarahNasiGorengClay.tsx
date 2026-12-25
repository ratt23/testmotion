import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { ClayScene } from "./components/ClayScene";
import { NasiGorengClayPlate } from "./components/NasiGorengClayPlate";
import { NASGOR_SCENES } from "./data/nasgorScenes";

export const SejarahNasiGorengClay: React.FC = () => {
  const s0 = NASGOR_SCENES[0];
  const s1 = NASGOR_SCENES[1];
  const s2 = NASGOR_SCENES[2];
  const s3 = NASGOR_SCENES[3];

  const start1 = s0.durationInFrames;
  const start2 = start1 + s1.durationInFrames;
  const start3 = start2 + s2.durationInFrames;

  return (
    <AbsoluteFill className="font-sans antialiased">
      <Sequence durationInFrames={s0.durationInFrames} name="01 Asal Tiongkok">
        <ClayScene scene={s0} />
      </Sequence>
      <Sequence
        from={start1}
        durationInFrames={s1.durationInFrames}
        name="02 Anti Mubazir"
      >
        <ClayScene scene={s1} />
      </Sequence>
      <Sequence
        from={start2}
        durationInFrames={s2.durationInFrames}
        name="03 Kecap Manis"
      >
        <ClayScene scene={s2} />
      </Sequence>
      <Sequence
        from={start3}
        durationInFrames={s3.durationInFrames}
        name="04 Ikon Indonesia"
      >
        <ClayScene scene={s3} customVisual={<NasiGorengClayPlate />} />
      </Sequence>
    </AbsoluteFill>
  );
};
