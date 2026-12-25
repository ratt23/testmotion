import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import type { SlideItem } from "../data/slides";

type TopZoneSlideProps = {
  readonly slide: SlideItem;
};

const SPRING_CONFIG = {
  damping: 12,
  stiffness: 180,
};

export const TopZoneSlide: React.FC<TopZoneSlideProps> = ({ slide }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Entrance springs with damping: 12, stiffness: 180
  const numberSpring = spring({
    frame,
    fps,
    config: SPRING_CONFIG,
  });

  const titleSpring = spring({
    frame: Math.max(0, frame - 4),
    fps,
    config: SPRING_CONFIG,
  });

  const cardSpring = spring({
    frame: Math.max(0, frame - 10),
    fps,
    config: SPRING_CONFIG,
  });

  // Subtle exit fade on the final 10 frames of each 10-second sequence
  const totalFrames = 10 * fps;
  const exitOpacity = interpolate(
    frame,
    [totalFrames - 10, totalFrames],
    [1, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );

  const numberTranslateY = interpolate(numberSpring, [0, 1], [-40, 0]);
  const titleTranslateY = interpolate(titleSpring, [0, 1], [48, 0]);
  const cardTranslateY = interpolate(cardSpring, [0, 1], [80, 0]);
  const cardScale = interpolate(cardSpring, [0, 1], [0.92, 1]);

  return (
    <div
      className="flex h-full w-full flex-col justify-between px-16 pt-20 pb-8"
      style={{
        opacity: exitOpacity,
      }}
    >
      {/* Top Row: Large Slide Number + Pill Indicator */}
      <div className="flex items-start justify-between">
        <div
          className="flex items-baseline gap-4"
          style={{
            opacity: interpolate(numberSpring, [0, 1], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
            translate: `0px ${numberTranslateY}px`,
          }}
        >
          <span
            className="font-mono text-[112px] leading-none font-black tracking-tighter"
            style={{ color: "#2563EB" }}
          >
            {slide.number}
          </span>
          <div className="flex flex-col gap-1 pb-2">
            <span className="font-mono text-xl font-bold tracking-[0.22em] text-slate-400 uppercase">
              SLIDE
            </span>
            <div
              className="h-1.5 w-16 rounded-full"
              style={{ backgroundColor: "#2563EB" }}
            />
          </div>
        </div>

        {/* Step Indicator Dots */}
        <div
          className="mt-4 flex items-center gap-3 rounded-full border border-slate-700/70 bg-slate-900/80 px-5 py-2.5"
          style={{
            opacity: interpolate(numberSpring, [0, 1], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          <span
            className="h-3 w-3 rounded-full"
            style={{ backgroundColor: "#2563EB" }}
          />
          <span className="font-mono text-xl font-semibold tracking-wider text-slate-200">
            {slide.badge}
          </span>
        </div>
      </div>

      {/* Main Bold White Headline with Blue Box Keyword Highlight */}
      <div
        className="my-4"
        style={{
          opacity: interpolate(titleSpring, [0, 1], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          translate: `0px ${titleTranslateY}px`,
        }}
      >
        <h1 className="text-[66px] leading-[1.18] font-black tracking-tight text-white">
          <span>{slide.titleBefore}</span>
          <span
            className="inline-block rounded-2xl px-5 py-1.5 text-white shadow-[0_8px_32px_rgba(37,99,235,0.45)]"
            style={{ backgroundColor: "#2563EB" }}
          >
            {slide.titleHighlight}
          </span>
          <span>{slide.titleAfter}</span>
        </h1>
      </div>

      {/* Dark Mode Mock Browser / Terminal Window Card */}
      <div
        className="w-full overflow-hidden rounded-3xl border border-slate-700/80 bg-[#0F1624]/95 shadow-[0_24px_60px_rgba(0,0,0,0.55)]"
        style={{
          opacity: interpolate(cardSpring, [0, 1], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          translate: `0px ${cardTranslateY}px`,
          scale: `${cardScale}`,
        }}
      >
        {/* Window Top Bar */}
        <div className="flex items-center justify-between border-b border-slate-800 bg-[#131C2E] px-6 py-4">
          <div className="flex items-center gap-2.5">
            <span className="h-3.5 w-3.5 rounded-full bg-rose-500/90" />
            <span className="h-3.5 w-3.5 rounded-full bg-amber-400/90" />
            <span className="h-3.5 w-3.5 rounded-full bg-emerald-400/90" />
          </div>

          <div className="rounded-lg border border-slate-700/60 bg-[#0A0E17] px-5 py-1.5 font-mono text-lg text-slate-300">
            {slide.windowTitle}
          </div>

          <span className="font-mono text-base font-semibold text-slate-500 uppercase">
            {slide.windowType}
          </span>
        </div>

        {/* Command / URL Bar */}
        <div className="border-b border-slate-800/90 bg-[#0B101C] px-7 py-4">
          <p className="font-mono text-2xl font-medium text-blue-400">
            {slide.commandOrUrl}
          </p>
        </div>

        {/* Information Points */}
        <div className="flex flex-col gap-4 px-7 py-6">
          {slide.points.map((point, index) => {
            const itemSpring = spring({
              frame: Math.max(0, frame - (16 + index * 5)),
              fps,
              config: SPRING_CONFIG,
            });
            const itemX = interpolate(itemSpring, [0, 1], [-28, 0]);
            const itemOpacity = interpolate(itemSpring, [0, 1], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            });

            return (
              <div
                key={point.text}
                className="flex items-center gap-5 rounded-2xl border border-slate-800/90 bg-slate-900/75 px-5 py-4"
                style={{
                  opacity: itemOpacity,
                  translate: `${itemX}px 0px`,
                }}
              >
                <div
                  className="flex h-12 min-w-[64px] items-center justify-center rounded-xl px-3 font-mono text-2xl font-extrabold text-white"
                  style={{ backgroundColor: "rgba(37, 99, 235, 0.22)", border: "1px solid rgba(37, 99, 235, 0.65)" }}
                >
                  {point.tag}
                </div>
                <p className="text-[28px] leading-snug font-semibold text-slate-100">
                  {point.text}
                </p>
              </div>
            );
          })}
        </div>

        {/* Window Status Footer */}
        <div className="flex items-center justify-between border-t border-slate-800/90 bg-[#0B101C] px-7 py-3.5 font-mono text-lg text-slate-400">
          <span>{slide.footerNote}</span>
          <span className="font-bold" style={{ color: "#2563EB" }}>
            ● LIVE
          </span>
        </div>
      </div>
    </div>
  );
};
