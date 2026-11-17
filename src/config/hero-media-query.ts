/* These queries match the generated landscape, tablet and portrait hero files.
   They live outside media.ts so client components do not pull the full media
   catalogue into the browser bundle. */
export const heroLandscapeQuery = "(orientation: landscape)";
export const heroTabletQuery = "(orientation: landscape) and (max-width: 1023px)";
export const heroPortraitQuery = "(orientation: portrait)";
