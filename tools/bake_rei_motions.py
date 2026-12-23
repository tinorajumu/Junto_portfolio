"""白河零の動きエンジン(AIVtuber側 human_motion.js)を、ポートフォリオの素体FBXで回して、
モーションを src 用のデータ(public/rei/motions.json)に書き出す。

使い方: ポートフォリオで `npm run dev -- --port 5199` を起動してから
    py -3.11 tools/bake_rei_motions.py
Playwright が入った Python 3.11 が要る。書き出しは決まった乱数の種で、何度回しても同じ結果になる。
"""
import base64, json, struct, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
ENGINE = Path(r'C:\Users\tinor\Desktop\making_data\AIVtuber\AIvtuber\キャラクター\3Dモデル')
sys.path.insert(0, r'C:\Users\tinor\Desktop\making_data\aiagent_vtuber\runtime\discord-deps')
from playwright.sync_api import sync_playwright

# 道具・壁・椅子を使わず、その場で見られる動きだけ。うまく始まらなかった動きは自動で除く。
IDS = [
    'wave_small', 'wave_big', 'wave_both', 'nod_bow', 'bow15', 'bow45', 'raise_hand', 'palm_to_chest', 'salute_chest',
    'guts_pose', 'guts_up', 'banzai', 'applause', 'jump_joy',
    'head_tilt', 'think_chin', 'shrug', 'shy_scratch', 'explain', 'look_down',
    'peace_both', 'thumbs_up', 'ok_both', 'beckon_jp', 'point_up_sky', 'stop_palm', 'shush',
    'hand_on_hip', 'stretch_up', 'chest_out', 'clasp_front', 'hair_sweep', 'touch_hair', 'relief', 'startle',
    'neck_roll', 'shoulder_roll', 'akimbo', 'arms_crossed', 'weight_left',
]
FPS = 30


def main():
    script = (ROOT / 'tools' / 'bake_rei_motions.mjs.js').read_text(encoding='utf-8')
    hm = (ENGINE / 'human_motion.js').read_text(encoding='utf-8')
    lib = (ENGINE / 'motion_library.js').read_text(encoding='utf-8')
    with sync_playwright() as p:
        browser = p.chromium.launch()
        page = browser.new_page()
        page.route('**/models/body.fbx', lambda r: r.fulfill(path=str(ROOT / 'tools' / 'source' / 'body.fbx')))
        page.goto('http://localhost:5199/Junto_portfolio/', wait_until='domcontentloaded', timeout=60000)
        page.wait_for_function('window.__dev', timeout=60000)
        raw = page.evaluate(script, {'hm': hm, 'lib': lib, 'ids': IDS, 'bodyUrl': '/Junto_portfolio/models/body.fbx', 'fps': FPS})
        browser.close()
    return raw


def pack(raw):
    """静止している関節は1コマだけにして、回転は16bit整数にして小さくする。"""
    result, names_ref = {}, None
    for ident, clip in raw.items():
        if 'error' in clip:
            print('skip', ident, clip['error'])
            continue
        names, frames = clip['names'], clip['frames']
        names_ref = names_ref or names
        assert names == names_ref, 'bone order changed'
        count = len(frames)
        tracks = []
        for b, name in enumerate(names):
            qs = [f[b * 4:b * 4 + 4] for f in frames]
            moving = any(max(abs(a - q0) for a, q0 in zip(q, qs[0])) > 0.002 for q in qs)
            use = qs if moving else qs[:1]
            data = b''.join(struct.pack('<4h', *[int(round(max(-1, min(1, v)) * 32767)) for v in q]) for q in use)
            tracks.append({'bone': b, 'n': len(use), 'q': base64.b64encode(data).decode('ascii')})
        hip = clip['hipPos']
        h0 = hip[0]
        # 腰の高さだけ残す（その場で動く。前後左右の移動は捨てる）。単位はFBXの単位(cm)で、mm精度。
        dy = [round(p[1] - h0[1], 2) for p in hip]
        result[ident] = {'seconds': round(count / FPS, 2), 'frames': count, 'tracks': tracks, 'hipY': dy if any(abs(v) > 0.05 for v in dy) else None}
    return {'fps': FPS, 'bones': names_ref, 'clips': result}


if __name__ == '__main__':
    raw = main()
    data = pack(raw)
    out = ROOT / 'public' / 'rei'
    out.mkdir(parents=True, exist_ok=True)
    target = ROOT / 'tools' / 'motions.full.json'
    target.write_text(json.dumps(data, ensure_ascii=False, separators=(',', ':')), encoding='utf-8')
    print('clips:', len(data['clips']), 'bones:', len(data['bones']), 'bytes:', target.stat().st_size)
    for ident, clip in data['clips'].items():
        print(f"  {ident:16s} {clip['seconds']:5.2f}s {clip['frames']:4d}f tracks={sum(1 for t in clip['tracks'] if t['n']>1)} moving")
