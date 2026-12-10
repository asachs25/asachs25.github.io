import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { readFileSync } from 'node:fs'

// ---------------------------------------------------------------------------
// BASE PATH — the one setting that matters for GitHub Pages.
//   Repo named  asachs25.github.io  →  base: '/'
//   Any other repo name, e.g. "portfolio"  →  base: '/portfolio/'
// A blank page after deploying almost always means this is wrong.
// ---------------------------------------------------------------------------
const BASE = '/'

// Escape text so it is safe inside an HTML attribute.
function escapeHtml(text) {
  return String(text)
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
}

// Small helper plugin: copies the page title, description and share-preview
// details from src/data/site.json into index.html. That way you only ever
// edit site.json — never index.html — to change them.
function siteMetaPlugin() {
  return {
    name: 'site-meta',
    transformIndexHtml(html) {
      const site = JSON.parse(readFileSync('./src/data/site.json', 'utf-8'))
      const { title, description, siteUrl, ogImage } = site.meta
      return html
        .replaceAll('{{TITLE}}', escapeHtml(title))
        .replaceAll('{{DESCRIPTION}}', escapeHtml(description))
        .replaceAll('{{URL}}', escapeHtml(siteUrl))
        .replaceAll('{{OG_IMAGE}}', escapeHtml(siteUrl + ogImage))
    },
  }
}

export default defineConfig({
  base: BASE,
  plugins: [react(), siteMetaPlugin()],
})
