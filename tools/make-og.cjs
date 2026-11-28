/**
 * Renders public/og-image.png (1200x630) for social previews.
 *
 * Run from the project root:
 *   npm install --prefix /tmp/oggen sharp
 *   OG_SHARP="<abs path>/node_modules/sharp" node tools/make-og.cjs
 *
 * The output is committed, so this only needs re-running when the card design
 * or the logo changes. It is not part of the Vite build.
 */
const fs = require('fs')
const path = require('path')

const sharp = require(process.env.OG_SHARP || 'sharp')

const root = path.resolve(__dirname, '..')
const logoPath = path.join(root, 'public', 'logo.webp')
const outPath = path.join(root, 'public', 'og-image.png')

const SANS = "'Segoe UI', Arial, Helvetica, sans-serif"
const MONO = "Consolas, 'Courier New', monospace"
const LIME = '#b8f24d'
const INK = '#eef1f7'
const MUTED = '#98a1b4'
const DIM = '#6f7889'
const VIOLET = '#9d8bff'
const BLUE = '#7fd4ff'
const ORANGE = '#ffb86b'

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

// grid lines
let grid = ''
for (let x = 0; x <= 1200; x += 56) {
  grid += `<line x1="${x}" y1="0" x2="${x}" y2="630" stroke="#ffffff" stroke-opacity="0.05"/>`
}
for (let y = 0; y <= 630; y += 56) {
  grid += `<line x1="0" y1="${y}" x2="1200" y2="${y}" stroke="#ffffff" stroke-opacity="0.05"/>`
}

// syntax-highlighted snippet
const code = [
  [
    ['const ', VIOLET],
    ['club', BLUE],
    [' = {', INK],
  ],
  [
    ['  workshops', BLUE],
    [': ', MUTED],
    ['true', ORANGE],
    [',', MUTED],
  ],
  [
    ['  hackathons', BLUE],
    [': ', MUTED],
    ['true', ORANGE],
    [',', MUTED],
  ],
  [
    ['  openSource', BLUE],
    [': ', MUTED],
    ['true', ORANGE],
    [',', MUTED],
  ],
  [
    ['  beginners', BLUE],
    [': ', MUTED],
    ['"welcome"', LIME],
    [',', MUTED],
  ],
  [['};', INK]],
]

const codeLines = code
  .map((parts, i) => {
    const tspans = parts
      .map(([text, fill]) => `<tspan fill="${fill}">${esc(text)}</tspan>`)
      .join('')
    return `<text x="0" y="${i * 37}">${tspans}</text>`
  })
  .join('')

async function main() {
  // librsvg cannot read webp reliably, so inline the club mark as a PNG data URI.
  const logoPng = await sharp(logoPath).png().toBuffer()
  const logoHref = `data:image/png;base64,${logoPng.toString('base64')}`
  const logoSvg = `<image href="${logoHref}" x="78" y="56" width="96" height="96" preserveAspectRatio="xMidYMid meet"/>`

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <radialGradient id="glow" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0" stop-color="${LIME}" stop-opacity="0.2"/>
      <stop offset="0.55" stop-color="${VIOLET}" stop-opacity="0.1"/>
      <stop offset="1" stop-color="${VIOLET}" stop-opacity="0"/>
    </radialGradient>
    <clipPath id="gridClip">
      <rect x="0" y="0" width="1200" height="630"/>
    </clipPath>
  </defs>

  <rect width="1200" height="630" fill="#08090d"/>
  <g clip-path="url(#gridClip)" opacity="0.9">${grid}</g>
  <circle cx="1120" cy="150" r="520" fill="url(#glow)"/>

  <!-- club mark -->
  <circle cx="126" cy="104" r="56" fill="${LIME}" fill-opacity="0.07"/>
  <circle cx="126" cy="104" r="56" fill="none" stroke="${LIME}" stroke-opacity="0.28"/>
  <circle cx="126" cy="104" r="64" fill="none" stroke="${LIME}" stroke-opacity="0.1" stroke-width="2"/>
  ${logoSvg}

  <!-- headline -->
  <text x="76" y="300" font-family="${SANS}" font-size="74" font-weight="700" letter-spacing="-3" fill="${INK}">PKC <tspan fill="${LIME}">Coding Club</tspan></text>

  <text font-family="${SANS}" font-size="24" fill="${MUTED}" letter-spacing="0">
    <tspan x="78" y="366">The coding club of the <tspan font-weight="700" fill="${INK}">Department of Computer Science</tspan>,</tspan>
    <tspan x="78" y="402">Pub Kamrup College, Baihata Chariali</tspan>
  </text>

  <!-- terminal prompt -->
  <rect x="78" y="446" width="4" height="30" rx="2" fill="${LIME}"/>
  <text x="98" y="469" font-family="${MONO}" font-size="19" fill="${MUTED}"><tspan fill="${LIME}" font-weight="700">$</tspan> while (alive) { learn(); build(); }</text>

  <!-- code window -->
  <g transform="translate(742 150) rotate(-2)">
    <rect x="0" y="0" width="392" height="330" rx="18" fill="#0d1016" stroke="#ffffff" stroke-opacity="0.18"/>
    <rect x="0" y="0" width="392" height="46" rx="18" fill="#ffffff" fill-opacity="0.03"/>
    <line x1="0" y1="46" x2="392" y2="46" stroke="#ffffff" stroke-opacity="0.1"/>
    <circle cx="24" cy="23" r="6" fill="#ff5f57"/>
    <circle cx="44" cy="23" r="6" fill="#febc2e"/>
    <circle cx="64" cy="23" r="6" fill="#28c840"/>
    <g transform="translate(28 96)" font-family="${MONO}" font-size="17" xml:space="preserve">${codeLines}</g>
  </g>

  <!-- footer tag -->
  <text x="78" y="566" font-family="${MONO}" font-size="15" letter-spacing="5" fill="${DIM}">WORKSHOPS · HACKATHONS · PROJECTS</text>
</svg>`

  await sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toFile(outPath)

  const meta = await sharp(outPath).metadata()
  const size = fs.statSync(outPath).size
  console.log(`wrote ${path.relative(root, outPath)} ${meta.width}x${meta.height} ${Math.round(size / 1024)} KB`)
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
