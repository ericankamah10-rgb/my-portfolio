import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { img, projects } from './src/data.js'

const SITE = 'https://www.ankamah.online'
const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c])

/** Writes a page for every project, so /work/<slug> opens directly and has its own link preview. */
function projectPages() {
  return {
    name: 'project-pages',
    apply: 'build',
    writeBundle({ dir }) {
      const base = readFileSync(`${dir}/index.html`, 'utf8')
      for (const p of projects) {
        const title = esc(`${p.title}: ${p.kind} by Ankamah`)
        const text = esc(p.description)
        const image = p.poster ? `${SITE}${p.poster}` : img(p.gallery[0], 1200).replace('f_auto', 'f_jpg')
        const html = base
          .replace(/<title>.*?<\/title>/, () => `<title>${title}</title>`)
          .replace(/(name="description" content=")[^"]*/, (_, a) => a + text)
          .replace(/(og:title" content=")[^"]*/, (_, a) => a + title)
          .replace(/(og:description" content=")[^"]*/, (_, a) => a + text)
          .replace(/(og:url" content=")[^"]*/, (_, a) => `${a}${SITE}/work/${p.slug}`)
          .replace(/(og:image" content=")[^"]*/, (_, a) => a + image)
        mkdirSync(`${dir}/work/${p.slug}`, { recursive: true })
        writeFileSync(`${dir}/work/${p.slug}/index.html`, html)
      }
    },
  }
}

// https://vite.dev/config/
export default defineConfig({ plugins: [react(), projectPages()] })
