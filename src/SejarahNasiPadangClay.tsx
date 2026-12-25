import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { ClayScene } from "./components/ClayScene";
import { PADANG_SCENES } from "./data/padangScenes";

export const SejarahNasiPadangClay: React.FC = () => {
  const s0 = PADANG_SCENES[0];
  const s1 = PADANG_SCENES[1];
  const s2 = PADANG_SCENES[2];
  const s3 = PADANG_SCENES[3];

  const start1 = s0.durationInFrames;
  const start2 = start1 + s1.durationInFrames;
  const start3 = start2 + s2.durationInFrames;

  return (
    <AbsoluteFill className="font-sans antialiased">
      <Sequence durationInFrames={s0.durationInFrames} name="01 Asal Minang">
        <ClayScene scene={s0} />
      </Sequence>
      <Sequence
        from={start1}
        durationInFrames={s1.durationInFrames}
        name="02 Budaya Merantau"
      >
        <ClayScene scene={s1} />
      </Sequence>
      <Sequence
        from={start2}
        durationInFrames={s2.durationInFrames}
        name="03 Gaya Hidang"
      >
        <ClayScene scene={s2} />
      </Sequence>
      <Sequence
        from={start3}
        durationInFrames={s3.durationInFrames}
        name="04 Mendunia"
      >
        <ClayScene scene={s3} />
      </Sequence>
    </AbsoluteFill>
  );
};
