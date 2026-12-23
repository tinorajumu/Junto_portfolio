# Junto Murai クリエイティブポートフォリオ

配信UI × 3D水槽ファクトリー × 無限の深海水族館をコンセプトにしたインタラクティブ・ポートフォリオサイト。
仕様書: [`planing/portfolio_specification_v1.pdf`](planing/portfolio_specification_v1.pdf)

## 技術スタック

- React + TypeScript + Vite
- Tailwind CSS（UTSUSHIYO風ダーク×ゴールドUI）
- Three.js + @pixiv/three-vrm（3D水槽・FBXボディ・VRMお面）
- GSAP（水流連動インタラクティブ年表）
- Web Speech API（AIコンシェルジュマスコット、音声認識・合成）
- ブラウザ LocalStorage（クリック数・年表エネルギー・感想ログの永続化）

## セットアップ

```bash
npm install
npm run dev       # 開発サーバー
npm run build     # 本番ビルド（dist/）
npm run preview   # ビルド結果のプレビュー
```

## シーン

1. Profile — 経歴・肩書（PixelBloom運営）・Pixel Bloom・作ったもの・SNS・イベント（ポップアップ）
2. Timeline — 水流連動型の年表（流し込むと Factory が起動）
3. Factory — 3D水槽。白河零が、零の動きエンジンで作った動きと録音の声（字幕つき）でランダムに披露する
4. Abroad — アーカンソー留学の写真と数字
5. Contact — メール（Gmail・メールアプリの下書きを開く）、AIの使い方とクレジット

日本語/英語はヘッダーのボタンで切り替え。文言は `src/data/*.ts` と `src/i18n/dictionary.ts`。
イースターエッグ: Shift を押しながら D→S→K→R（Esc で戻る）。プロフィール写真を素早く5回クリックでも…。

## 3Dモデル素材

`public/models/` に以下を配置しています（自作AIVtuberプロジェクトの素材を流用）。

- `body.glb` — ボディ（骨格）。元の `tools/source/body.fbx`（約18.6MB）を `tools/slim_body.py` でテクスチャを縮めて作った軽量版（約2.7MB）
- `mask.vrm` — お面（表情制御用）
- `motion/idle.fbx` / `walk.fbx` / `run.fbx` / `jump.fbx` — モーションクリップ

## 白河零の動きと声（あらかじめ作ったもの。その場では生成しない）

- 動き: `public/rei/motions.json`。零の動きエンジン（AIVtuber の human_motion.js）を素体の骨で回して書き出したもの。
  作り直し: `npm run dev -- --port 5199` を起動して `py -3.11 tools/bake_rei_motions.py` → `py -3.11 tools/trim_rei_motions.py`
- 声: `public/rei/voice/*.mp3`。AIVtuber 側にある作り置きの録音（Qwen3-TTS + Seed-VC）から、台詞の文字で探して変換したもの。
  作り直し: `py -3.11 tools/build_rei_voice.py`（台詞の一覧は `src/data/reiVoice.generated.ts` に書き出される）

## 感想（コメント）の初期化

感想は訪問者それぞれのブラウザ（localStorage）にだけ入っている。`src/lib/PortfolioContext.tsx` の `FEEDBACK_RESET_EPOCH` の日付を新しくすると、次に開いたときに1回だけ空になる。

素材を差し替える場合は同名でこのディレクトリ内のファイルを置き換えてください。

## デプロイ

`main` ブランチへの push で GitHub Actions（`.github/workflows/deploy.yml`）が自動的に
GitHub Pages へビルド・デプロイします。リポジトリの Settings → Pages → Source が
「GitHub Actions」になっていることを確認してください。

`vite.config.ts` の `base` はリポジトリ名に合わせて設定しています。リポジトリ名を変更した場合は
`base: '/<リポジトリ名>/'` も合わせて変更してください。
