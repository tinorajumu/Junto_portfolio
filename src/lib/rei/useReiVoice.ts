import { useSyncExternalStore } from 'react'
import { reiVoice } from './voice'

/** 零の声の状態（ON/OFFと、いま言っている台詞）を画面で使うためのフック */
export function useReiVoice() {
  useSyncExternalStore(reiVoice.subscribe, () => reiVoice.version)
  return { enabled: reiVoice.enabled, current: reiVoice.current, setEnabled: (on: boolean) => reiVoice.setEnabled(on) }
}
