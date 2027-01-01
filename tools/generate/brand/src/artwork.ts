import { readFile } from 'node:fs/promises'
import { join } from 'node:path'

import sharp from 'sharp'

import { brand } from './config.ts'

export async function loadArtwork(root: string): Promise<Buffer> {
  return readFile(join(root, brand.sourceIcon))
}

function roundedMaskSvg(size: number, radius: number, inset = 0): Buffer {
  const inner = size - inset * 2
  return Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">` +
      `<rect x="${inset}" y="${inset}" width="${inner}" height="${inner}" rx="${radius}" ry="${radius}" fill="#fff"/>` +
      `</svg>`
  )
}

/** Render the canonical Creaotic icon as a PNG at the requested square size. */
export async function renderIconPng(
  source: Buffer,
  size: number,
  options: { rounded?: boolean; inset?: number; radius?: number } = {}
): Promise<Buffer> {
  const rounded = options.rounded ?? false
  const inset = Math.round(((options.inset ?? 0) / 1024) * size)
  const radius = Math.round(((options.radius ?? brand.tileRadius) / 1024) * size)
  const innerSize = size - inset * 2

  const resized = await sharp(source)
    .resize(innerSize, innerSize, { fit: 'cover', kernel: sharp.kernel.lanczos3 })
    .ensureAlpha()
    .png()
    .toBuffer()

  if (!rounded) {
    if (inset === 0) return resized
    return sharp({
      create: { width: size, height: size, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } }
    })
      .composite([{ input: resized, left: inset, top: inset }])
      .png()
      .toBuffer()
  }

  const mask = roundedMaskSvg(innerSize, radius)
  const masked = await sharp(resized)
    .composite([{ input: mask, blend: 'dest-in' }])
    .png()
    .toBuffer()

  if (inset === 0) return masked
  return sharp({
    create: { width: size, height: size, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } }
  })
    .composite([{ input: masked, left: inset, top: inset }])
    .png()
    .toBuffer()
}

/** Wrap the Creaotic icon PNG inside a rounded-square SVG for web/app/favicon use. */
export function iconTileSvg(png: Buffer, size = 1024, inset = 0, radius = brand.tileRadius): string {
  const inner = size - inset * 2
  const dataUri = `data:image/png;base64,${png.toString('base64')}`
  return [
    `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">`,
    `<defs><clipPath id="loop-tile"><rect x="${inset}" y="${inset}" width="${inner}" height="${inner}" rx="${radius}" ry="${radius}"/></clipPath></defs>`,
    `<image href="${dataUri}" x="${inset}" y="${inset}" width="${inner}" height="${inner}" preserveAspectRatio="xMidYMid slice" clip-path="url(#loop-tile)"/>`,
    `</svg>`,
    ''
  ].join('\n')
}

/** Build a deterministic multi-size PNG-in-ICO container. */
export function encodeIco(frames: readonly { size: number; png: Buffer }[]): Buffer {
  const header = Buffer.alloc(6)
  header.writeUInt16LE(0, 0)
  header.writeUInt16LE(1, 2)
  header.writeUInt16LE(frames.length, 4)

  const dir = Buffer.alloc(16 * frames.length)
  let offset = header.length + dir.length
  const parts: Buffer[] = [header, dir]

  for (let i = 0; i < frames.length; i++) {
    const { size, png } = frames[i]
    const entry = i * 16
    dir[entry] = size >= 256 ? 0 : size
    dir[entry + 1] = size >= 256 ? 0 : size
    dir[entry + 2] = 0
    dir[entry + 3] = 0
    dir.writeUInt16LE(1, entry + 4)
    dir.writeUInt16LE(32, entry + 6)
    dir.writeUInt32LE(png.length, entry + 8)
    dir.writeUInt32LE(offset, entry + 12)
    parts.push(png)
    offset += png.length
  }

  return Buffer.concat(parts)
}

/** SVG Tiny Portable/Secure BIMI logo for Creaotic. */
export function bimiArtwork(): string {
  return [
    '<svg xmlns="http://www.w3.org/2000/svg" version="1.2" baseProfile="tiny-ps" viewBox="0 0 256 256">',
    '<title>Creaotic</title>',
    `<rect width="256" height="256" fill="${brand.background}"/>`,
    '<path d="M59 175 L74 84 C77 65 96 58 111 69 L185 119 C198 128 202 146 193 160 L187 167 C177 142 153 125 126 125 C96 125 71 146 66 175 Z" fill="#FFFFFF"/>',
    '</svg>',
    ''
  ].join('\n')
}
