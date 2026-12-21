"use client";

import { useState } from "react";
import PhoneFrame from "@/components/creator/PhoneFrame";
import type { IntroVideo } from "@/lib/creator";

type AboutVideoProps = {
  videos: IntroVideo[];
};

// Presentation video in a phone frame. The first video is the default; the
// other languages are chosen with the small selector below the frame.
export default function AboutVideo({ videos }: AboutVideoProps) {
  const [activeCode, setActiveCode] = useState(videos[0]?.code);
  const active = videos.find((video) => video.code === activeCode) ?? videos[0];

  if (!active) return null;

  return (
    <div>
      <PhoneFrame>
        {active.src ? (
          // key remounts the player on language change, which stops the old one
          <video
            key={active.code}
            src={active.src}
            poster={active.poster}
            controls
            playsInline
            preload="metadata"
            aria-label={`${active.title} (${active.language})`}
            className="h-full w-full object-cover"
          />
        ) : (
          <div
            aria-hidden="true"
            className="flex h-full w-full items-center justify-center p-4 text-center"
          >
            <span className="text-xs uppercase tracking-[0.2em] text-muted">
              Video 9:16 · {active.language}
            </span>
          </div>
        )}
      </PhoneFrame>

      {videos.length > 1 && (
        <div
          role="group"
          aria-label="Video language"
          className="mt-4 flex justify-center gap-2"
        >
          {videos.map((video) => {
            const isActive = video.code === active.code;

            return (
              <button
                key={video.code}
                type="button"
                aria-pressed={isActive}
                aria-label={video.language}
                onClick={() => setActiveCode(video.code)}
                className={`rounded-full border px-3 py-1 text-xs uppercase tracking-[0.15em] transition-colors duration-200 ${
                  isActive
                    ? "border-lavender-600 bg-lavender-50 text-lavender-600"
                    : "border-foreground/15 text-muted hover:border-lavender-400"
                }`}
              >
                {video.code}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
