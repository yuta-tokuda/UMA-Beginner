# ウマビギナー フロントエンド環境ドキュメント

## 使用技術スタック

このリポジトリは、MVP のフロントエンド開発を素早く進めるために、以下の構成でセットアップしています。

### アプリケーション

- React
- TypeScript
- Vite
- React Router
- Zustand
- Zod

### UI / スタイル

- Tailwind CSS
- Radix UI（Dialog）

### 品質管理 / テスト

- ESLint
- Prettier
- Vitest
- Playwright
- Testing Library

### デプロイ前提

- Vercel（静的 SPA 配信）

## ローカルで動作させる方法

### 1. 前提環境

- Node.js: `22.x` LTS 推奨
- npm: `10.x` 以上推奨

> `23.x` でも動作する場合がありますが、一部ツールの警告を避けるために LTS を推奨します。

### 2. 依存関係をインストール

```bash
npm install
```

### 3. 開発サーバーを起動

```bash
npm run dev
```

起動後、表示された URL（通常 `http://localhost:5173`）にアクセスしてください。

### 4. よく使うコマンド

```bash
# 型チェック
npm run typecheck

# Lint
npm run lint

# Lint 自動修正
npm run lint:fix

# フォーマット
npm run format

# 単体テスト
npm run test

# カバレッジ付きテスト
npm run test:coverage

# E2E テスト
npm run e2e

# 本番ビルド
npm run build

# ビルド結果のローカル確認
npm run preview
```

### 5. Playwright 初回セットアップ

E2E テストを初めて実行する場合は、ブラウザ実体のインストールが必要です。

```bash
npx playwright install
```
