// scripts/generate-icons.mjs
// One-off tool: rasterizes the Shift brand mark (calm teal rounded square +
// white chevron) into the three PWA icon PNGs referenced by the manifest.
// The generated PNGs live in public/icons/ and are committed, so this script
// is NOT part of the build — run it only when the brand mark changes:
//
//   npm install -D sharp && node scripts/generate-icons.mjs
//
import sharp from 'sharp'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'

const here = join(dirname(fileURLToPath(import.meta.url)), '..', 'public', 'icons')

// Standard mark: rounded-square badge with a centered upward chevron.
const standardSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512">
  <rect width="512" height="512" rx="96" fill="#0f766e"/>
  <path d="M256 150 L360 300 H300 V380 H212 V300 H152 Z" fill="#faf7f2"/>
</svg>`

// Maskable mark: full-bleed teal background (Android applies its own mask)
// with the chevron scaled to ~75% so it stays inside the central 80% safe zone.
const maskableSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512">
  <rect width="512" height="512" fill="#0f766e"/>
  <path d="M256 176.5 L334 289 H289 V349 H223 V289 H178 Z" fill="#faf7f2"/>
</svg>`

const std = Buffer.from(standardSvg)
const mask = Buffer.from(maskableSvg)

await sharp(std).resize(192, 192).png().toFile(join(here, 'icon-192.png'))
await sharp(std).resize(512, 512).png().toFile(join(here, 'icon-512.png'))
await sharp(mask).resize(512, 512).png().toFile(join(here, 'icon-512-maskable.png'))

console.log('icons generated')
