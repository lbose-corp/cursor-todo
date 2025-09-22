'use client';

import React from 'react';
import { Task } from '@/types/common';

interface CompletedTasksProps {
  tasks: Task[];
  maxDisplayCount?: number;
}

export default function CompletedTasks({ tasks, maxDisplayCount = 5 }: CompletedTasksProps) {
  // 完了済みタスクのみをフィルタリング
  const completedTasks = tasks.filter(task => task.status === 'Completed');

  // 完了済みタスクがない場合
  if (completedTasks.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <div className="flex items-center space-x-2 mb-6">
          <div className="w-6 h-6 bg-green-100 rounded flex items-center justify-center">
            <span className="text-green-600 text-sm">✅</span>
          </div>
          <h3 className="text-lg font-semibold text-gray-900">Completed Task</h3>
        </div>
        
        <div className="text-center py-8 text-gray-500">
          <p className="text-sm">完了したタスクがありません</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      <div className="flex items-center space-x-2 mb-6">
        <div className="w-6 h-6 bg-green-100 rounded flex items-center justify-center">
          <span className="text-green-600 text-sm">✅</span>
        </div>
        <h3 className="text-lg font-semibold text-gray-900">Completed Task</h3>
      </div>
      
      <div className="space-y-2">
        {completedTasks.slice(0, maxDisplayCount).map((task) => (
          <CompletedTaskItem key={task.id} task={task} />
        ))}
        
        {completedTasks.length > maxDisplayCount && (
          <div className="text-center pt-2">
            <span className="text-xs text-gray-500">
              他 {completedTasks.length - maxDisplayCount} 件の完了済みタスク
            </span>
          </div>
        )}
      </div>
    </div>
  );
}

// 完了済みタスクの個別アイテムコンポーネント
interface CompletedTaskItemProps {
  task: Task;
}

function CompletedTaskItem({ task }: CompletedTaskItemProps) {
  return (
    <div className="flex items-center space-x-3 p-2 hover:bg-gray-50 rounded transition-colors">
      <div className="w-4 h-4 bg-green-500 rounded-full flex items-center justify-center">
        <span className="text-white text-xs">✓</span>
      </div>
      <span className="text-sm text-gray-600 line-through flex-1">
        {task.title}
      </span>
      {task.completedAt && (
        <span className="text-xs text-gray-400">
          {new Date(task.completedAt).toLocaleDateString('ja-JP')}
        </span>
      )}
    </div>
  );
}
