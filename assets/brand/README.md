# Creaotic brand sources

- `loop-icon.png` is the canonical 600×600 Creaotic app icon & favicon master artwork.
- `tools/generate/brand/` derives all web, favicon, PWA, docs, and native desktop icon assets from `loop-icon.png`:
  - Rounded-tile icons (`brand/app-icon.svg`, `brand/app-icon-1024.png`, `brand/favicon.svg`, `brand/favicon-96x96.png`, `favicon.ico`, `brand/pwa-192.png`, `brand/pwa-512.png`, and `brand/mark*.svg`) clip the full-bleed artwork to a rounded square with transparent corners.
  - `apple-touch-icon.png` (180×180) and `brand/pwa-maskable-512.png` (512×512) are opaque full-bleed squares so iOS and Android can apply platform masking cleanly while keeping the white center glyph inside the safe circle.
  - Native desktop icons in `desktop/icons/` use a subtle outer margin (`tileInset: 64`) and rounded tile (`tileRadius: 200`).
  - `brand/bimi.svg` is the SVG Tiny Portable/Secure logo titled `Creaotic`.

Edit `assets/brand/loop-icon.png` or `tools/generate/brand/src/*`, not generated files.

## Generation

```sh
bun run generate:icons                    # All targets
bun run generate:icons --target web       # App/browser/PWA
bun run generate:icons --target docs      # Documentation
bun run generate:icons --target desktop   # Native PNG/ICO/ICNS
bun run generate:icons --force            # Ignore the content cache
bun run check:icons                       # Fresh generation, contracts, reproducibility, types
bun test tools/generate/brand/tests
```

Generated assets and the cache are ignored by Git.
