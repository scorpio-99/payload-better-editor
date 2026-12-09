import { readFile } from 'fs/promises'
import path from 'path'

import { RECORDINGS } from '@/blocks'

// Serves the screen recordings straight from the repository's assets folder,
// so the demo does not need its own copies. Only the known names are allowed.
export async function GET(_req: Request, { params }: { params: Promise<{ name: string }> }) {
  const { name } = await params
  if (!(RECORDINGS as readonly string[]).includes(name)) return new Response('Not found', { status: 404 })

  try {
    const file = await readFile(path.resolve(process.cwd(), '../assets', `${name}.gif`))
    return new Response(new Uint8Array(file), {
      headers: { 'Content-Type': 'image/gif', 'Cache-Control': 'public, max-age=3600' },
    })
  } catch {
    return new Response('Not found', { status: 404 })
  }
}
