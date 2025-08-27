import type { Meta, StoryObj } from '@storybook/react';
import Header from './Header';

const meta = {
  title: 'Layout/Header',
  component: Header,
  parameters: {
    layout: 'fullscreen',
  },
  tags: ['autodocs'],
  argTypes: {
    userName: {
      control: 'text',
      description: 'ユーザー名',
    },
    currentDate: {
      control: 'text',
      description: '現在の日付',
    },
    onSearchChange: {
      action: 'search changed',
      description: '検索クエリが変更された時のコールバック',
    },
    onNotificationClick: {
      action: 'notification clicked',
      description: '通知ボタンがクリックされた時のコールバック',
    },
    onCalendarClick: {
      action: 'calendar clicked',
      description: 'カレンダーボタンがクリックされた時のコールバック',
    },
    onInviteClick: {
      action: 'invite clicked',
      description: '招待ボタンがクリックされた時のコールバック',
    },
  },
} satisfies Meta<typeof Header>;

export default meta;
type Story = StoryObj<typeof meta>;

// デフォルトのストーリー
export const Default: Story = {
  args: {
    userName: '田中太郎',
    currentDate: '2024年12月26日',
  },
};

// 長いユーザー名のケース
export const LongUserName: Story = {
  args: {
    userName: 'とても長いユーザー名の場合のテストケース',
    currentDate: '2024年12月26日',
  },
};

// 英語のユーザー名のケース
export const EnglishUser: Story = {
  args: {
    userName: 'John Smith',
    currentDate: 'December 26, 2024',
  },
};

// インタラクティブなストーリー
export const Interactive: Story = {
  args: {
    userName: 'インタラクティブユーザー',
    currentDate: '2024年12月26日',
    onSearchChange: (query: string) => {
      console.log('検索クエリ:', query);
    },
    onNotificationClick: () => {
      console.log('通知がクリックされました');
    },
    onCalendarClick: () => {
      console.log('カレンダーがクリックされました');
    },
    onInviteClick: () => {
      console.log('招待がクリックされました');
    },
  },
  parameters: {
    docs: {
      description: {
        story: 'すべてのイベントハンドラーが設定されたインタラクティブなヘッダーです。',
      },
    },
  },
};
