import type { StorybookConfig } from '@storybook/react-webpack5';
import path from 'path';

const config: StorybookConfig = {
  stories: [
    '../src/**/*.mdx',
    '../src/**/*.stories.@(js|jsx|mjs|ts|tsx)',
  ],
  addons: [
    '@storybook/addon-essentials',
    '@storybook/addon-a11y',
  ],
  framework: {
    name: '@storybook/react-webpack5',
    options: {},
  },
  core: {
    builder: '@storybook/builder-webpack5',
  },
  staticDirs: ['../public'],
  typescript: {
    check: false,
    reactDocgen: 'react-docgen-typescript',
    reactDocgenTypescriptOptions: {
      shouldExtractLiteralValuesFromEnum: true,
      propFilter: (prop) => (prop.parent ? !/node_modules/.test(prop.parent.fileName) : true),
    },
  },
  webpackFinal: async (config) => {
    // config.module の型安全な初期化
    if (!config.module) {
      config.module = { rules: [] };
    }
    if (!config.module.rules) {
      config.module.rules = [];
    }

    // 既存のCSSルールを削除
    config.module.rules = config.module.rules.filter((rule: any) => {
      if (rule && rule.test) {
        const testStr = rule.test.toString();
        return !testStr.includes('css');
      }
      return true;
    });

    // PostCSS処理でTailwind CSSを有効にする（修正版）
    config.module.rules.push({
      test: /\.css$/,
      use: [
        'style-loader',
        {
          loader: 'css-loader',
          options: {
            importLoaders: 1,
            modules: false,
          },
        },
        {
          loader: 'postcss-loader',
          options: {
            postcssOptions: {
              plugins: [
                require('tailwindcss'),
                require('autoprefixer'),
              ],
            },
          },
        },
      ],
    });

    // remove existing ts/tsx rules if any
    config.module.rules = config.module.rules.filter((rule: any) => {
      const test = rule && rule.test;
      return !(test && test.toString().includes('tsx'));
    });

    // Use babel-loader for TS/TSX
    config.module.rules.push({
      test: /\.(ts|tsx)$/,
      exclude: /node_modules/,
      use: [
        {
          loader: require.resolve('babel-loader'),
          options: {
            presets: [
              require.resolve('@babel/preset-env'),
              [require.resolve('@babel/preset-react'), { runtime: 'automatic' }],
              require.resolve('@babel/preset-typescript'),
            ],
          },
        },
      ],
    });

    if (!config.resolve) {
      config.resolve = { extensions: ['.ts', '.tsx', '.js', '.jsx'] } as any;
    } else {
      config.resolve.extensions = Array.from(new Set([...(config.resolve.extensions || []), '.ts', '.tsx', '.js', '.jsx']));
    }

    config.resolve!.alias = {
      ...(config.resolve!.alias || {}),
      '@': path.resolve(__dirname, '../src'),
      '@/components': path.resolve(__dirname, '../src/components'),
      '@/lib': path.resolve(__dirname, '../src/lib'),
      '@/types': path.resolve(__dirname, '../src/types'),
      '@/styles': path.resolve(__dirname, '../src/styles'),
      // next/image をモックに置き換え
      'next/image': path.resolve(__dirname, './next-image-mock.tsx'),
    };

    return config;
  },
};

export default config;
