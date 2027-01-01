import { bimiArtwork, encodeIco, iconTileSvg, loadArtwork, renderIconPng } from './artwork.ts'

export type BrandFiles = Map<string, Buffer>

export async function generateWeb(root: string): Promise<BrandFiles> {
  const source = await loadArtwork(root)
  const fullSvg = Buffer.from(iconTileSvg(source))
  const microPng = await renderIconPng(source, 192, { rounded: false })
  const microSvg = Buffer.from(iconTileSvg(microPng))

  const files: BrandFiles = new Map()
  const icoFrames = await Promise.all(
    [16, 32, 48].map(async (size) => ({ size, png: await renderIconPng(source, size, { rounded: true }) }))
  )

  files.set('favicon.ico', encodeIco(icoFrames))
  files.set('apple-touch-icon.png', await renderIconPng(source, 180, { rounded: false }))
  files.set('brand/favicon.svg', microSvg)
  files.set('brand/favicon-96x96.png', await renderIconPng(source, 96, { rounded: true }))
  files.set('brand/app-icon.svg', fullSvg)
  files.set('brand/app-icon-1024.png', await renderIconPng(source, 1024, { rounded: true }))
  files.set('brand/bimi.svg', Buffer.from(bimiArtwork()))
  files.set('brand/mark.svg', fullSvg)
  files.set('brand/mark-dark.svg', fullSvg)
  files.set('brand/mark-micro.svg', microSvg)
  files.set('brand/mark-micro-dark.svg', microSvg)
  files.set('brand/mark-mono.svg', fullSvg)
  files.set('brand/mark-mono-dark.svg', fullSvg)
  files.set('brand/pwa-192.png', await renderIconPng(source, 192, { rounded: true }))
  files.set('brand/pwa-512.png', await renderIconPng(source, 512, { rounded: true }))
  files.set('brand/pwa-maskable-512.png', await renderIconPng(source, 512, { rounded: false }))
  return files
}
