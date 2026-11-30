import { MediaImage } from "@/components/media/media-image";
import type { ImageMedia } from "@/config/media";
import { cn } from "@/lib/cn";

type MediaSlotProps = {
  item: ImageMedia;
  alt: string;
  note: string;
  className?: string;
};

export function MediaSlot({ item, alt, note, className }: MediaSlotProps) {
  return (
    <div
      className={cn(
        "[--pryvo-route-line:rgba(255,255,255,0.45)] [--pryvo-route-node:#60A5FA] [--pryvo-route-node-ring:#0F2547] relative aspect-[4/5] overflow-hidden rounded-[16px] border border-border bg-brand",
        className,
      )}
    >
      <MediaImage item={item} alt={alt} className="absolute inset-0 size-full" sizes="(max-width: 768px) 100vw, 45vw" />


      <div className="absolute inset-x-3 bottom-3 rounded-[10px] border border-white/15 bg-[#0F2547] px-3 py-2">
        <p className="type-body text-xs leading-5 text-white/85">{note}</p>
      </div>
    </div>
  );
}
