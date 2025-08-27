'use client';

import React from 'react';
import Image from 'next/image';
import { MenuItemType, User } from '@/types/common';
import {
  DashboardIcon,
  VitalTaskIcon,
  MyTaskIcon,
  CategoriesIcon,
  SettingsIcon,
  HelpIcon,
  LogoutIcon
} from '@/lib/icons';

interface SidebarProps {
  user: User;
  activeMenuItem?: string;
  onMenuClick?: (menuId: string) => void;
}

const menuItems: MenuItemType[] = [
  {
    id: 'dashboard',
    label: 'Dashboard',
    icon: DashboardIcon,
    href: '/dashboard'
  },
  {
    id: 'vital-task',
    label: 'Vital Task',
    icon: VitalTaskIcon,
    href: '/vital-task'
  },
  {
    id: 'my-task',
    label: 'My Task',
    icon: MyTaskIcon,
    href: '/my-task'
  },
  {
    id: 'task-categories',
    label: 'Task Categories',
    icon: CategoriesIcon,
    href: '/task-categories'
  },
  {
    id: 'settings',
    label: 'Settings',
    icon: SettingsIcon,
    href: '/settings'
  },
  {
    id: 'help',
    label: 'Help',
    icon: HelpIcon,
    href: '/help'
  }
];

export default function Sidebar({ user, activeMenuItem = 'dashboard', onMenuClick }: SidebarProps) {
  const handleMenuClick = (menuId: string) => {
    if (onMenuClick) {
      onMenuClick(menuId);
    }
  };

  return (
    <div className="w-80 bg-gradient-to-b from-red-400 to-red-500 text-white flex flex-col h-screen">
      {/* User Profile Section */}
      <div className="p-6 flex flex-col items-center">
        <div className="relative w-16 h-16 mb-4">
          <Image
            src={user.avatar || "/placeholder-avatar.svg"}
            alt={user.name}
            width={64}
            height={64}
            className="rounded-full object-cover"
          />
        </div>
        <h3 className="text-lg font-semibold text-white">{user.name}</h3>
        <p className="text-red-100 text-sm">{user.email}</p>
      </div>

      {/* Navigation Menu */}
      <nav className="flex-1 px-4">
        <ul className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeMenuItem === item.id;
            
            return (
              <li key={item.id}>
                <button
                  onClick={() => handleMenuClick(item.id)}
                  className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-left transition-all duration-200 ${
                    isActive
                      ? 'bg-white bg-opacity-20 text-white shadow-lg'
                      : 'text-red-100 hover:bg-white hover:bg-opacity-10 hover:text-white'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span className="font-medium">{item.label}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Logout Button */}
      <div className="p-4">
        <button
          onClick={() => handleMenuClick('logout')}
          className="w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-red-100 hover:bg-white hover:bg-opacity-10 hover:text-white transition-all duration-200"
        >
          <LogoutIcon className="w-5 h-5" />
          <span className="font-medium">Logout</span>
        </button>
      </div>
    </div>
  );
}
