# vair-viewer

Preview deployment of the Vair accountancy website build. Served at `https://vair-viewer.nickvanderwolde.workers.dev/` — non-indexed (`noindex,nofollow` on all pages; `robots.txt` disallows all crawlers), no analytics, no tracking. Purpose: partner-conversation demo for Addy.

This is not the live vair.nl site. The holding-page Worker at `iuppi/vair-holding-page` continues to serve vair.nl. The live deploy at `vair.nl` is gated on the post-2026-06-22 partner-conversation outcome per `Norio/decisions/drafts/2026-05-26-vair-website-live-deploy.md` (DRAFT, GATED).

When the live deploy fires, the `noindex` meta tags and the blocking `robots.txt` in the canonical `build/` will be reverted by the live-deploy CC brief, and this preview Worker will be retired.
