# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com),
and this project adheres to [Semantic Versioning](https://semver.org).

## [Unreleased]
### Added
- Support for Payload 4 (tested with 4.0.0-beta.15). The peer dependency now accepts the Payload 4 betas, and Payload 3 keeps working with the same package. ([#38](https://github.com/scorpio-99/payload-better-editor/issues/38))
### Fixed
- The editor, its toggle button and the settings banner lost their colors on Payload 4, which renamed the admin theme variables. ([#38](https://github.com/scorpio-99/payload-better-editor/issues/38))
- Blocks referenced by slug in a field's `blocks`, as Payload 4 allows, are now found by the editor. ([#38](https://github.com/scorpio-99/payload-better-editor/issues/38))
- Adding an array row on Payload 4 no longer scrolls the editor out of view. ([#38](https://github.com/scorpio-99/payload-better-editor/issues/38))

## [1.5.1]
### Added
- A minimal demo app in `demo/` to try the editor locally: SQLite, seeded sample pages and automatic sign-in. Not part of the npm package. See `demo/README.md`. ([#35](https://github.com/scorpio-99/payload-better-editor/issues/35))
### Fixed
- README: the floating toolbar appears on the selected block, not on hover.
- DEVELOPERS.md: the setup step for block wrappers now shows `getBlockProps`, the troubleshooting entry points to the right step, and the note on the settings global's labels no longer says they come from `en`/`de` only.

## [1.5.0]
### Added
- `defaultOpen` per collection/global (`collections: { pages: { defaultOpen: true } }`) opens the editor automatically for users who haven't toggled it yet. A user's saved open/closed choice still wins. Off by default, so existing setups are unchanged.
- `settingsOverrides` plugin option to customize the auto-registered `BetterEditorSettings` global, e.g. to restrict its access. Without it, access stays as before.
- A startup warning when the settings global still uses its permissive default access (public `read`, `update` for any logged-in user).
### Changed
- The toggle now saves its open/closed preference only when the user clicks it, not when the state is restored on load.

## [1.4.1]
### Fixed
- Relative imports in the built package now carry file extensions, so the package loads under Node's native ESM resolver — not just under bundlers. Previously anything on Node's resolver (Vitest, `tsx`/`node` scripts importing a Payload config with the plugin registered) threw `ERR_MODULE_NOT_FOUND` at import time, while bundlers (Next/Turbopack) masked it. ([#29](https://github.com/scorpio-99/payload-better-editor/issues/29))

## [1.4.0]
### Added
- Thirteen more built-in translations, activated automatically when the host enables the matching locale in `i18n.supportedLanguages` (English remains the fallback). The non-English/German locales are machine-translated and may contain errors. Built-in languages now live in a single `src/i18n` registry, so adding one is a single file plus one entry. ([#27](https://github.com/scorpio-99/payload-better-editor/issues/27))
  - French (`fr`)
  - Spanish (`es`)
  - Italian (`it`)
  - Portuguese (`pt`)
  - Dutch (`nl`)
  - Polish (`pl`)
  - Czech (`cs`)
  - Swedish (`sv`)
  - Danish (`da`)
  - Norwegian Bokmål (`nb`)
  - Ukrainian (`uk`)
  - Turkish (`tr`)
  - Romanian (`ro`)

## [1.3.0]
### Added
- German (`de`) translation: all UI strings are now translatable. English (`en`) remains the default. The active language follows Payload's admin UI language setting; translations are injected automatically by the plugin via `config.i18n.translations`.
### Changed
- The editor toggle button now renders its configured label text next to the icon, making the entry point more discoverable in the Payload toolbar. Set `hideToggleLabel: true` in the plugin options for an icon-only button (the accessible `aria-label`/`title` is kept either way).
- Subtle `1px` borders now separate the editor overlay (top), the resize handle (left), and the sidebar (left) from the surrounding Payload interface, giving the editor a cleaner visual boundary.
- The block header in the settings tab now shows the block's `labels.singular` value instead of the raw block-type slug. When `labels.singular` is a locale map, the value for the current admin language is used.
- The block path is no longer shown inline in the block header; it is available as a tooltip (`title` attribute) on hover to reduce visual noise in the normal workflow.
### Fixed
- Blocks inside named tabs were not resolved: the schema path walker assumed every field is followed by an array index, but named tabs own a path segment without one. The walker now steps dynamically — named tabs (and groups) consume only their own segment; `blocks` and `array` fields still consume the following index.
- `betterEditorSettingsGlobal` was not exported from the package even though the docs described using it for multi-tenant access control overrides.

## [1.2.2]
### Fixed
- Hydration mismatch in App Router frontends: the hover variables (`--bee-top`, `--bee-nested`, `--bee-outline-width`) were written as an inline `style` on the preview iframe's `<html>` element, which the consumer's `RootLayout` hydrates — an attribute the server never rendered. They are now injected through the plugin's own `<style>` (a `:root` rule), leaving the consumer page's `<html>` untouched. ([#20](https://github.com/scorpio-99/payload-better-editor/issues/20))

## [1.2.1]
### Changed
- Escape no longer closes the editor. The overlay is a full working surface rather than a transient modal, so closing it on Escape was surprising — and it fired alongside the Escape that dismisses an open Payload drawer, tearing the whole editor down together with the drawer. Close via the toggle button instead; browser-native Escape still exits fullscreen. ([#18](https://github.com/scorpio-99/payload-better-editor/issues/18))

## [1.2.0]
### Added
- Per-collection/global `blocksField`: `collections` and `globals` now also accept a `{ slug: { blocksField } }` record, so entities can use different blocks-field names. The plain slug-array form still works. ([#13](https://github.com/scorpio-99/payload-better-editor/issues/13))
### Fixed
- Editor no longer crashes (`Cannot read properties of undefined (reading 'length')`) when the blocks field uses Payload's `blockReferences` instead of inline `blocks` — block configs are now resolved from the client config's block registry. ([#14](https://github.com/scorpio-99/payload-better-editor/issues/14))
- Hovering/selecting a block no longer overrides its `background-color` (which clobbered dark/muted block backgrounds). The highlight tint is now an `inset box-shadow` painted over the block's own background. ([#15](https://github.com/scorpio-99/payload-better-editor/issues/15))
### Docs
- Setup guide now documents `admin.preview` (collection/global level) as the source of the preview URL that surfaces the toggle, instead of `admin.livePreview.url`, which the plugin does not read. ([#16](https://github.com/scorpio-99/payload-better-editor/issues/16))
- Clarified that the preview only reflects edits once the document is saved (enable drafts + autosave for automatic refresh), and that `blocksField` is unrelated to RichText-embedded blocks (which are selected purely via `data-better-editor-id`).

## [1.1.0]
### Added
- Validation summary in the sidebar: after a failed save, every invalid field across all blocks is listed (not just the selected block, which the overlay otherwise hides behind Payload's own form). Block-field entries are clickable to jump straight to the offending block.
### Changed
- **Removed the `lucide-react` peer dependency.** The ~20 icons the editor uses are now vendored inline (ISC-licensed; attribution in the icons source header), so consumers no longer need `lucide-react` installed at a compatible version. ([#11](https://github.com/scorpio-99/payload-better-editor/issues/11))
### Fixed
- Admin crashed with `Export MousePointer2Off doesn't exist` when the host project resolved an older `lucide-react` than the plugin's peer range. Vendoring the icons removes the version-skew failure mode entirely. ([#11](https://github.com/scorpio-99/payload-better-editor/issues/11))
### Performance
- Sidebar and preview resize drags now coalesce `mousemove` updates into one render per animation frame instead of one per event.
- The live preview width readout no longer re-renders the overlay on every `ResizeObserver` tick — it's isolated to the toolbar's width chip via `useSyncExternalStore`.
- The sidebar, preview frame, and toolbar are memoized so resize-drag re-renders skip the rendered field tree.

## [1.0.4]
### Fixed
- Firefox: preview iframe binding crashed with `TypeError: can't access property "href", doc.location is null` and got stuck on the loading skeleton. Firefox can briefly expose a Document whose `location` is `null` during the initial `about:blank` phase of a freshly mounted iframe; the binding hook read `doc.location.href` and threw before installing hover/click handlers or clearing the loading state. `getSameOriginDocument` now treats a missing `location` as "not ready" (returns `null`), and the readiness probe uses the non-nullable `doc.URL` instead of `doc.location.href`. ([#9](https://github.com/scorpio-99/payload-better-editor/issues/9))

## [1.0.3]
### Fixed
- Init-time `hasBlocksField` check now recurses into presentational containers (`row`, `collapsible`, unnamed `tabs`) when looking for `blocksField`. Previously the check only inspected the collection/global's top-level field array, so configs that placed `layout` inside a `tabs` field — the layout the plugin's own docs describe ("Page, Blocks, Settings tabs auto-derived from your document's tab structure") — triggered a spurious `[better-editor] collection "…" has no top-level field named "layout"` warning. Resolution still skips `group` and *named* tabs, since those introduce a path segment in the form state (`group.layout` vs. `layout`) and would not match a `blocksField` lookup at the document root.

## [1.0.2]
### Docs
- DEVELOPERS.md: add explicit `pnpm payload generate:importmap` step right after the plugin-registration step. Without it Payload's admin throws `getFromImportMap: PayloadComponent not found` for the toggle button and settings banner.

## [1.0.1]
### Fixed
- Published `package.json` `exports` / `main` / `types` now point at `./dist/...` directly. The 1.0.0 tarball still pointed at `./src/index.ts` because `publishConfig.exports` is only merged by `pnpm publish`, not `npm publish`, leaving consumers with `TS2307: Cannot find module 'payload-better-editor'`.

## [1.0.0]
Initial release.
