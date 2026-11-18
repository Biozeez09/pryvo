// Build time only. NEXT_PUBLIC_ALLOW_INDEXING is not a secret and defaults to false.
// Set it to true only when the public launch is approved. See DEPLOYMENT.md.
export const allowIndexing = process.env.NEXT_PUBLIC_ALLOW_INDEXING === "true";

export const indexingRobots = {
  index: allowIndexing,
  follow: true,
} as const;
