'use client';

import React, { useState } from 'react';
import Sidebar from './Sidebar';
import Header from './Header';
import { User } from '@/types/common';

interface DashboardLayoutProps {
  children: React.ReactNode;
  user: User;
}

export default function DashboardLayout({ children, user }: DashboardLayoutProps) {
  const [activeMenuItem, setActiveMenuItem] = useState('dashboard');
  const [searchQuery, setSearchQuery] = useState(''); // 検索機能用の状態

  // 現在の日付を取得
  const getCurrentDate = () => {
    const now = new Date();
    return now.toLocaleDateString('en-US', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    });
  };

  const handleMenuClick = (menuId: string) => {
    if (menuId === 'logout') {
      // ログアウト処理
      console.log('Logout clicked');
      return;
    }
    setActiveMenuItem(menuId);
  };

  const handleSearchChange = (query: string) => {
    setSearchQuery(query);
    // 検索処理をここに実装
    console.log('Search query:', query, 'Current stored query:', searchQuery);
  };

  const handleNotificationClick = () => {
    console.log('Notification clicked');
  };

  const handleCalendarClick = () => {
    console.log('Calendar clicked');
  };

  const handleInviteClick = () => {
    console.log('Invite clicked');
  };

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <Sidebar
        user={user}
        activeMenuItem={activeMenuItem}
        onMenuClick={handleMenuClick}
      />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <Header
          userName={user.name}
          currentDate={getCurrentDate()}
          onSearchChange={handleSearchChange}
          onNotificationClick={handleNotificationClick}
          onCalendarClick={handleCalendarClick}
          onInviteClick={handleInviteClick}
        />

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto">
          <div className="p-8">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
