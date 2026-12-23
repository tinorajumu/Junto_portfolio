import * as THREE from 'three'

// tools/bake_rei_motions.py + trim_rei_motions.py が書き出した、零の動きデータ。
// 零の動きエンジン(AIVtuber/human_motion.js)で作った動きを、この素体の骨に合わせて書き出したもの。
export interface MotionTrack {
  bone: number
  n: number
  q: string
}
export interface MotionClipData {
  seconds: number
  frames: number
  tracks: MotionTrack[]
  hipY: number[] | null
}
export interface MotionPack {
  fps: number
  bones: string[]
  clips: Record<string, MotionClipData>
}

let packPromise: Promise<MotionPack> | null = null

export function loadMotionPack(): Promise<MotionPack> {
  if (!packPromise) {
    packPromise = fetch(`${import.meta.env.BASE_URL}rei/motions.json`).then((r) => {
      if (!r.ok) throw new Error(`motions.json ${r.status}`)
      return r.json() as Promise<MotionPack>
    })
  }
  return packPromise
}

function decodeQuaternions(b64: string): Float32Array {
  const bin = atob(b64)
  const bytes = new Uint8Array(bin.length)
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i)
  const ints = new Int16Array(bytes.buffer, bytes.byteOffset, bytes.byteLength / 2)
  const out = new Float32Array(ints.length)
  for (let i = 0; i < ints.length; i++) out[i] = ints[i] / 32767
  return out
}

export function buildClip(id: string, pack: MotionPack, body: THREE.Object3D): THREE.AnimationClip | null {
  const data = pack.clips[id]
  if (!data) return null
  const dt = 1 / pack.fps
  const tracks: THREE.KeyframeTrack[] = []
  for (const tr of data.tracks) {
    const name = pack.bones[tr.bone]
    if (!name || !body.getObjectByName(name)) continue
    const values = decodeQuaternions(tr.q)
    const times = Float32Array.from({ length: tr.n }, (_, i) => i * dt)
    tracks.push(new THREE.QuaternionKeyframeTrack(`${name}.quaternion`, times, values))
  }
  const hips = body.getObjectByName('mixamorigHips')
  if (hips && data.hipY && data.hipY.some((v) => Math.abs(v) > 0.05)) {
    const times = Float32Array.from({ length: data.hipY.length }, (_, i) => i * dt)
    const values = new Float32Array(data.hipY.length * 3)
    data.hipY.forEach((dy, i) => {
      values[i * 3] = hips.position.x
      values[i * 3 + 1] = hips.position.y + dy
      values[i * 3 + 2] = hips.position.z
    })
    tracks.push(new THREE.VectorKeyframeTrack('mixamorigHips.position', times, values))
  }
  return new THREE.AnimationClip(`rei_${id}`, data.seconds, tracks)
}
