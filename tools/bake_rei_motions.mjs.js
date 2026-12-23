// ページの中で動かす書き出し処理（tools/bake_rei_motions.py が Playwright から呼ぶ）。
// 白河零のモーションエンジン(human_motion.js)を、このサイトと同じ素体FBXに結び付けて回し、
// 指定したモーションの全関節の回転を30fpsで記録して返す。
async ({ hm, lib, ids, bodyUrl, fps }) => {
  const dev = window.__dev
  const THREE = dev.THREE
  window.THREE = { ...THREE }
  ;(0, eval)(hm)
  ;(0, eval)(lib)
  const H = window.HumanPerformanceLayer
  H.RNG_SEED = 0x5eed2026
  let seed = 0x524549
  Math.random = () => { seed = (1664525 * seed + 1013904223) >>> 0; return seed / 0x100000000 }
  const body = await dev.loadFBX(bodyUrl)
  body.scale.setScalar(0.01)
  body.updateMatrixWorld(true)
  const boneMap = {}
  body.traverse((c) => { if (c.isBone) { const k = c.name.replace(/^mixamorig:?/i, '').toLowerCase(); if (!boneMap[k]) boneMap[k] = c } })
  const dt = 1 / 60
  const out = {}
  for (const id of ids) {
    // 毎回、素体を静止姿勢から作り直す（前の動きの姿勢を持ち越さない）
    const fresh = await dev.loadFBX(bodyUrl)
    fresh.scale.setScalar(0.01); fresh.updateMatrixWorld(true)
    const map = {}
    fresh.traverse((c) => { if (c.isBone) { const k = c.name.replace(/^mixamorig:?/i, '').toLowerCase(); if (!map[k]) map[k] = c } })
    const layer = new H({ maskVrm: null })
    if (!layer.bind(fresh, map)) { out[id] = { error: 'bind failed' }; continue }
    layer.enterIdle(0.05)
    for (let i = 0; i < 90; i++) layer.update(dt)
    const bones = layer._allBones
    const names = bones.map((b) => b.name)
    const hips = layer.bones.hips
    const started = layer.playLibraryMotion(id, {})
    if (!started) { out[id] = { error: 'not started' }; continue }
    const frames = []
    const hipPos = []
    let calm = 0, n = 0
    const busy = () => layer.posture || layer.gait || layer.mode !== 'idle' || layer.action
    const step = Math.round(60 / fps)
    while (n < 60 * 14) {
      for (let k = 0; k < step; k++) { layer.update(dt); n++ }
      fresh.updateMatrixWorld(true)
      const q = new Float32Array(bones.length * 4)
      bones.forEach((b, i) => { q[i * 4] = b.quaternion.x; q[i * 4 + 1] = b.quaternion.y; q[i * 4 + 2] = b.quaternion.z; q[i * 4 + 3] = b.quaternion.w })
      frames.push(Array.from(q))
      hipPos.push([hips.position.x, hips.position.y, hips.position.z])
      calm = busy() ? 0 : calm + 1
      if (calm >= fps) break          // 1秒ぶん落ち着いたら終わり
    }
    out[id] = { names, fps, frames, hipPos, seconds: n / 60 }
  }
  return out
}
