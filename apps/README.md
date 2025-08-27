# Next.js + TypeScript + Tailwind CSS プロジェクト

このプロジェクトは [Next.js](https://nextjs.org/)、[TypeScript](https://www.typescriptlang.org/)、[Tailwind CSS](https://tailwindcss.com/) を使用して構築されています。

## 機能

- ⚡ **Next.js 15.4.4** - 最新の React フレームワーク（Turbopack対応）
- ⚛️ **React 19** - 最新のReactバージョン
- 🔷 **TypeScript 5.7** - 型安全性
- 🎨 **Tailwind CSS 3.4** - ユーティリティファーストCSS
- 📱 **レスポンシブデザイン** - モバイルファースト
- 🌙 **ダークモード対応** - 自動テーマ切り替え
- 🔍 **ESLint 9** - コード品質管理
- 🚀 **App Router** - Next.jsの標準ルーティングシステム
- 🏎️ **Turbopack** - 高速バンドラー（開発環境）

## セットアップ

### 1. 依存関係のインストール

```bash
npm install
# または
yarn install
# または
pnpm install
```

### 2. 開発サーバーの起動

```bash
npm run dev
# または
yarn dev
# または
pnpm dev
```

ブラウザで [http://localhost:3000](http://localhost:3000) を開いて結果を確認してください。

## 利用可能なスクリプト

- `npm run dev` - 開発サーバーを起動
- `npm run dev:turbo` - Turbopack使用で開発サーバーを起動（高速）
- `npm run build` - 本番用にアプリケーションをビルド
- `npm run start` - 本番サーバーを起動
- `npm run lint` - ESLintでコードをチェック
- `npm run type-check` - TypeScriptの型チェックを実行

## カスタマイズ

### Tailwind CSS

`tailwind.config.ts` ファイルでTailwind CSSの設定をカスタマイズできます。

### TypeScript

`tsconfig.json` ファイルでTypeScriptの設定を調整できます。パスエイリアスが設定されており、`@/` で `src/` ディレクトリを参照できます。

## デプロイ

### Vercel（推奨）

Next.jsアプリケーションをデプロイする最も簡単な方法は、Next.jsの作成者による [Vercel Platform](https://vercel.com/new) を使用することです。

詳細については、[Next.js deployment documentation](https://nextjs.org/docs/deployment) をご確認ください。

## 詳細情報

- [Next.js Documentation](https://nextjs.org/docs) - Next.jsの機能とAPIについて学ぶ
- [Learn Next.js](https://nextjs.org/learn) - インタラクティブなNext.jsチュートリアル
- [TypeScript Documentation](https://www.typescriptlang.org/docs/) - TypeScriptについて学ぶ
- [Tailwind CSS Documentation](https://tailwindcss.com/docs) - Tailwind CSSについて学ぶ
