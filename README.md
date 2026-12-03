# tateren.github.io

tateren のブログ（メモ帳）です。[Astro](https://astro.build/) で作り、GitHub Pages で公開しています。

https://tateren.github.io/

## 必要なもの

- Node.js 22.23.4 以上（v24 で動作確認済み）

## 使い方

```bash
npm install
npm run dev      # 開発サーバー（http://localhost:4321/）
npm run build    # 型チェック（astro check）と本番ビルド。出力は dist/
npm run preview  # dist/ をローカルで配信
```

本番ビルドには Google Analytics（GA4）のタグが入ります。ローカルで本番ビルドを確認するときに計測したくない場合は、`PUBLIC_DISABLE_GA=1` を付けてビルドします。

```bash
PUBLIC_DISABLE_GA=1 npm run build
```

## 記事を書く

`content/blog/<slug>/index.md` を作ります。フォルダ名がそのまま URL（`/<slug>/`）になります。画像は同じフォルダに置き、相対パス（`![alt](./image.png)`）で参照します。

```yaml
---
title: 記事タイトル
date: "2026-12-03T09:00:00.000Z"
description: "説明文" # 省略すると本文の抜粋を使う
---
```

## 構成

| パス                           | 内容                                             |
| ------------------------------ | ------------------------------------------------ |
| `content/blog/`                | 記事（Markdown）                                 |
| `src/content.config.ts`        | 記事の frontmatter のスキーマ                    |
| `src/pages/`                   | トップ、記事ページ、404、RSS（`/rss.xml`）       |
| `src/layouts/BaseLayout.astro` | 共通のレイアウトと `<head>`                      |
| `src/components/`              | SEO、Bio、Google Analytics                       |
| `src/consts.ts`                | サイト名、説明、著者、GA の測定 ID など          |
| `public/`                      | favicon、robots.txt、manifest とアイコン         |
| `scripts/generate-icons.mjs`   | プロフィール画像から manifest 用のアイコンを作る |

プロフィール画像（`src/images/profile-pic.jpg`）を差し替えたときは、`npm run icons` でアイコンを作り直してコミットします。

## 公開

`develop` ブランチに push（マージ）すると、GitHub Actions（`.github/workflows/deploy.yml`）がビルドして GitHub Pages に公開します。Actions のタブから手動で実行することもできます。

GitHub の Settings → Pages の「Build and deployment」の Source は「GitHub Actions」にしておく必要があります。
