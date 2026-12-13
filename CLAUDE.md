# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 概要

cateiru.com の個人サイト。Next.js 16 + React 19 で構築し、本番は vinext 経由で Cloudflare Workers にデプロイする静的サイト。

## コマンド

```bash
# 開発サーバー起動（Next.js）
pnpm dev

# 開発サーバー起動（vinext）
pnpm dev:vinext

# 本番ビルド（vinext）
pnpm build:vinext

# vinext の本番ビルドをローカルで確認
pnpm start:vinext

# Cloudflare Workers へデプロイ（vinext）
pnpm deploy:vinext

# Lint / フォーマットチェック
pnpm check

# Lint / フォーマット自動修正
pnpm check:fix

# Cloudflare 環境型定義の生成
pnpm cf-typegen
```

## アーキテクチャ

- **フレームワーク**: Next.js 16 (App Router)
- **デプロイ先**: Cloudflare Workers（vinext 経由）
- **Cloudflare CLI**: `cf`（Worker の設定は `cloudflare.config.ts`。wrangler は使わない）
- **Lint / フォーマット**: Biome（ESLint・Prettier の代替）
- **CSS**: CSS Modules + PostCSS (postcss-preset-env)
- **フォント**: `@fontsource/line-seed-jp`

### デプロイフロー

本番は Cloudflare Workers Builds でビルド・デプロイする。ビルドコマンドは空欄、デプロイコマンドは `pnpm run deploy:vinext`、本番以外のブランチのデプロイコマンドは `pnpm exec vinext-cloudflare previews deploy`。デプロイ・プレビューのコマンドがそれぞれビルドも行うため、ビルドコマンドは設定しない。

Worker の設定（名前・互換性・カスタムドメイン・キャッシュなど）は `cloudflare.config.ts` に書く。`vite build` を実行すると Cloudflare Vite plugin が `.cloudflare/output/v1/` に Build Output を出力し、`cf` はそれをデプロイする。

### コードスタイル

Biome の設定（`biome.json`）に従う:

- インデント: スペース 2 文字
- クォート: ダブルクォート
- セミコロン: あり
- trailing comma: ES5 準拠

### パスエイリアス

`@/` は `components/` や `app/` などプロジェクトルートへのエイリアスとして使用可能（`tsconfig.json` による）。
