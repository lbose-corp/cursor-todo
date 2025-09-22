'use client';

import React from 'react';
import { Task } from '@/types/common';
import TaskItem from './TaskItem';
import TaskSectionHeader from './TaskSectionHeader';
import LoadingSpinner from './LoadingSpinner';

interface TaskSectionProps {
  tasks: Task[];
  isLoading: boolean;
  onToggle: (taskId: string) => void;
  onEdit: (task: Task) => void;
  onAddTask: () => void;
}

export default function TaskSection({ 
  tasks, 
  isLoading, 
  onToggle, 
  onEdit, 
  onAddTask 
}: TaskSectionProps) {
  return (
    <div className="lg:col-span-2">
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <TaskSectionHeader
          title="To-Do"
          badge="+ Today"
          onAddTask={onAddTask}
        />
        
        {/* タスクリスト */}
        {isLoading ? (
          <LoadingSpinner 
            message="タスクを読み込み中..." 
            size="md"
          />
        ) : tasks.length === 0 ? (
          <div className="text-center py-12 text-gray-500">
            <p>タスクがありません</p>
            <p className="text-sm">新しいタスクを追加してください</p>
          </div>
        ) : (
          <div className="space-y-3">
            {tasks.map((task) => (
              <TaskItem
                key={task.id}
                task={task}
                onToggle={onToggle}
                onEdit={onEdit}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
