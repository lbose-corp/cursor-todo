/** @type {import('next').NextConfig} */
const nextConfig = {
  // Next.js 15では appDir は標準となったため experimental から削除
  typescript: {
    // TypeScript エラーがあってもビルドを続行する場合は true に設定
    ignoreBuildErrors: false,
  },
  eslint: {
    // ESLint エラーがあってもビルドを続行する場合は true に設定
    ignoreDuringBuilds: false,
  },
  // Next.js 15の新機能: Turbopack の開発環境での使用（オプション）
  // experimental: {
  //   turbo: {
  //     rules: {
  //       '*.svg': {
  //         loaders: ['@svgr/webpack'],
  //         as: '*.js',
  //       },
  //     },
  //   },
  // },
}

module.exports = nextConfig
