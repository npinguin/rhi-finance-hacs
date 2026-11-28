# RHI Finance frontend corresponding source

Approval: GRANTED
License: GPL-3.0-only

Owner approval 2026-11-15: the domain-owned presentation source and combined
frontend are licensed GPL-3.0-only. This grant is limited to the frontend and
its corresponding source. The independently loaded backend/business logic
and Home Assistant adapters remain outside that frontend source grant.
Third-party rights remain unchanged.

**New canonical 2172 × 724 Hero acceptance (2026-11-22).** The shared
Premium-family Hero master is exactly 2172 × 724 px (3:1), with original
source provenance, focal/copy-safe metadata and owner-approved real HA
rendering. This replaces the former 2400 × 800 master rule; it does not
retroactively approve or rewrite existing packaged images. All five new domain-local 2172×724 WebP candidates are committed. Overview/Inventory originate at 2172×724; Usage/History/Settings are derived from 1672×941 sources and must not be labeled native masters.
All source/package byte changes and final visual sign-off remain separate
release evidence; HACS publication is not authorized by this change.

## Build inputs
- `finance-card.js`: domain presentation source.
- `build.mjs`: deterministic assembly into the integration's frontend.
- `vendor/rhi-ux-core.js` and `vendor/rhi-ux-core.css`: exact pinned Core artifacts.
- `CORE_LOCK.json`: version, source revision and hashes.

The original Core preferred source, license, build script, CSS, JavaScript and
branding asset are publicly accessible at the exact revision:
https://github.com/npinguin/rhi-ux-core/tree/72cdf6e3528c3d43bb324c863413d7fa96ef92a5

Run Core's build script there with Node.js >=20 to recreate the pinned inputs.
The complete license text is in the integration frontend folder. To reproduce
the final card from the public HACS checkout, run
`node frontend-source/build.mjs` at the repository root. This rebuilds only
the frontend; no backend source or compiler is needed.

## Finance Premium-family visual assets — candidate status only

Five distinct warm, photographic household Hero candidates are stored under `frontend/assets/heroes/` and mirrored byte-for-byte in the integration's packaged frontend, with exact 2172 × 724 WebP output dimensions, SHA1 blob identity, original source filenames, native source dimensions and left copy-safe/focal metadata in `manifest.json`.

- Overview and Inventory originate from distinct original 2172 × 724 generated scenes; no spatial enlargement.
- Usage, History and Settings originate from different 1672 × 941 images, then cropped and resized to 2172 × 724. **These are derived review renders, not native 2172 × 724 masters.** Before release approval the three must be replaced with original-compliant masters and exact new hashes; changing `status` is not sufficient.
- All five remain `candidate_unreviewed`; visual/rights provenance, exact HA screenshot acceptance at 390/1024/1600 widths, distinct Finance-tab relevance and owner sign-off remain open.

Prior reused Energy/Notifications artwork citations were replaced with actual locally generated assets and must not be cited as provenance for the new files. No HACS TEST, STABLE, Finance ledger migration or Wessels cutover follows from these draft images.
