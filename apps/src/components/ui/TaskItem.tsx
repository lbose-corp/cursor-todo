'use client';

import React from 'react';
import { Task } from '@/types/common';

interface TaskItemProps {
  task: Task;
  onToggle: (taskId: string) => void;
  onEdit: (task: Task) => void;
}

export default function TaskItem({ task, onToggle, onEdit }: TaskItemProps) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Completed':
        return 'text-green-600 bg-green-100';
      case 'In Progress':
        return 'text-blue-600 bg-blue-100';
      case 'Not Started':
        return 'text-red-600 bg-red-100';
      default:
        return 'text-gray-600 bg-gray-100';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Completed':
        return '✓';
      case 'In Progress':
        return '⏳';
      case 'Not Started':
        return '⭕';
      default:
        return '⭕';
    }
  };

  return (
    <div className="flex items-center space-x-3 p-4 bg-white border border-gray-200 rounded-lg hover:shadow-sm transition-shadow">
      {/* ステータス表示 */}
      <button
        onClick={() => onToggle(task.id)}
        className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-medium transition-colors ${getStatusColor(task.status)}`}
      >
        {getStatusIcon(task.status)}
      </button>

      {/* タスク情報 */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between">
          <h4 className={`text-sm font-medium ${task.status === 'Completed' ? 'line-through text-gray-500' : 'text-gray-900'}`}>
            {task.title}
          </h4>
          <div className="flex items-center space-x-2">
            {task.date && (
              <span className="text-xs text-gray-500">
                {new Date(task.date).toLocaleDateString('ja-JP')}
              </span>
            )}
            <button
              onClick={() => onEdit(task)}
              className="text-gray-400 hover:text-gray-600 text-xs"
            >
              編集
            </button>
          </div>
        </div>
        {task.description && (
          <p className={`text-sm mt-1 ${task.status === 'Completed' ? 'line-through text-gray-400' : 'text-gray-600'}`}>
            {task.description}
          </p>
        )}
      </div>
    </div>
  );
}
