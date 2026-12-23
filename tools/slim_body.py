"""素体 tools/source/body.fbx(約18.6MB、ほとんどがテクスチャ)を、テクスチャを縮めた body.glb にして軽くする。

使い方: ポートフォリオで `npm run dev -- --port 5199` を起動してから
    py -3.11 tools/slim_body.py
FBXをthree.jsで読み、テクスチャを最大 1024px にして GLTFExporter で書き出す。骨の名前・構造はそのまま。
"""
import base64, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, r'C:\Users\tinor\Desktop\making_data\aiagent_vtuber\runtime\discord-deps')
from playwright.sync_api import sync_playwright

JS = """async (maxSize) => {
  const {THREE, loadFBX, GLTFExporter} = window.__dev
  const body = await loadFBX('/Junto_portfolio/models/body.fbx')
  const wait = (ms) => new Promise(r => setTimeout(r, ms))
  const maps = ['map','alphaMap','specularMap','normalMap','emissiveMap']
  const info = []
  for (let tries = 0; tries < 100; tries++) {
    let pending = false
    body.traverse(o => { if (o.isMesh) (Array.isArray(o.material) ? o.material : [o.material]).forEach(m => maps.forEach(k => {
      if (m[k] && !(m[k].image && m[k].image.width)) pending = true })) })
    if (!pending) break
    await wait(100)
  }
  const shrunk = new Map()
  body.traverse(o => {
    if (!o.isMesh) return
    // 小さく表示されるだけなので、法線マップと鏡面マップは捨てる(合わせて数MBになる)。色とアルファの絵だけ残す。
    ;(Array.isArray(o.material) ? o.material : [o.material]).forEach(m => { m.normalMap = null; m.specularMap = null; m.needsUpdate = true })
    ;(Array.isArray(o.material) ? o.material : [o.material]).forEach(m => maps.forEach(k => {
      const tex = m[k]
      if (!tex || !tex.image) return
      const w = tex.image.width, h = tex.image.height
      info.push([m.name, k, w, h])
      if (shrunk.has(tex)) return
      const scale = Math.min(1, maxSize / Math.max(w, h))
      const c = document.createElement('canvas')
      c.width = Math.max(1, Math.round(w * scale)); c.height = Math.max(1, Math.round(h * scale))
      c.getContext('2d').drawImage(tex.image, 0, 0, c.width, c.height)
      tex.image = c
      if (k === 'map') tex.userData.mimeType = 'image/jpeg'
      tex.needsUpdate = true
      shrunk.set(tex, true)
    }))
  })
  const exporter = new GLTFExporter()
  const buf = await new Promise((res, rej) => exporter.parse(body, res, rej, {binary: true, animations: [], onlyVisible: false, maxTextureSize: maxSize}))
  const bytes = new Uint8Array(buf)
  let bin = ''
  for (let i = 0; i < bytes.length; i += 0x8000) bin += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000))
  return {info, b64: btoa(bin), size: bytes.length}
}"""

with sync_playwright() as p:
    browser = p.chromium.launch()
    page = browser.new_page()
    page.route('**/models/body.fbx', lambda r: r.fulfill(path=str(ROOT / 'tools' / 'source' / 'body.fbx')))
    page.goto('http://localhost:5199/Junto_portfolio/', wait_until='domcontentloaded', timeout=60000)
    page.wait_for_function('!!(window.__dev && window.__dev.GLTFExporter)', timeout=60000)
    result = page.evaluate(JS, int(sys.argv[1]) if len(sys.argv) > 1 else 1024)
    browser.close()
for row in result['info']:
    print(row)
target = ROOT / 'public' / 'models' / 'body.glb'
target.write_bytes(base64.b64decode(result['b64']))
print('body.glb', target.stat().st_size // 1024, 'KB')
