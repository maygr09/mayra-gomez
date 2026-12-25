"use client";

import { useState } from "react";
import Image from "next/image";
import PhoneFrame from "@/components/creator/PhoneFrame";
import type { ResultCase } from "@/lib/creator";

type ResultVideoProps = {
  title: string;
  video: ResultCase["video"];
};

const fillClassName = "absolute inset-0 h-full w-full";

// 9:16 video in a phone frame. Never autoplays. A local mp4 is preferred;
// an embed is only loaded after the visitor clicks (no third-party scripts
// before that).
export default function ResultVideo({ title, video }: ResultVideoProps) {
  const [embedLoaded, setEmbedLoaded] = useState(false);

  return (
    <PhoneFrame>
      {video.src ? (
        <video
          src={video.src}
          poster={video.poster}
          controls
          playsInline
          preload="none"
          aria-label={title}
          className={`${fillClassName} bg-black object-cover`}
        />
      ) : video.embedUrl && embedLoaded ? (
        <iframe
          src={video.embedUrl}
          title={title}
          allow="encrypted-media; picture-in-picture"
          allowFullScreen
          className={`${fillClassName} bg-white`}
        />
      ) : video.embedUrl ? (
        <button
          type="button"
          onClick={() => setEmbedLoaded(true)}
          aria-label={`Play ${title}`}
          className={`${fillClassName} flex items-center justify-center`}
        >
          {video.poster && (
            <Image
              src={video.poster}
              alt=""
              fill
              sizes="(min-width: 768px) 16rem, 14rem"
              className="object-cover"
            />
          )}
          <span className="relative rounded-full bg-black/60 px-4 py-2 text-sm text-white">
            ▶ Play
          </span>
        </button>
      ) : (
        <span
          className={`${fillClassName} flex items-center justify-center text-xs uppercase tracking-[0.2em] text-muted`}
        >
          Video placeholder
        </span>
      )}
    </PhoneFrame>
  );
}
