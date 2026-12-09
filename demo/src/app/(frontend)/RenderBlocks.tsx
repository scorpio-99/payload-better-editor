import { getBlockProps } from 'payload-better-editor/client'

type Base = { id?: string | null; background?: string | null }
type TextBlock = Base & {
  blockType: 'text'
  heading?: string | null
  body: string
  links?: { id?: string | null; label: string; url: string }[] | null
}

export type PageBlock =
  | TextBlock
  | (Base & { blockType: 'hero'; heading: string; subheading?: string | null })
  | (Base & { blockType: 'recording'; recording: string; caption?: string | null })
  | (Base & { blockType: 'columns'; columns?: TextBlock[] | null })

function TextContent({ block, nested }: { block: TextBlock; nested: boolean }) {
  const Heading = nested ? 'h3' : 'h2'
  return (
    <>
      {block.heading ? <Heading>{block.heading}</Heading> : null}
      <p>{block.body}</p>
      {block.links?.length ? (
        <p className="links">
          {block.links.map((link) =>
            // Links into this site are buttons, others open in a new tab.
            link.url.startsWith('/') ? (
              <a key={link.id} className="button" href={link.url}>
                {link.label}
              </a>
            ) : (
              <a key={link.id} href={link.url} target="_blank" rel="noreferrer">
                {link.label} →
              </a>
            ),
          )}
        </p>
      ) : null}
    </>
  )
}

function BlockContent({ block }: { block: PageBlock }) {
  switch (block.blockType) {
    case 'hero':
      return (
        <>
          <h1>{block.heading}</h1>
          {block.subheading ? <p>{block.subheading}</p> : null}
        </>
      )
    case 'text':
      return <TextContent block={block} nested={false} />
    case 'recording':
      return (
        <figure>
          <img src={`/demo-assets/${block.recording}`} alt={block.caption ?? ''} loading="lazy" />
          {block.caption ? <figcaption>{block.caption}</figcaption> : null}
        </figure>
      )
    case 'columns':
      return (
        <div className="grid">
          {(block.columns ?? []).map((card) => (
            // Nested blocks are marked the same way as top-level ones.
            <div key={card.id} className={`card text bg-${card.background ?? 'white'}`} {...getBlockProps(card)}>
              <TextContent block={card} nested />
            </div>
          ))}
        </div>
      )
    default:
      return null
  }
}

// Every block wrapper spreads getBlockProps(block). That attribute is what
// lets the Better Editor map a click in the preview back to the block.
// Each top-level block is a full-width band in its own background colour.
export function RenderBlocks({ blocks }: { blocks?: PageBlock[] | null }) {
  return (blocks ?? []).map((block) => (
    <section
      key={block.id}
      className={`block ${block.blockType} bg-${block.background ?? 'white'}`}
      {...getBlockProps(block)}
    >
      <div className="container">
        <BlockContent block={block} />
      </div>
    </section>
  ))
}
