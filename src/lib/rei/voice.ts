import { reiLines, type ReiLine } from '../../data/reiVoice.generated'

const BASE = import.meta.env.BASE_URL
const STORAGE_KEY = 'portfolio.sound'

type Listener = () => void

function readEnabled(): boolean {
  try {
    return window.localStorage.getItem(STORAGE_KEY) !== 'off'
  } catch {
    return true
  }
}

/**
 * 白河零の声（あらかじめ作っておいた録音）を鳴らす。
 * 録音は AIVtuber 側の声(Qwen3-TTS + Seed-VC)で作ったもので、このサイトでは新しく生成しない。
 * 声が出せない（OFF・自動再生の制限）ときは、同じ長さだけ字幕を出す。
 */
class ReiVoice {
  private audio: HTMLAudioElement | null = null
  private ctx: AudioContext | null = null
  private analyser: AnalyserNode | null = null
  private samples: Uint8Array<ArrayBuffer> = new Uint8Array(new ArrayBuffer(0))
  private listeners = new Set<Listener>()
  private timer: number | undefined
  private startedAt = 0
  private smoothed = 0
  private audible = false
  private token = 0

  enabled = readEnabled()
  current: ReiLine | null = null
  version = 0

  readonly lines = reiLines

  get(id: string): ReiLine | undefined {
    return reiLines.find((l) => l.id === id)
  }

  subscribe = (fn: Listener) => {
    this.listeners.add(fn)
    return () => {
      this.listeners.delete(fn)
    }
  }

  private emit() {
    this.version++
    this.listeners.forEach((fn) => fn())
  }

  setEnabled(on: boolean) {
    this.enabled = on
    try {
      window.localStorage.setItem(STORAGE_KEY, on ? 'on' : 'off')
    } catch {
      // 保存できなくても動作には影響しない
    }
    if (!on) this.stopAudioOnly()
    this.emit()
  }

  private stopAudioOnly() {
    this.audio?.pause()
    this.audio = null
    this.audible = false
  }

  stop() {
    this.token++
    window.clearTimeout(this.timer)
    this.stopAudioOnly()
    if (this.current) {
      this.current = null
      this.emit()
    }
  }

  /** 口の開き 0〜1（録音の音量から。録音が鳴っていないときは0） */
  level(): number {
    if (!this.current) {
      this.smoothed *= 0.8
      return this.smoothed < 0.01 ? 0 : this.smoothed
    }
    let target: number
    if (this.analyser && this.audible) {
      this.analyser.getByteTimeDomainData(this.samples)
      let sum = 0
      for (let i = 0; i < this.samples.length; i++) {
        const v = (this.samples[i] - 128) / 128
        sum += v * v
      }
      target = Math.min(1, Math.sqrt(sum / this.samples.length) * 7)
    } else {
      // 声が出ていない（字幕だけ）ときは、しゃべっているふりの口パク
      const t = (performance.now() - this.startedAt) / 1000
      target = 0.35 + 0.3 * Math.sin(t * 13) * Math.sin(t * 5.3)
    }
    this.smoothed += (target - this.smoothed) * 0.5
    return this.smoothed
  }

  /** 言い終わるまでの秒数を返す（字幕の表示時間にも使う） */
  async say(id: string): Promise<number> {
    const line = this.get(id)
    if (!line) return 0
    this.stop()
    const my = ++this.token
    this.current = line
    this.startedAt = performance.now()
    this.emit()

    let played = false
    if (this.enabled) {
      try {
        const audio = new Audio(`${BASE}rei/voice/${line.id}.mp3`)
        audio.preload = 'auto'
        this.audio = audio
        this.hookAnalyser(audio)
        await audio.play()
        played = my === this.token
        this.audible = played
        audio.onended = () => {
          if (my === this.token) this.finish(my)
        }
      } catch {
        played = false // 自動再生の制限など。字幕だけにする
        this.audible = false
      }
    }
    if (my !== this.token) return line.seconds
    if (!played) {
      this.timer = window.setTimeout(() => this.finish(my), (line.seconds + 0.4) * 1000)
    }
    return line.seconds
  }

  private finish(token: number) {
    if (token !== this.token) return
    this.stopAudioOnly()
    this.current = null
    this.emit()
  }

  private hookAnalyser(audio: HTMLMediaElement) {
    try {
      const Ctor = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
      if (!Ctor) return
      if (!this.ctx) {
        this.ctx = new Ctor()
        this.analyser = this.ctx.createAnalyser()
        this.analyser.fftSize = 512
        this.samples = new Uint8Array(new ArrayBuffer(this.analyser.fftSize))
        this.analyser.connect(this.ctx.destination)
      }
      if (this.ctx.state === 'suspended') void this.ctx.resume()
      const source = this.ctx.createMediaElementSource(audio)
      source.connect(this.analyser!)
    } catch {
      this.analyser = null
    }
  }
}

export const reiVoice = new ReiVoice()
