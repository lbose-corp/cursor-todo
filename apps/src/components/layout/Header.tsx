'use client';

import React from 'react';
import { SearchIcon, NotificationIcon, CalendarIcon, InviteIcon } from '@/lib/icons';

interface HeaderProps {
  userName: string;
  currentDate: string;
  onSearchChange?: (query: string) => void;
  onNotificationClick?: () => void;
  onCalendarClick?: () => void;
  onInviteClick?: () => void;
}

export default function Header({
  userName,
  currentDate,
  onSearchChange,
  onNotificationClick,
  onCalendarClick,
  onInviteClick
}: HeaderProps) {
  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (onSearchChange) {
      onSearchChange(e.target.value);
    }
  };

  return (
    <header className="bg-white shadow-sm border-b border-gray-200 px-8 py-4">
      <div className="flex items-center justify-between">
        {/* Left Section - Logo */}
        <div className="flex items-center">
          <h1 className="text-2xl font-bold">
            <span className="text-red-500">Dash</span>
            <span className="text-gray-800">board</span>
          </h1>
        </div>

        {/* Center Section - Search */}
        <div className="flex-1 max-w-md mx-8">
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <SearchIcon className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              placeholder="Search your task here..."
              className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg leading-5 bg-gray-50 placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-1 focus:ring-red-500 focus:border-red-500 text-sm"
              onChange={handleSearchChange}
            />
            <button className="absolute inset-y-0 right-0 pr-3 flex items-center">
              <div className="bg-red-500 hover:bg-red-600 text-white p-1.5 rounded-md transition-colors">
                <SearchIcon className="h-4 w-4" />
              </div>
            </button>
          </div>
        </div>

        {/* Right Section - Actions and Date */}
        <div className="flex items-center space-x-4">
          {/* Action Buttons */}
          <div className="flex items-center space-x-2">
            <button
              onClick={onNotificationClick}
              className="p-2 text-gray-600 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
            >
              <NotificationIcon className="h-5 w-5" />
            </button>
            
            <button
              onClick={onCalendarClick}
              className="p-2 text-gray-600 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
            >
              <CalendarIcon className="h-5 w-5" />
            </button>
          </div>

          {/* Date Display */}
          <div className="text-right">
            <p className="text-sm font-medium text-gray-900">Tuesday</p>
            <p className="text-xs text-gray-500">{currentDate}</p>
          </div>

          {/* Invite Button */}
          <button
            onClick={onInviteClick}
            className="flex items-center space-x-2 px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg transition-colors border border-red-500"
          >
            <InviteIcon className="h-4 w-4" />
            <span className="text-sm font-medium">Invite</span>
          </button>
        </div>
      </div>

      {/* Welcome Message */}
      <div className="mt-6">
        <h2 className="text-2xl font-bold text-gray-900 flex items-center">
          Welcome back, {userName}
          <span className="ml-2 text-2xl">👋</span>
        </h2>
      </div>
    </header>
  );
}
