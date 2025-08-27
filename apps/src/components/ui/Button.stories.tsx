import type { Meta, StoryObj } from '@storybook/react';
import Button from './Button';

const meta = {
  title: 'UI/Button',
  component: Button,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['primary', 'secondary', 'danger', 'ghost'],
      description: 'ボタンのバリエーション',
    },
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
      description: 'ボタンのサイズ',
    },
    loading: {
      control: 'boolean',
      description: 'ローディング状態',
    },
    disabled: {
      control: 'boolean',
      description: '無効化状態',
    },
    children: {
      control: 'text',
      description: 'ボタンの表示テキスト',
    },
    onClick: {
      action: 'clicked',
      description: 'クリックイベント',
    },
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

// デフォルトのストーリー
export const Default: Story = {
  args: {
    children: 'ボタン',
  },
};

// プライマリボタン
export const Primary: Story = {
  args: {
    variant: 'primary',
    children: 'プライマリボタン',
  },
};

// セカンダリボタン
export const Secondary: Story = {
  args: {
    variant: 'secondary',
    children: 'セカンダリボタン',
  },
};

// デンジャーボタン
export const Danger: Story = {
  args: {
    variant: 'danger',
    children: '削除',
  },
};

// ゴーストボタン
export const Ghost: Story = {
  args: {
    variant: 'ghost',
    children: 'ゴーストボタン',
  },
};

// 小さいサイズ
export const Small: Story = {
  args: {
    size: 'sm',
    children: '小さいボタン',
  },
};

// 中サイズ
export const Medium: Story = {
  args: {
    size: 'md',
    children: '中サイズボタン',
  },
};

// 大きいサイズ
export const Large: Story = {
  args: {
    size: 'lg',
    children: '大きいボタン',
  },
};

// ローディング状態
export const Loading: Story = {
  args: {
    loading: true,
    children: '読み込み中...',
  },
};

// 無効化状態
export const Disabled: Story = {
  args: {
    disabled: true,
    children: '無効化されたボタン',
  },
};

// すべてのバリエーションを表示
export const AllVariants: Story = {
  args: {
    children: 'サンプル',
  },
  render: () => (
    <div className="space-y-4">
      <div className="space-x-4">
        <Button variant="primary">プライマリ</Button>
        <Button variant="secondary">セカンダリ</Button>
        <Button variant="danger">デンジャー</Button>
        <Button variant="ghost">ゴースト</Button>
      </div>
      <div className="space-x-4">
        <Button size="sm">小</Button>
        <Button size="md">中</Button>
        <Button size="lg">大</Button>
      </div>
      <div className="space-x-4">
        <Button loading>ローディング</Button>
        <Button disabled>無効化</Button>
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'すべてのバリエーションを一度に確認できます。',
      },
    },
  },
};
