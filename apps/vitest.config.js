const { defineConfig } = require('vitest/config')
const { resolve } = require('path')

module.exports = defineConfig({
  test: {
    // テスト環境をjsdomに設定
    environment: 'jsdom',
    
    // セットアップファイル
    setupFiles: ['./vitest.setup.ts'],
    
    // テストファイルのパターン
    include: ['src/**/*.{test,spec}.{js,mjs,cjs,ts,mts,cts,jsx,tsx}'],
    
    // 除外するパターン
    exclude: [
      'node_modules',
      'dist',
      '.next',
      'coverage',
      'storybook-static',
      '**/*.stories.{js,jsx,ts,tsx}',
    ],
    
    // グローバルな設定
    globals: true,
    
    // カバレッジ設定
    coverage: {
      provider: 'v8',
      reporter: ['text', 'json', 'html'],
      reportsDirectory: './coverage',
      include: ['src/**/*.{js,jsx,ts,tsx}'],
      exclude: [
        'src/**/*.d.ts',
        'src/**/*.stories.{js,jsx,ts,tsx}',
        'src/**/__tests__/**',
        'src/**/__mocks__/**',
      ],
      thresholds: {
        global: {
          branches: 80,
          functions: 80,
          lines: 80,
          statements: 80,
        },
      },
    },
  },
  
  // パスエイリアスの設定
  resolve: {
    alias: {
      '@': resolve(process.cwd(), './src'),
    },
  },
})
