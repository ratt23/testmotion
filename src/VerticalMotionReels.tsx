import React from "react";
import { AbsoluteFill, Sequence, useVideoConfig } from "remotion";
import { BackgroundGrid } from "./components/BackgroundGrid";
import { TopZoneSlide } from "./components/TopZoneSlide";
import { DynamicCaptions } from "./components/DynamicCaptions";
import { AvatarZone } from "./components/AvatarZone";
import { SLIDES } from "./data/slides";

export type VerticalMotionReelsProps = {
  readonly hasAvatarVideo: boolean;
};

export const VerticalMotionReels: React.FC<VerticalMotionReelsProps> = ({
  hasAvatarVideo,
}) => {
  const { fps } = useVideoConfig();
  const sceneDuration = 10 * fps;

  return (
    <AbsoluteFill className="font-sans text-white antialiased">
      {/* Background: #0A0E17 + subtle fine grid */}
      <BackgroundGrid />

      {/* 3-Zone Vertical Layout (50% / 15% / 35% of 1920px) */}
      <AbsoluteFill className="flex flex-col">
        {/* ZONA ATAS: Tinggi 50% layar (960px) */}
        <div className="relative h-[50%] w-full overflow-hidden">
          <Sequence durationInFrames={sceneDuration} name="Slide 00">
            <TopZoneSlide slide={SLIDES[0]} />
          </Sequence>
          <Sequence
            from={sceneDuration}
            durationInFrames={sceneDuration}
            name="Slide 01"
          >
            <TopZoneSlide slide={SLIDES[1]} />
          </Sequence>
          <Sequence
            from={sceneDuration * 2}
            durationInFrames={sceneDuration}
            name="Slide 02"
          >
            <TopZoneSlide slide={SLIDES[2]} />
          </Sequence>
        </div>

        {/* ZONA TENGAH: Tinggi 15% layar (288px) */}
        <div className="relative h-[15%] w-full border-y border-slate-800/60 bg-[#0A0E17]/40">
          <DynamicCaptions />
        </div>

        {/* ZONA BAWAH: Tinggi 35% layar (672px) */}
        <div className="relative h-[35%] w-full">
          <AvatarZone hasAvatarVideo={hasAvatarVideo} />
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
