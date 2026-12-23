// 画像を「文字」で描き直した画像(data URL)にする。DSKRモードで写真がぜんぶ文字になる。
const RAMP = ' .:-=+*#%@'

export function asciiDataUrl(img: HTMLImageElement): string | null {
  const w = img.naturalWidth
  const h = img.naturalHeight
  if (!w || !h) return null
  const cols = Math.max(24, Math.min(110, Math.round(w / 9)))
  const cw = 8
  const ch = 14
  const rows = Math.max(8, Math.round((cols * cw * (h / w)) / ch))

  const sample = document.createElement('canvas')
  sample.width = cols
  sample.height = rows
  const sctx = sample.getContext('2d', { willReadFrequently: true })
  if (!sctx) return null
  try {
    sctx.drawImage(img, 0, 0, cols, rows)
    const { data } = sctx.getImageData(0, 0, cols, rows)

    const out = document.createElement('canvas')
    out.width = cols * cw
    out.height = rows * ch
    const ctx = out.getContext('2d')
    if (!ctx) return null
    ctx.fillStyle = '#04100d'
    ctx.fillRect(0, 0, out.width, out.height)
    ctx.font = `bold ${ch - 2}px "Courier New", monospace`
    ctx.textBaseline = 'top'
    for (let y = 0; y < rows; y++) {
      for (let x = 0; x < cols; x++) {
        const i = (y * cols + x) * 4
        const r = data[i]
        const g = data[i + 1]
        const b = data[i + 2]
        const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255
        const ch2 = RAMP[Math.min(RAMP.length - 1, Math.floor(lum * RAMP.length))]
        if (ch2 === ' ') continue
        // 元の色を少し残しつつ、緑がかった画面にする
        ctx.fillStyle = `rgb(${Math.round(r * 0.45)},${Math.min(255, Math.round(g * 0.7 + 90))},${Math.round(b * 0.55 + 40)})`
        ctx.fillText(ch2, x * cw, y * ch)
      }
    }
    return out.toDataURL('image/webp', 0.8)
  } catch {
    return null // 画像を読み取れないとき（別オリジンなど）は、そのまま
  }
}
