import { cn } from "@/lib/cn";

type RouteLineProps = {
  orientation?: "horizontal" | "vertical";
  className?: string;
};

/* Decorative route line. The dash and node styling comes from globals.css so
   every route uses the same 2px dash and round nodes in both directions. */
export function RouteLine({ orientation = "horizontal", className }: RouteLineProps) {
  const vertical = orientation === "vertical";

  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox={vertical ? "0 0 2 100" : "0 0 100 2"}
      preserveAspectRatio="none"
      className={cn("route-svg", vertical ? "h-full w-0.5" : "h-0.5 w-full", className)}
    >
      <path
        className="route-path"
        d={vertical ? "M1 0V100" : "M0 1H100"}
        pathLength={100}
        fill="none"
      />
    </svg>
  );
}

export function RouteNode({ live = false, className }: { live?: boolean; className?: string }) {
  if (live) {
    return <span aria-hidden="true" className={cn("live-dot block size-3", className)} />;
  }

  return <span aria-hidden="true" className={cn("route-node", className)} />;
}

export function LiveDot({ className }: { className?: string }) {
  return <span aria-hidden="true" className={cn("live-dot", className)} />;
}
