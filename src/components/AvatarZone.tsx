import React from "react";
import { OffthreadVideo, staticFile } from "remotion";

type AvatarZoneProps = {
  readonly hasAvatarVideo: boolean;
};

export const AvatarZone: React.FC<AvatarZoneProps> = ({ hasAvatarVideo }) => {
  return (
    <div
      className="relative flex h-full w-full items-end justify-start pl-16 pt-4"
      style={{
        paddingBottom: 260,
        paddingRight: 130,
      }}
    >
      {/* Safe-Zone Avatar Container */}
      <div className="relative flex h-full w-full overflow-hidden rounded-3xl border border-slate-700/80 bg-[#0F1624]/85 shadow-[0_18px_50px_rgba(0,0,0,0.45)]">
        {hasAvatarVideo ? (
          <OffthreadVideo
            src={staticFile("avatar.mp4")}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-between px-10">
            {/* Avatar Silhouette Badge */}
            <div className="flex items-center gap-7">
              <div
                className="flex h-36 w-36 shrink-0 flex-col items-center justify-center rounded-full border-2"
                style={{
                  borderColor: "#2563EB",
                  backgroundColor: "rgba(37, 99, 235, 0.14)",
                }}
              >
                <div className="h-11 w-11 rounded-full bg-blue-400/90" />
                <div className="mt-2 h-10 w-20 rounded-t-full bg-blue-500/80" />
              </div>

              <div className="flex flex-col gap-2">
                <div className="flex items-center gap-3">
                  <span
                    className="rounded-lg px-3 py-1 font-mono text-lg font-bold text-white"
                    style={{ backgroundColor: "#2563EB" }}
                  >
                    AVATAR LAYER
                  </span>
                  <span className="font-mono text-lg text-slate-400">
                    &lt;OffthreadVideo /&gt;
                  </span>
                </div>
                <p className="text-3xl font-bold text-white">
                  Drop <span className="font-mono text-blue-400">public/avatar.mp4</span>
                </p>
                <p className="text-xl text-slate-400">
                  Aktifkan prop <span className="font-mono text-slate-200">hasAvatarVideo: true</span> di Root.tsx
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Safe-Zone Badge Overlay */}
        <div className="pointer-events-none absolute top-4 right-4 rounded-xl border border-slate-700/80 bg-[#0A0E17]/85 px-3.5 py-1.5 font-mono text-base font-semibold text-slate-300">
          SAFE-ZONE: B260 / R130
        </div>
      </div>
    </div>
  );
};
