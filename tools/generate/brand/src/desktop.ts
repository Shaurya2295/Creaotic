import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

import { loadArtwork, renderIconPng } from './artwork.ts'
import { brand, desktopFiles } from './config.ts'
import { canonicalIcns } from './validate.ts'
import type { BrandFiles } from './web.ts'

export async function generateDesktop(root: string): Promise<BrandFiles> {
  const directory = await mkdtemp(join(tmpdir(), 'loop-icons-'))
  try {
    const source = await loadArtwork(root)
    const iconPath = join(directory, 'app.png')
    await writeFile(
      iconPath,
      await renderIconPng(source, 1024, {
        rounded: true,
        inset: brand.tileInset,
        radius: brand.tileRadius
      })
    )
    // Direct native CLI API: no shell, package download, recursive npm script, or Rust build.
    const { run } = await import('@tauri-apps/cli')
    await run(['icon', iconPath, '--output', join(directory, 'icons')], 'tauri')
    const files: BrandFiles = new Map()
    for (const name of desktopFiles) {
      const bytes = await readFile(join(directory, 'icons', name))
      files.set(name, name.endsWith('.icns') ? canonicalIcns(bytes) : bytes)
    }
    return files
  } finally {
    await rm(directory, { recursive: true, force: true })
  }
}
