import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const rootDir = path.resolve(__dirname, '..')
const distDir = path.join(rootDir, 'dist')
const ssrDir = path.join(rootDir, 'dist-ssr')

const templatePath = path.join(distDir, 'index.html')
const ssrEntryPath = path.join(ssrDir, 'entry-server.js')

const template = fs.readFileSync(templatePath, 'utf-8')
const { render } = await import(pathToFileURL(ssrEntryPath).href)
const appHtml = render()

if (!template.includes('<div id="root"></div>')) {
  throw new Error('Could not find <div id="root"></div> mount point in dist/index.html')
}

const prerenderedHtml = template.replace(
  '<div id="root"></div>',
  () => `<div id="root">${appHtml}</div>`
)

fs.writeFileSync(templatePath, prerenderedHtml, 'utf-8')
fs.rmSync(ssrDir, { recursive: true, force: true })

console.log(`Prerendered dist/index.html (${appHtml.length} chars injected).`)
