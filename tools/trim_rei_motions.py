"""bake_rei_motions.py が書き出した public/rei/motions.json を、サイト向けに軽くする。

- 使う動きだけに絞る（挨拶・うなずき・考える・喜ぶ・驚く・照れる 等）
- 30fps → 15fps（再生時にクォータニオンを補間する）
- ほぼ動かない骨は1コマにする
使い方: py -3.11 tools/trim_rei_motions.py
"""
import base64, json
from pathlib import Path
import numpy as np

ROOT = Path(__file__).resolve().parents[1]
SRC = ROOT / 'tools' / 'motions.full.json'
KEEP = ['wave_small', 'wave_big', 'wave_both', 'nod_bow', 'bow15', 'bow45', 'raise_hand', 'palm_to_chest',
        'guts_pose', 'banzai', 'applause', 'jump_joy', 'head_tilt', 'think_chin', 'shrug', 'shy_scratch',
        'explain', 'peace_both', 'thumbs_up', 'ok_both', 'beckon_jp', 'point_up_sky', 'hand_on_hip',
        'stretch_up', 'hair_sweep', 'relief', 'startle', 'shoulder_roll', 'chest_out', 'akimbo']
STEP = 2
THRESHOLD = 0.006


def main():
    data = json.loads(SRC.read_text(encoding='utf-8'))
    out = {'fps': data['fps'] // STEP, 'bones': data['bones'], 'clips': {}}
    for key in KEEP:
        clip = data['clips'][key]
        frames = clip['frames']
        idx = list(range(0, frames, STEP))
        if idx[-1] != frames - 1 and frames - 1 - idx[-1] <= 1:
            pass
        tracks = []
        for tr in clip['tracks']:
            q = np.frombuffer(base64.b64decode(tr['q']), dtype='<i2').reshape(-1, 4).astype(np.float32) / 32767.0
            if tr['n'] > 1:
                q = q[idx]
                if np.abs(q - q[0]).max() < THRESHOLD:
                    q = q[:1]
            else:
                q = q[:1]
            packed = np.round(q * 32767).astype('<i2')
            tracks.append({'bone': tr['bone'], 'n': int(len(q)), 'q': base64.b64encode(packed.tobytes()).decode('ascii')})
        n = max(t['n'] for t in tracks)
        hip = [clip['hipY'][i] for i in idx]
        out['clips'][key] = {'seconds': round((n - 1) / out['fps'], 3), 'frames': n, 'tracks': tracks, 'hipY': hip}
    text = json.dumps(out, separators=(',', ':'))
    (ROOT / 'public' / 'rei' / 'motions.json').write_text(text, encoding='utf-8')
    print(len(out['clips']), 'clips', len(text) // 1024, 'KB')


if __name__ == '__main__':
    main()
