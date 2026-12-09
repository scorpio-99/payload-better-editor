import type { ReactNode } from 'react'

import './styles.css'

export const metadata = { title: 'Better Editor demo' }

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header className="site-header">
          <strong>Better Editor demo</strong>
          <nav>
            <a href="/">Home</a>
            <a href="/features">Features</a>
            <a className="button" href="/admin/collections/pages">
              Open admin
            </a>
          </nav>
        </header>
        {children}
      </body>
    </html>
  )
}
