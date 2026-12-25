import React from "react";
import { AbsoluteFill, interpolate, Sequence, useCurrentFrame } from "remotion";
import { Arsenal5SeriScene } from "./components/Arsenal5SeriScene";
import { ARSENAL_5_SERI_SEGMENTS } from "./data/arsenal5SeriScenes";

const TopProgressBar: React.FC = () => {
  const frame = useCurrentFrame();

  let cursor = 0;
  const ranges = ARSENAL_5_SERI_SEGMENTS.map((seg) => {
    const start = cursor;
    cursor += seg.durationInFrames;
    return { id: seg.id, start, end: cursor };
  });

  return (
    <div className="pointer-events-none absolute inset-x-10 top-12 z-50 flex items-center gap-2.5">
      {ranges.map((r) => {
        const pct = interpolate(frame, [r.start, r.end], [0, 100], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
        return (
          <div
            key={r.id}
            className="h-2.5 flex-1 overflow-hidden rounded-full bg-white/25 shadow-[0_2px_10px_rgba(0,0,0,0.45)] backdrop-blur-sm"
          >
            <div
              className="h-full rounded-full"
              style={{
                width: `${pct}%`,
                background:
                  "linear-gradient(90deg, #EF4444 0%, #F59E0B 60%, #FFD700 100%)",
              }}
            />
          </div>
        );
      })}
    </div>
  );
};

export const Arsenal5SeriClay: React.FC = () => {
  const [s0, s1, s2, s3, s4] = ARSENAL_5_SERI_SEGMENTS;

  const start1 = s0.durationInFrames;
  const start2 = start1 + s1.durationInFrames;
  const start3 = start2 + s2.durationInFrames;
  const start4 = start3 + s3.durationInFrames;

  return (
    <AbsoluteFill className="bg-[#0A0E17] font-sans antialiased">
      <Sequence durationInFrames={s0.durationInFrames} name="01 Hook 5 Kali Seri">
        <Arsenal5SeriScene segment={s0} sceneIndex={0} />
      </Sequence>
      <Sequence
        from={start1}
        durationInFrames={s1.durationInFrames}
        name="02 Derbi London Utara 1-1"
      >
        <Arsenal5SeriScene segment={s1} sceneIndex={1} />
      </Sequence>
      <Sequence
        from={start2}
        durationInFrames={s2.durationInFrames}
        name="03 Klasemen Chance Missed"
      >
        <Arsenal5SeriScene segment={s2} sceneIndex={2} />
      </Sequence>
      <Sequence
        from={start3}
        durationInFrames={s3.durationInFrames}
        name="04 Respon Mikel Arteta"
      >
        <Arsenal5SeriScene segment={s3} sceneIndex={3} />
      </Sequence>
      <Sequence
        from={start4}
        durationInFrames={s4.durationInFrames}
        name="05 Real Madrid UCL & CTA"
      >
        <Arsenal5SeriScene segment={s4} sceneIndex={4} />
      </Sequence>

      <TopProgressBar />
    </AbsoluteFill>
  );
};
