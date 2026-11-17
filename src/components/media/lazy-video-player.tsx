"use client";

import dynamic from "next/dynamic";

import type { AdvertMedia } from "@/config/media";

const VideoPlayer = dynamic(
  () => import("@/components/media/video-player").then((module) => module.VideoPlayer),
  {
    ssr: false,
    loading: () => (
      <div
        aria-hidden="true"
        className="border-border bg-brand aspect-video w-full animate-pulse rounded-tile border motion-reduce:animate-none"
      />
    ),
  },
);

type LazyVideoPlayerProps = {
  item: AdvertMedia;
  posterAlt: string;
  className?: string;
};

export function LazyVideoPlayer(props: LazyVideoPlayerProps) {
  return <VideoPlayer {...props} />;
}
