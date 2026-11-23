import { MediaImage } from "@/components/media/media-image";
import { RouteLine, RouteNode } from "@/components/ui/route";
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

      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute inset-4 rounded-[12px] border border-dashed border-white/25" />
        <div className="absolute inset-x-8 top-1/2 flex items-center gap-2">
          <RouteNode />
          <RouteLine className="flex-1" />
          <RouteNode live className="size-3" />
        </div>
        <div className="absolute inset-y-8 start-1/2 flex flex-col items-center gap-2">
          <RouteLine orientation="vertical" className="flex-1" />
        </div>
      </div>

      <div className="absolute inset-x-3 bottom-3 rounded-[10px] border border-white/15 bg-[#0F2547] px-3 py-2">
        <p className="type-body text-xs leading-5 text-white/85">{note}</p>
      </div>
    </div>
  );
}
