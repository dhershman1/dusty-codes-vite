import { defineConfig } from 'vite'
import svgLoader from 'vite-svg-loader'
import vue from '@vitejs/plugin-vue'
import { getMetaTags, pageMeta } from './src/page-meta.js'

function escapeHtml (text) {
  return text
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
}

function replaceOrThrow (html, pattern, value) {
  if (!pattern.test(html)) throw new Error(`index.html has nothing matching ${pattern}`)

  return html.replace(pattern, (_, before, after) => before + escapeHtml(value) + after)
}

function renderPage (html, meta) {
  return Object.entries(getMetaTags(meta)).reduce(
    (page, [key, content]) => replaceOrThrow(page, new RegExp(`(<meta[^>]*data-hid="${key}"[^>]*content=")[^"]*(")`), content),
    replaceOrThrow(html, /(<title>)[^<]*(<\/title>)/, meta.title)
  )
}

// Link preview crawlers don't run JavaScript, so each route gets its own html file
// (about.html is served at /about) with the right tags already in it.
function routeHtml () {
  return {
    name: 'route-html',
    apply: 'build',
    enforce: 'post',
    generateBundle (_, bundle) {
      const html = String(bundle['index.html'].source)

      Object.entries(pageMeta).forEach(([path, meta]) => {
        if (path === '/') return

        this.emitFile({ type: 'asset', fileName: `${path.slice(1)}.html`, source: renderPage(html, meta) })
      })
    }
  }
}

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [vue(), svgLoader(), routeHtml()]
})
