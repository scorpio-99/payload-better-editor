import config from '@payload-config'
import { headers } from 'next/headers'
import { notFound } from 'next/navigation'
import { getPayload } from 'payload'

import { RefreshOnSave } from '../RefreshOnSave'
import { type PageBlock, RenderBlocks } from '../RenderBlocks'

type Args = { params: Promise<{ slug?: string[] }> }

export default async function Page({ params }: Args) {
  const { slug } = await params
  if (slug && slug.length > 1) notFound()

  const payload = await getPayload({ config })
  // Signed-in users (the editor's preview) get the latest draft.
  const { user } = await payload.auth({ headers: await headers() })

  const { docs } = await payload.find({
    collection: 'pages',
    where: { slug: { equals: slug?.[0] ?? 'home' } },
    draft: Boolean(user),
    overrideAccess: false,
    user,
    limit: 1,
  })
  const page = docs[0]
  if (!page) notFound()

  return (
    <main>
      <RefreshOnSave />
      <RenderBlocks blocks={page.layout as PageBlock[] | null} />
    </main>
  )
}
