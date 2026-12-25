import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { CAPTION_PAGES } from "../data/slides";

export const DynamicCaptions: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const currentSec = frame / fps;

  const activePage =
    CAPTION_PAGES.find(
      (page) => currentSec >= page.startSec && currentSec < page.endSec,
    ) ?? CAPTION_PAGES[CAPTION_PAGES.length - 1];

  const pageStartFrame = Math.round(activePage.startSec * fps);
  const pageEntrance = spring({
    frame: Math.max(0, frame - pageStartFrame),
    fps,
    config: {
      damping: 14,
      stiffness: 200,
    },
  });

  const pageTranslateY = interpolate(pageEntrance, [0, 1], [18, 0]);

  return (
    <div className="flex h-full w-full items-center justify-center px-14">
      <div
        className="flex flex-wrap items-center justify-center gap-x-4 gap-y-3"
        style={{
          translate: `0px ${pageTranslateY}px`,
        }}
      >
        {activePage.words.map((word) => {
          const isActive =
            currentSec >= word.startSec && currentSec < word.endSec;

          const wordStartFrame = Math.round(word.startSec * fps);
          const popSpring = isActive
            ? spring({
                frame: Math.max(0, frame - wordStartFrame),
                fps,
                config: {
                  damping: 12,
                  stiffness: 240,
                },
              })
            : 0;

          const wordScale = isActive
            ? interpolate(popSpring, [0, 1], [0.92, 1.06])
            : 1;

          return (
            <span
              key={`${activePage.startSec}-${word.text}`}
              className="inline-block rounded-2xl px-5 py-2 text-[58px] leading-none font-black tracking-tight uppercase"
              style={{
                backgroundColor: isActive ? "#2563EB" : "transparent",
                color: isActive ? "#FFFFFF" : "rgba(226, 232, 240, 0.85)",
                scale: `${wordScale}`,
                boxShadow: isActive
                  ? "0 10px 28px rgba(37, 99, 235, 0.5)"
                  : "none",
              }}
            >
              {word.text}
            </span>
          );
        })}
      </div>
    </div>
  );
};
