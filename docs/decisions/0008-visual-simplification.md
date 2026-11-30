# 0008: Simplify decorative route motifs

## Status

Accepted on 26 November 2026.

## Context

The Route design language used a dashed line with a filled start dot and a ring end node in several decorative places. The motif appeared in the inner page hero band, the footer "On this page" row, the final call to action band, the film section and the 404 hero. Those placements repeated a process symbol where no process was being shown. The footer also used a logo block that made the four link groups look uneven.

## Decision

Remove the decorative route line and node pairs from all non process surfaces. Keep the motif only where it shows a process step, a timeline, a roadmap or a checklist. The inner page hero band, the footer, the final call to action band, the film section, the 404 hero, the home about image overlay, the FAQ trust tile, the media placeholder and the extra line under core process steps no longer show the motif.

The footer now has four equal columns in one row from 1024px: Move, On this page, Company and Legal. The logo, logo link, company name block and description are removed from the footer component and from `src/config/brand-media.ts`. The image files stay untouched. The bottom bar keeps the prelaunch status, translated copyright text, language switcher and theme toggle.

## Consequences

The decorative language is calmer and the link groups read as one balanced row. Existing route lines in process steps, timelines, roadmaps and checklists remain unchanged and still carry meaning. The heading count stays the same because the "On this page" heading moved into the four column grid. Footer screenshots and browser checks must cover 360, 390, 768, 1024 and 1440px in en, ha and ar, including RTL.

## Links

`src/components/pages/page-shell.tsx`, `src/components/layout/footer.tsx`, `src/components/home/cta.tsx`, `src/components/home/film.tsx`, `src/components/pages/not-found-content.tsx`, `src/config/brand-media.ts`, `docs/reviews/STAGE_3B_FIX_REVIEW.md`
