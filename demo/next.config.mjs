import { withPayload } from '@payloadcms/next/withPayload'
import path from 'path'
import { fileURLToPath } from 'url'

const dirname = path.dirname(fileURLToPath(import.meta.url))

/** @type {import('next').NextConfig} */
const nextConfig = {
  // The demo is its own project inside the plugin repo; keep Next from
  // picking the repo root as the workspace root.
  turbopack: { root: dirname },
  agentRules: false,
}

export default withPayload(nextConfig)
