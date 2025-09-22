'use client';

import React from 'react';

interface TaskSectionHeaderProps {
  title: string;
  subtitle?: string;
  badge?: string;
  onAddTask: () => void;
}

export default function TaskSectionHeader({ 
  title, 
  subtitle, 
  badge, 
  onAddTask 
}: TaskSectionHeaderProps) {
  // 今日の日付を取得
  const getTodayDate = () => {
    return new Date().toLocaleDateString('ja-JP', {
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <div className="flex items-center justify-between mb-6">
      <div className="flex items-center space-x-2">
        <div className="w-6 h-6 bg-red-100 rounded flex items-center justify-center">
          <span className="text-red-600 text-sm">📋</span>
        </div>
        <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
        <span className="text-sm text-gray-500">
          {subtitle || getTodayDate()}
        </span>
        {badge && (
          <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">
            {badge}
          </span>
        )}
      </div>
      <button 
        onClick={onAddTask}
        className="text-red-500 hover:text-red-600 text-sm font-medium transition-colors"
      >
        + Add task
      </button>
    </div>
  );
}
