# payload-better-editor demo

A small Payload app to try the Better Editor on your own machine. No database server, no `.env`, no account to create.

## What you get

- Two seeded pages, **Home** and **Features**. The Features page is a short tour of what the editor can do.
- Four block types: **Hero**, **Text**, **Columns** and **Recording**. Columns hold further text blocks, to show click-to-edit on nested blocks. Recording shows one of the repository's screen recordings. Every block has a **Background** field (white, grey, dark, blue).
- A SQLite file (`demo.db`) that is created and filled on first start.
- Automatic sign-in as the demo user.

## Requirements

- Node.js 20.18.1 or newer
- pnpm 9 or 10

## Start

From the repository root:

```bash
cd demo
pnpm run setup
pnpm dev
```

`setup` builds the plugin from this repository and installs the demo against that build. Then open:

- <http://localhost:3000> for the site
- <http://localhost:3000/admin> for the admin panel

In the admin, open **Pages** and pick a page. The editor opens by itself; the **Close Better Editor** button at the top switches back to the normal form.

## Sign-in

You are signed in automatically. The demo user is `demo@example.com` with the password `demo`, in case you sign out.

Because every request counts as signed in, the site always shows the latest draft. In your own project, visitors would only see published pages.

## What you can change

**In the admin panel**, under **Better Editor > Settings**: outline colours and width, sidebar side, toolbar position, tablet and phone widths. These apply right away.

**In code**, in `src/payload.config.ts`, where the plugin is registered:

| Option | What it does |
|---|---|
| `collections` | Which collections get the **Open Better Editor** button |
| `collections: { pages: { defaultOpen: true } }` | Opens the editor automatically on that collection (the demo uses this) |
| `hideToggleLabel` | Shows the button as an icon only |
| `settingsOverrides` | Controls who may read and change the settings |

The dev server picks up changes to this file on its own. The full list of options is in [DEVELOPERS.md](../DEVELOPERS.md#plugin-options).

## Start over

Stop the server, then:

```bash
pnpm reset
pnpm dev
```

This deletes `demo.db`. The next start seeds it again.

## After changing the plugin

Run `pnpm run setup` again. It rebuilds the plugin and refreshes the copy the demo uses.

## Where things are

| File | Purpose |
|---|---|
| `src/payload.config.ts` | Collections, the plugin registration, database |
| `src/blocks.ts` | The block types |
| `src/seed.ts` | Demo user and pages |
| `src/app/(frontend)/RenderBlocks.tsx` | Renders the blocks and marks each one with `getBlockProps` |
| `src/app/(frontend)/RefreshOnSave.tsx` | Refreshes the preview when the admin saves |
| `src/app/(frontend)/demo-assets/` | Serves the screen recordings from the repository's `assets` folder |
| `src/app/(payload)/` | Payload's generated admin and API routes |

The demo is a separate project. It is not part of the published npm package, and you can delete the `demo` folder without affecting the plugin.
