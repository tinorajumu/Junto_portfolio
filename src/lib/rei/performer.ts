import * as THREE from 'three'
import type { VRM } from '@pixiv/three-vrm'
import { buildClip, loadMotionPack, type MotionPack } from './motion'
import { reiVoice } from './voice'

// 台詞のグループ → 合う動き。零の動きエンジンで作った動きの中から、気分に合うものをランダムに選ぶ。
const MOTIONS_FOR_GROUP: Record<string, string[]> = {
  greet: ['wave_small', 'wave_big', 'wave_both', 'nod_bow', 'bow15'],
  self: ['palm_to_chest', 'explain', 'raise_hand', 'head_tilt', 'hand_on_hip', 'chest_out'],
  thanks: ['bow15', 'nod_bow', 'palm_to_chest', 'bow45'],
  shy: ['shy_scratch', 'hair_sweep', 'head_tilt'],
  think: ['think_chin', 'head_tilt', 'shrug'],
  play: ['guts_pose', 'thumbs_up', 'ok_both', 'peace_both', 'applause'],
  oops: ['startle', 'shrug'],
  fun: ['peace_both', 'explain', 'beckon_jp', 'point_up_sky', 'ok_both'],
  season: ['banzai', 'applause', 'peace_both', 'jump_joy'],
  bye: ['wave_big', 'wave_both', 'bow45', 'bow15'],
}
// 声を出さずに、ただ動くだけの間（伸び・ひと息など）
const SILENT_MOTIONS = ['stretch_up', 'relief', 'shoulder_roll', 'akimbo', 'hair_sweep', 'head_tilt', 'chest_out']
// ランダムに選ぶ台詞グループ（play / oops は文脈が要るので、ここでは使わない）
const RANDOM_GROUPS = ['greet', 'self', 'thanks', 'shy', 'think', 'fun', 'season', 'bye']

const FADE = 0.45

export interface PerformerOptions {
  mixer: THREE.AnimationMixer
  body: THREE.Object3D
  idle: THREE.AnimationAction | undefined
  getVrm: () => VRM | null
  getBaseExpression: () => string
  lang: () => 'ja' | 'en'
}

function pick<T>(items: T[], avoid?: T): T {
  const pool = items.length > 1 && avoid !== undefined ? items.filter((x) => x !== avoid) : items
  return pool[Math.floor(Math.random() * pool.length)]
}

export class ReiPerformer {
  private pack: MotionPack | null = null
  private clips = new Map<string, THREE.AnimationClip>()
  private current: THREE.AnimationAction | null = null
  private endsAt = 0
  private nextAt = 0
  private lastMotion = ''
  private lastLine = ''
  private paused = false
  private expressionSet: string | null = null
  private mouth = 0

  constructor(private opts: PerformerOptions) {
    void loadMotionPack().then((p) => {
      this.pack = p
      this.nextAt = performance.now() + 2500
    })
  }

  /** ユーザーがWALK/RUN/JUMPなどを操作している間は、勝手に動かない */
  setPaused(on: boolean) {
    this.paused = on
    if (on) this.interrupt()
  }

  /** いまの動きと声を止めて、待機へ戻る */
  interrupt() {
    if (this.current) {
      this.current.fadeOut(0.25)
      this.current = null
      this.opts.idle?.reset().fadeIn(0.3).play()
    }
    reiVoice.stop()
    this.endsAt = 0
    this.nextAt = performance.now() + 4000
    this.clearExpression()
  }

  private clip(id: string): THREE.AnimationClip | null {
    if (!this.pack) return null
    let clip = this.clips.get(id) ?? null
    if (!clip) {
      clip = buildClip(id, this.pack, this.opts.body)
      if (clip) this.clips.set(id, clip)
    }
    return clip
  }

  /** 指定した動きを再生（終わると待機に戻る）。再生できたら秒数を返す */
  playMotion(id: string): number {
    const clip = this.clip(id)
    if (!clip) return 0
    const { mixer, idle } = this.opts
    const action = mixer.clipAction(clip, this.opts.body)
    action.reset()
    action.setLoop(THREE.LoopOnce, 1)
    action.clampWhenFinished = true
    if (this.current && this.current !== action) this.current.fadeOut(FADE)
    idle?.fadeOut(FADE)
    action.fadeIn(FADE).play()
    this.current = action
    this.lastMotion = id
    return clip.duration
  }

  /** 声は出さず、動きだけを出す（イースターエッグなどから） */
  gesture(id: string) {
    const seconds = this.playMotion(id)
    if (seconds > 0) this.endsAt = performance.now() + seconds * 1000
  }

  /** 台詞と、その気分に合う動きを一緒に出す */
  performLine(lineId: string, motionId?: string) {
    const line = reiVoice.get(lineId)
    if (!line) return
    const motion = motionId ?? pick(MOTIONS_FOR_GROUP[line.group] ?? SILENT_MOTIONS, this.lastMotion)
    const motionSeconds = this.playMotion(motion)
    void reiVoice.say(lineId)
    this.lastLine = lineId
    this.setExpression(line.emotion === 'neutral' ? null : line.emotion)
    this.endsAt = performance.now() + Math.max(motionSeconds, line.seconds + 0.6) * 1000
  }

  private setExpression(name: string | null) {
    const vrm = this.opts.getVrm()
    const manager = vrm?.expressionManager
    if (!manager) return
    this.clearExpression()
    if (name) {
      manager.setValue(name, 1)
      this.expressionSet = name
    }
  }

  private clearExpression() {
    const manager = this.opts.getVrm()?.expressionManager
    if (manager && this.expressionSet) {
      manager.setValue(this.expressionSet, this.opts.getBaseExpression() === this.expressionSet ? 1 : 0)
    }
    this.expressionSet = null
  }

  private chooseLine(): string | null {
    const december = new Date().getMonth() === 11
    const groups = december ? RANDOM_GROUPS : RANDOM_GROUPS.filter((g) => g !== 'season')
    const group = pick(groups)
    const lines = reiVoice.lines.filter((l) => l.group === group && l.id !== this.lastLine)
    return lines.length ? pick(lines).id : null
  }

  /** 毎フレーム呼ぶ。次の動きを決め、口パクを反映する */
  update() {
    const now = performance.now()
    const vrm = this.opts.getVrm()

    // 口パク（録音の音量に合わせて「あ」を開く）
    const target = reiVoice.level()
    this.mouth += (target - this.mouth) * 0.6
    vrm?.expressionManager?.setValue('aa', Math.min(1, this.mouth * 0.9))

    if (!this.pack || this.paused) return

    // 動きが終わったら、待機へ戻る
    if (this.current && now > this.endsAt) {
      this.current.fadeOut(FADE)
      this.current = null
      this.opts.idle?.reset().fadeIn(FADE).play()
      this.clearExpression()
      this.nextAt = now + 4500 + Math.random() * 5500
    }
    if (!this.current && now > this.nextAt) {
      if (Math.random() < 0.6) {
        const id = this.chooseLine()
        if (id) {
          this.performLine(id)
          return
        }
      }
      const motion = pick(SILENT_MOTIONS, this.lastMotion)
      const seconds = this.playMotion(motion)
      this.endsAt = now + seconds * 1000
    }
  }

  dispose() {
    reiVoice.stop()
    this.current?.stop()
    this.clearExpression()
  }
}
