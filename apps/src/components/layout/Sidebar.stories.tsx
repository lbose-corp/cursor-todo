import type { Meta, StoryObj } from '@storybook/react';
import Sidebar from './Sidebar';
import { User } from '@/types/common';

const meta = {
  title: 'Layout/Sidebar',
  component: Sidebar,
  parameters: {
    layout: 'fullscreen',
  },
  tags: ['autodocs'],
  argTypes: {
    user: {
      control: 'object',
      description: 'ユーザー情報',
    },
    activeMenuItem: {
      control: 'select',
      options: ['dashboard', 'vital-task', 'my-task', 'task-categories', 'settings', 'help'],
      description: 'アクティブなメニュー項目',
    },
    onMenuClick: {
      action: 'menu clicked',
      description: 'メニューがクリックされた時のコールバック',
    },
  },
} satisfies Meta<typeof Sidebar>;

export default meta;
type Story = StoryObj<typeof meta>;

// デフォルトユーザー
const defaultUser: User = {
  id: '1',
  name: '田中太郎',
  email: 'tanaka@example.com',
  avatar: '/placeholder-avatar.svg',
};

// デフォルトのストーリー
export const Default: Story = {
  args: {
    user: defaultUser,
    activeMenuItem: 'dashboard',
  },
};

// ダッシュボードがアクティブ
export const DashboardActive: Story = {
  args: {
    user: defaultUser,
    activeMenuItem: 'dashboard',
  },
};

// マイタスクがアクティブ
export const MyTaskActive: Story = {
  args: {
    user: defaultUser,
    activeMenuItem: 'my-task',
  },
};

// 設定がアクティブ
export const SettingsActive: Story = {
  args: {
    user: defaultUser,
    activeMenuItem: 'settings',
  },
};

// 長い名前のユーザー
export const LongNameUser: Story = {
  args: {
    user: {
      id: '2',
      name: 'とても長いユーザー名のテストケース',
      email: 'very-long-email-address@example.com',
      avatar: '/placeholder-avatar.svg',
    },
    activeMenuItem: 'dashboard',
  },
};

// 英語ユーザー
export const EnglishUser: Story = {
  args: {
    user: {
      id: '3',
      name: 'John Smith',
      email: 'john.smith@company.com',
      avatar: '/placeholder-avatar.svg',
    },
    activeMenuItem: 'vital-task',
  },
};

// インタラクティブなストーリー
export const Interactive: Story = {
  args: {
    user: defaultUser,
    activeMenuItem: 'dashboard',
    onMenuClick: (menuId: string) => {
      console.log('メニューがクリックされました:', menuId);
    },
  },
  parameters: {
    docs: {
      description: {
        story: 'メニュークリックイベントが設定されたインタラクティブなサイドバーです。',
      },
    },
  },
};
