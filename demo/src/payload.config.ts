import { sqliteAdapter } from '@payloadcms/db-sqlite'
import path from 'path'
import { buildConfig } from 'payload'
import { betterEditor } from 'payload-better-editor'
import { fileURLToPath } from 'url'

import { Columns, Hero, Recording, Text } from './blocks'
import { DEMO_USER, seed } from './seed'

const dirname = path.dirname(fileURLToPath(import.meta.url))

export default buildConfig({
  admin: {
    user: 'users',
    importMap: { baseDir: dirname },
    // Demo only: every request is signed in as the seeded user, no login form.
    autoLogin: { ...DEMO_USER, prefillOnly: false },
  },
  collections: [
    { slug: 'users', auth: true, admin: { useAsTitle: 'email' }, fields: [] },
    {
      slug: 'pages',
      admin: {
        useAsTitle: 'title',
        defaultColumns: ['title', 'slug', '_status'],
        // The Better Editor loads this URL in its preview frame.
        preview: (doc) => (typeof doc?.slug === 'string' ? (doc.slug === 'home' ? '/' : `/${doc.slug}`) : ''),
      },
      access: {
        // Visitors see published pages; signed-in users also see drafts.
        // (With autoLogin above, everyone counts as signed in.)
        read: ({ req }) => (req.user ? true : { _status: { equals: 'published' } }),
      },
      // Autosave keeps the preview in step with unsaved edits.
      versions: { drafts: { autosave: { interval: 100 } } },
      fields: [
        { name: 'title', type: 'text', required: true },
        { name: 'slug', type: 'text', required: true, unique: true, index: true, admin: { position: 'sidebar' } },
        { name: 'layout', type: 'blocks', blocks: [Hero, Text, Columns, Recording] },
      ],
    },
  ],
  plugins: [
    // Options set in code. The full list is in DEVELOPERS.md ("Plugin options").
    betterEditor({
      // Which collections get the "Open Better Editor" button. defaultOpen
      // opens the editor right away, until a user closes it themselves.
      collections: { pages: { defaultOpen: true } },
      // Show only the icon on the button, without the text:
      // hideToggleLabel: true,
      // Who may read and change the settings global in the admin panel.
      settingsOverrides: ({ defaultGlobal }) => ({
        ...defaultGlobal,
        access: { read: ({ req }) => Boolean(req.user), update: ({ req }) => Boolean(req.user) },
      }),
    }),
  ],
  db: sqliteAdapter({ client: { url: `file:${path.resolve(dirname, '../demo.db')}` } }),
  // Demo only. Use a real secret from the environment in your own project.
  secret: 'better-editor-demo-secret',
  typescript: { autoGenerate: false },
  onInit: seed,
})
