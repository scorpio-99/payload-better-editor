import type { Block, Field } from 'payload'

// The repository's own screen recordings (../assets), served by
// src/app/(frontend)/demo-assets so the demo needs no copies of them.
export const RECORDINGS = ['overview', 'toolbar', 'viewports'] as const

const BACKGROUNDS = ['white', 'grey', 'dark', 'blue'] as const

// Every block can pick its own background colour.
const background = (defaultValue: (typeof BACKGROUNDS)[number] = 'white'): Field => ({
  name: 'background',
  type: 'select',
  defaultValue,
  options: [...BACKGROUNDS],
})

export const Hero: Block = {
  slug: 'hero',
  fields: [
    { name: 'heading', type: 'text', required: true },
    { name: 'subheading', type: 'text' },
    background('dark'),
  ],
}

export const Text: Block = {
  slug: 'text',
  fields: [
    { name: 'heading', type: 'text' },
    { name: 'body', type: 'textarea', required: true },
    // Optional links under the text, e.g. to the documentation.
    {
      name: 'links',
      type: 'array',
      fields: [
        {
          type: 'row',
          fields: [
            { name: 'label', type: 'text', required: true },
            { name: 'url', type: 'text', required: true },
          ],
        },
      ],
    },
    background(),
  ],
}

export const Recording: Block = {
  slug: 'recording',
  fields: [
    { name: 'recording', type: 'select', required: true, options: [...RECORDINGS] },
    { name: 'caption', type: 'text' },
    background(),
  ],
}

// Holds further blocks, so the demo also shows click-to-edit on nested blocks.
export const Columns: Block = {
  slug: 'columns',
  fields: [{ name: 'columns', type: 'blocks', blocks: [Text], maxRows: 3 }, background()],
}
