import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { ClayScene } from "./components/ClayScene";
import { RISOLES_SCENES } from "./data/risolesScenes";

export const SejarahRisolesClay: React.FC = () => {
  const s0 = RISOLES_SCENES[0];
  const s1 = RISOLES_SCENES[1];
  const s2 = RISOLES_SCENES[2];
  const s3 = RISOLES_SCENES[3];

  const start1 = s0.durationInFrames;
  const start2 = start1 + s1.durationInFrames;
  const start3 = start2 + s2.durationInFrames;

  return (
    <AbsoluteFill className="font-sans antialiased">
      <Sequence durationInFrames={s0.durationInFrames} name="01 Asal Prancis">
        <ClayScene scene={s0} />
      </Sequence>
      <Sequence
        from={start1}
        durationInFrames={s1.durationInFrames}
        name="02 Arti Rissoler"
      >
        <ClayScene scene={s1} />
      </Sequence>
      <Sequence
        from={start2}
        durationInFrames={s2.durationInFrames}
        name="03 Masuk Nusantara"
      >
        <ClayScene scene={s2} />
      </Sequence>
      <Sequence
        from={start3}
        durationInFrames={s3.durationInFrames}
        name="04 Risoles Favorit"
      >
        <ClayScene scene={s3} />
      </Sequence>
    </AbsoluteFill>
  );
};
