# TUTTI.SYS — ポートフォリオ

[TsuchiyaHaruki](https://github.com/TsuchiyaHaruki) のポートフォリオサイト。
ゲームHUD風のデザインで、リポジトリの情報や統計は GitHub API からライブ取得(1時間キャッシュ)。

## ページ

- `/` — プレイヤープロフィール(アバター、レベル、統計、自己紹介・スキル・制作実績、プロジェクト一覧)
- `/dashboard` — コマンドセンター(XPバー、使用言語ドーナツチャート、アクティビティグラフ、リポジトリ一覧、ミッションログ)

## 起動方法

```bash
npm install
npm run dev
```

http://localhost:3000 を開く。

本番ビルド:

```bash
npm run build
npm start
```

## 技術スタック

- Next.js 16(App Router / Turbopack)
- React 19 / TypeScript
- Tailwind CSS v4
- GitHub REST API(トークンなしでも動作。環境変数 `GITHUB_TOKEN` を設定するとレート制限が緩和されます)

## 隠し要素

サイト上でコナミコマンド(↑↑↓↓←→←→BA)を入力すると…?

## カスタマイズ

- 対象の GitHub ユーザーを変えたい → [lib/site.ts](lib/site.ts) の `USERNAME`
- PROJECTS に載せるリポジトリ・説明・担当 → [lib/github.ts](lib/github.ts) の `FEATURED_PROJECTS`(チーム開発は自動で先頭に並ぶ)
- 自己紹介・スキル・制作実績 → [components/Briefing.tsx](components/Briefing.tsx)
- タイプライターの文言 → [app/page.tsx](app/page.tsx) の `Typewriter` の `phrases`
- 配色 → [app/globals.css](app/globals.css) の `:root` のCSS変数
