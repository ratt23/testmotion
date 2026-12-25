import React from "react";
import { AbsoluteFill } from "remotion";

export const BackgroundGrid: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#0A0E17",
      }}
    >
      {/* Subtle fine grid lines */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(148, 163, 184, 0.07) 1px, transparent 1px), linear-gradient(to bottom, rgba(148, 163, 184, 0.07) 1px, transparent 1px)",
          backgroundSize: "54px 54px",
        }}
      />

      {/* Soft top-left blue ambient glow */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 20% 14%, rgba(37, 99, 235, 0.18) 0%, rgba(10, 14, 23, 0) 48%)",
        }}
      />

      {/* Soft bottom-right depth vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 82% 88%, rgba(37, 99, 235, 0.1) 0%, rgba(10, 14, 23, 0) 45%)",
        }}
      />
    </AbsoluteFill>
  );
};
