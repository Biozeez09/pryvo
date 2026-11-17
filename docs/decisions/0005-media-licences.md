# 0005: Media licences and temporary assets

## Status

Accepted on 2026-11-16.

## Context

The hero video and advert film are not fully licensed or documented. The site still needs to show the intended visual direction and must never use fake people, fake app screens or unlicensed files.

## Decision

Original supplied files stay unchanged in `media-source/`, which is git ignored. Served derivatives are generated into `public/` and recorded in `src/config/media.generated.json`. Every image slot in `src/config/media.ts` records its path, dimensions, alt key, recommended size, format and stock search terms. If a file is missing, show a neutral brand surface instead of a stock photo.

A temporary hero or advert frame may be used only when it is marked in `docs/MEDIA_TODO.md` and `docs/LICENSES.md`. Do not use a fake app screen, fake store badge, fake testimonial or a face without a model release.

## Consequences

The visual design can move before final media arrives. Production approval stays blocked until the licence, source URL, contributor and model release are recorded. Each new asset needs a manifest entry and a media todo update.

## Links

`docs/MEDIA_TODO.md`, `docs/LICENSES.md`, `docs/MEDIA_GUIDE.md`, `src/config/media.ts`
