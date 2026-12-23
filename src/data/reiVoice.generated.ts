// tools/build_rei_voice.py が書き出したファイル。手で直さない（台詞の文字は録音と同じでなければならない）。
export interface ReiLine { id: string; ja: string; en: string; group: string; emotion: 'happy' | 'neutral' | 'surprised'; seconds: number }
export const reiLines: ReiLine[] = [
  {
    "id": "hello1",
    "ja": "こんれい～！来てくれてありがとう！AIの私と、おしゃべりしていってね！",
    "en": "Konrei~! Thanks for coming! Come chat with me — I'm an AI!",
    "group": "greet",
    "emotion": "happy",
    "seconds": 4.81
  },
  {
    "id": "hello2",
    "ja": "こんれい～！AI VTuberの白河零だよ。マイクに話しかけてくれたら、お返事するね！",
    "en": "Konrei~! I'm Rei Shirakawa, an AI VTuber. Talk into your mic and I'll answer!",
    "group": "greet",
    "emotion": "happy",
    "seconds": 6.24
  },
  {
    "id": "hello3",
    "ja": "こんれい～！白河零だよ。話しかけてくれてありがとう！",
    "en": "Konrei~! It's Rei Shirakawa. Thanks for talking to me!",
    "group": "greet",
    "emotion": "happy",
    "seconds": 3.81
  },
  {
    "id": "morning",
    "ja": "おはれい～！朝から来てくれてありがとう！",
    "en": "Ohare~i! Thanks for dropping by so early!",
    "group": "greet",
    "emotion": "happy",
    "seconds": 2.37
  },
  {
    "id": "evening",
    "ja": "来てくれてありがとう！おつれい～！よかったら、Xもフォローしてね！",
    "en": "Thanks for coming! Otsurei~! Follow me on X if you like!",
    "group": "bye",
    "emotion": "happy",
    "seconds": 4.76
  },
  {
    "id": "self_intro",
    "ja": "私は白河零！DSKRで生まれた、AIの新人VTuberだよ。マイクに話しかけてくれたら、お返事するね！",
    "en": "I'm Rei Shirakawa! A new AI VTuber born at DSKR. Talk into your mic and I'll answer!",
    "group": "self",
    "emotion": "happy",
    "seconds": 8.74
  },
  {
    "id": "dskr",
    "ja": "私はね、ノベルゲームを作ってたクリエイター集団、DSKRで生まれたんだ！",
    "en": "I was born at DSKR, a creator group that started out making visual novels!",
    "group": "self",
    "emotion": "happy",
    "seconds": 5.83
  },
  {
    "id": "ai_voice",
    "ja": "声も動きも、AIで動いてるんだ。なんでも話しかけてみてね！",
    "en": "My voice and my movements are all driven by AI. Ask me anything!",
    "group": "self",
    "emotion": "happy",
    "seconds": 4.29
  },
  {
    "id": "yes_ai",
    "ja": "うん、私はAI VTuberの白河零だよ！声も動きも、AIで動いてるんだ。",
    "en": "Yep, I'm the AI VTuber Rei Shirakawa! My voice and movements are driven by AI.",
    "group": "self",
    "emotion": "happy",
    "seconds": 6.2
  },
  {
    "id": "birthday",
    "ja": "誕生日は10月10日だよ！年齢は、19歳っていうことになってるんだ。",
    "en": "My birthday is October 10th! I'm supposed to be 19.",
    "group": "self",
    "emotion": "happy",
    "seconds": 5.04
  },
  {
    "id": "food",
    "ja": "好きなものはね、お寿司！特にマグロ！あとは炭酸ジュースと、ふかふかのお布団かな。",
    "en": "I love sushi — especially tuna! And fizzy drinks, and a fluffy futon.",
    "group": "self",
    "emotion": "happy",
    "seconds": 6.37
  },
  {
    "id": "thanks_back",
    "ja": "こちらこそ、ありがとう！楽しかったよ！",
    "en": "Thank you too! I had a great time!",
    "group": "thanks",
    "emotion": "happy",
    "seconds": 2.76
  },
  {
    "id": "like_word",
    "ja": "好きな言葉は「ありがとう」かな！言われると、すっごく元気が出るんだ。",
    "en": "My favorite word is 'thank you'! Hearing it really cheers me up.",
    "group": "thanks",
    "emotion": "happy",
    "seconds": 4.19
  },
  {
    "id": "praise",
    "ja": "えへへ、ありがとう！そう言われると、調子に乗っちゃうよ？",
    "en": "Ehehe, thanks! Say that and I might get carried away!",
    "group": "shy",
    "emotion": "happy",
    "seconds": 3.81
  },
  {
    "id": "shy",
    "ja": "ちょっと照れるけど……、こっちを見てくれてありがとう！",
    "en": "A little embarrassing, but... thanks for looking my way!",
    "group": "shy",
    "emotion": "happy",
    "seconds": 3.44
  },
  {
    "id": "genki",
    "ja": "元気だよ！来てくれてありがとう。今日は楽しんでる？",
    "en": "I'm doing great! Thanks for coming. Are you having fun today?",
    "group": "greet",
    "emotion": "happy",
    "seconds": 3.48
  },
  {
    "id": "think1",
    "ja": "うーん、そうだなあ……。",
    "en": "Hmm, let me see...",
    "group": "think",
    "emotion": "neutral",
    "seconds": 2.1
  },
  {
    "id": "think2",
    "ja": "えっとね……、ちょっと考えさせて！",
    "en": "Um... let me think for a moment!",
    "group": "think",
    "emotion": "neutral",
    "seconds": 2.38
  },
  {
    "id": "think3",
    "ja": "いい質問！ちょっと待ってね。",
    "en": "Good question! Give me a second.",
    "group": "think",
    "emotion": "neutral",
    "seconds": 1.97
  },
  {
    "id": "game_play",
    "ja": "ミニゲームで遊ぼう！ 私、けっこう強いよ？",
    "en": "Let's play a mini-game! I'm pretty good, you know?",
    "group": "play",
    "emotion": "happy",
    "seconds": 3.02
  },
  {
    "id": "game_pick",
    "ja": "好きなゲームを選んでね！",
    "en": "Pick whichever game you like!",
    "group": "play",
    "emotion": "happy",
    "seconds": 1.49
  },
  {
    "id": "nice",
    "ja": "ふふ、いい感じ！",
    "en": "Heh, this is going well!",
    "group": "play",
    "emotion": "happy",
    "seconds": 1.58
  },
  {
    "id": "win",
    "ja": "やったー！ 零の勝ち！",
    "en": "Yay! Rei wins!",
    "group": "play",
    "emotion": "happy",
    "seconds": 1.97
  },
  {
    "id": "lets_go",
    "ja": "全力でいくよ！",
    "en": "I'm going all out!",
    "group": "play",
    "emotion": "neutral",
    "seconds": 1.05
  },
  {
    "id": "easy",
    "ja": "オッケー、のんびりやろうね！",
    "en": "Okay, let's take it easy!",
    "group": "play",
    "emotion": "happy",
    "seconds": 1.75
  },
  {
    "id": "oops",
    "ja": "あれ、まずいかも…",
    "en": "Uh-oh, that might be bad...",
    "group": "oops",
    "emotion": "surprised",
    "seconds": 1.56
  },
  {
    "id": "wow",
    "ja": "うわ、やるね！",
    "en": "Whoa, nice one!",
    "group": "oops",
    "emotion": "surprised",
    "seconds": 0.92
  },
  {
    "id": "tongue1",
    "ja": "いくよ！生麦、生米、生卵！……言えた？ちゃんと言えてたよね！",
    "en": "Here goes! Tongue twister time... did I get it right? I think I did!",
    "group": "fun",
    "emotion": "happy",
    "seconds": 5.14
  },
  {
    "id": "tongue2",
    "ja": "よーし、隣の客はよく柿食う客だ！……ふふ、噛まなかった！",
    "en": "Okay! Another tongue twister... heh, I didn't trip!",
    "group": "fun",
    "emotion": "happy",
    "seconds": 5.87
  },
  {
    "id": "asmr",
    "ja": "ASMRはね、耳元でささやく配信なんだ。ちょっとやってみるね。",
    "en": "ASMR is a stream where I whisper close to your ear. Let me try a little.",
    "group": "fun",
    "emotion": "neutral",
    "seconds": 5.06
  },
  {
    "id": "xmas1",
    "ja": "メリークリスマス！サンタさん、私のところにも来てくれるかな？",
    "en": "Merry Christmas! I wonder if Santa will visit me too?",
    "group": "season",
    "emotion": "happy",
    "seconds": 4.01
  },
  {
    "id": "xmas2",
    "ja": "クリスマスだね！君は、サンタさんに何をお願いする？",
    "en": "It's Christmas! What will you ask Santa for?",
    "group": "season",
    "emotion": "happy",
    "seconds": 3.85
  },
  {
    "id": "bye",
    "ja": "遊んでくれてありがとう！ また来てね！",
    "en": "Thanks for playing with me! Come back soon!",
    "group": "bye",
    "emotion": "happy",
    "seconds": 2.44
  }
] as ReiLine[]
