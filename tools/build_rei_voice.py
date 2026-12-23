"""白河零の作り置きの声（AIVtuber側が本番と同じ声で作ったもの）から、サイトで使う台詞だけを選んで mp3 にする。

声は新しく作っていない。AIVtuber の LOG/exhibition_voice と LOG/minigame_voice にある、いまの零の声
（Qwen3-TTS + Seed-VC。声の印 8ba8f235）の録音を、台詞の文字から探して小さな mp3 に変換して public/rei/voice/ に置く。
台詞の文字・英訳・合う動きは、この表が元（src/data/reiVoice.generated.ts を書き出す）。

使い方: py -3.11 tools/build_rei_voice.py
"""
import hashlib, json, subprocess, sys, wave
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
AIV = Path(r'C:\Users\tinor\Desktop\making_data\AIVtuber\AIvtuber')
FOLDERS = [AIV / 'LOG' / 'exhibition_voice' / '8ba8f235', AIV / 'LOG' / 'minigame_voice' / '8ba8f235']
FFMPEG = AIV / 'LOG' / 'ffmpeg_bin' / 'ffmpeg.exe'

# id, 日本語(録音と一字一句同じ), English, group, 表情
LINES = [
    ('hello1', 'こんれい～！来てくれてありがとう！AIの私と、おしゃべりしていってね！', "Konrei~! Thanks for coming! Come chat with me — I'm an AI!", 'greet', 'happy'),
    ('hello2', 'こんれい～！AI VTuberの白河零だよ。マイクに話しかけてくれたら、お返事するね！', "Konrei~! I'm Rei Shirakawa, an AI VTuber. Talk into your mic and I'll answer!", 'greet', 'happy'),
    ('hello3', 'こんれい～！白河零だよ。話しかけてくれてありがとう！', "Konrei~! It's Rei Shirakawa. Thanks for talking to me!", 'greet', 'happy'),
    ('morning', 'おはれい～！朝から来てくれてありがとう！', "Ohare~i! Thanks for dropping by so early!", 'greet', 'happy'),
    ('evening', '来てくれてありがとう！おつれい～！よかったら、Xもフォローしてね！', "Thanks for coming! Otsurei~! Follow me on X if you like!", 'bye', 'happy'),
    ('self_intro', '私は白河零！DSKRで生まれた、AIの新人VTuberだよ。マイクに話しかけてくれたら、お返事するね！', "I'm Rei Shirakawa! A new AI VTuber born at DSKR. Talk into your mic and I'll answer!", 'self', 'happy'),
    ('dskr', '私はね、ノベルゲームを作ってたクリエイター集団、DSKRで生まれたんだ！', "I was born at DSKR, a creator group that started out making visual novels!", 'self', 'happy'),
    ('ai_voice', '声も動きも、AIで動いてるんだ。なんでも話しかけてみてね！', "My voice and my movements are all driven by AI. Ask me anything!", 'self', 'happy'),
    ('yes_ai', 'うん、私はAI VTuberの白河零だよ！声も動きも、AIで動いてるんだ。', "Yep, I'm the AI VTuber Rei Shirakawa! My voice and movements are driven by AI.", 'self', 'happy'),
    ('birthday', '誕生日は10月10日だよ！年齢は、19歳っていうことになってるんだ。', "My birthday is October 10th! I'm supposed to be 19.", 'self', 'happy'),
    ('food', '好きなものはね、お寿司！特にマグロ！あとは炭酸ジュースと、ふかふかのお布団かな。', "I love sushi — especially tuna! And fizzy drinks, and a fluffy futon.", 'self', 'happy'),
    ('thanks_back', 'こちらこそ、ありがとう！楽しかったよ！', "Thank you too! I had a great time!", 'thanks', 'happy'),
    ('like_word', '好きな言葉は「ありがとう」かな！言われると、すっごく元気が出るんだ。', "My favorite word is 'thank you'! Hearing it really cheers me up.", 'thanks', 'happy'),
    ('praise', 'えへへ、ありがとう！そう言われると、調子に乗っちゃうよ？', "Ehehe, thanks! Say that and I might get carried away!", 'shy', 'happy'),
    ('shy', 'ちょっと照れるけど……、こっちを見てくれてありがとう！', "A little embarrassing, but... thanks for looking my way!", 'shy', 'happy'),
    ('genki', '元気だよ！来てくれてありがとう。今日は楽しんでる？', "I'm doing great! Thanks for coming. Are you having fun today?", 'greet', 'happy'),
    ('think1', 'うーん、そうだなあ……。', "Hmm, let me see...", 'think', 'neutral'),
    ('think2', 'えっとね……、ちょっと考えさせて！', "Um... let me think for a moment!", 'think', 'neutral'),
    ('think3', 'いい質問！ちょっと待ってね。', "Good question! Give me a second.", 'think', 'neutral'),
    ('game_play', 'ミニゲームで遊ぼう！ 私、けっこう強いよ？', "Let's play a mini-game! I'm pretty good, you know?", 'play', 'happy'),
    ('game_pick', '好きなゲームを選んでね！', "Pick whichever game you like!", 'play', 'happy'),
    ('nice', 'ふふ、いい感じ！', "Heh, this is going well!", 'play', 'happy'),
    ('win', 'やったー！ 零の勝ち！', "Yay! Rei wins!", 'play', 'happy'),
    ('lets_go', '全力でいくよ！', "I'm going all out!", 'play', 'neutral'),
    ('easy', 'オッケー、のんびりやろうね！', "Okay, let's take it easy!", 'play', 'happy'),
    ('oops', 'あれ、まずいかも…', "Uh-oh, that might be bad...", 'oops', 'surprised'),
    ('wow', 'うわ、やるね！', "Whoa, nice one!", 'oops', 'surprised'),
    ('tongue1', 'いくよ！生麦、生米、生卵！……言えた？ちゃんと言えてたよね！', "Here goes! Tongue twister time... did I get it right? I think I did!", 'fun', 'happy'),
    ('tongue2', 'よーし、隣の客はよく柿食う客だ！……ふふ、噛まなかった！', "Okay! Another tongue twister... heh, I didn't trip!", 'fun', 'happy'),
    ('asmr', 'ASMRはね、耳元でささやく配信なんだ。ちょっとやってみるね。', "ASMR is a stream where I whisper close to your ear. Let me try a little.", 'fun', 'neutral'),
    ('xmas1', 'メリークリスマス！サンタさん、私のところにも来てくれるかな？', "Merry Christmas! I wonder if Santa will visit me too?", 'season', 'happy'),
    ('xmas2', 'クリスマスだね！君は、サンタさんに何をお願いする？', "It's Christmas! What will you ask Santa for?", 'season', 'happy'),
    ('bye', '遊んでくれてありがとう！ また来てね！', "Thanks for playing with me! Come back soon!", 'bye', 'happy'),
]


def find(text: str):
    digest = hashlib.sha1(text.encode('utf-8')).hexdigest()[:12]
    for folder in FOLDERS:
        path = folder / f'janken_{digest}_tail.wav'
        if path.is_file() and path.stat().st_size > 44:
            return path
    return None


def main():
    out = ROOT / 'public' / 'rei' / 'voice'
    out.mkdir(parents=True, exist_ok=True)
    rows, missing = [], []
    for ident, ja, en, group, emotion in LINES:
        wav = find(ja)
        if wav is None:
            missing.append(ident)
            continue
        with wave.open(str(wav)) as w:
            seconds = round(w.getnframes() / w.getframerate(), 2)
        target = out / f'{ident}.mp3'
        subprocess.run([str(FFMPEG), '-y', '-loglevel', 'error', '-i', str(wav), '-ac', '1', '-ar', '24000',
                        '-codec:a', 'libmp3lame', '-b:a', '48k', str(target)], check=True)
        rows.append({'id': ident, 'ja': ja, 'en': en, 'group': group, 'emotion': emotion, 'seconds': seconds})
    if missing:
        sys.exit('録音が見つかりません: ' + ', '.join(missing))
    ts = ["// tools/build_rei_voice.py が書き出したファイル。手で直さない（台詞の文字は録音と同じでなければならない）。",
          "export interface ReiLine { id: string; ja: string; en: string; group: string; emotion: 'happy' | 'neutral' | 'surprised'; seconds: number }",
          'export const reiLines: ReiLine[] = ' + json.dumps(rows, ensure_ascii=False, indent=2) + ' as ReiLine[]', '']
    (ROOT / 'src' / 'data' / 'reiVoice.generated.ts').write_text('\n'.join(ts), encoding='utf-8')
    total = sum(p.stat().st_size for p in out.glob('*.mp3'))
    print(len(rows), 'clips,', round(total / 1024), 'KB total')


if __name__ == '__main__':
    main()
