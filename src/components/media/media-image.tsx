import Image from "next/image";

import type { ImageMedia } from "@/config/media";
import { cn } from "@/lib/cn";

type MediaImageProps = {
  item: ImageMedia;
  alt: string;
  className?: string;
  sizes?: string;
  preload?: boolean;
  fill?: boolean;
};

export function MediaImage({
  item,
  alt,
  className,
  sizes = "100vw",
  preload = false,
  fill = false,
}: MediaImageProps) {
  if (!item.available) {
    return <div role="img" aria-label={alt} className={cn("media-fallback", className)} />;
  }

  if (fill) {
    return (
      <Image
        src={item.src}
        alt={alt}
        fill
        sizes={sizes}
        preload={preload}
        unoptimized
        className={className}
      />
    );
  }

  return (
    <Image
      src={item.src}
      alt={alt}
      width={item.width}
      height={item.height}
      sizes={sizes}
      preload={preload}
      unoptimized
      className={className}
    />
  );
}
