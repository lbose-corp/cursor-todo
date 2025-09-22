'use client';

import React, { useState, useCallback } from 'react';
import { DashboardLayout } from '@/components/layout';
import { useUser } from '@/hooks/useUser';
import { useTasks } from '@/hooks/useTasks';
import TaskEditModal from '@/components/ui/TaskEditModal';
import CreateTaskModal from '@/components/ui/CreateTaskModal';
import CompletedTasks from '@/components/ui/CompletedTasks';
import ErrorBanner from '@/components/ui/ErrorBanner';
import LoadingSpinner from '@/components/ui/LoadingSpinner';
import TaskSection from '@/components/ui/TaskSection';
import TaskStatistics from '@/components/ui/TaskStatistics';
import UserErrorBoundary from '@/components/ui/UserErrorBoundary';
import { Task } from '@/types/common';
import { UpdateTaskData, CreateTaskData } from '@/api/repositories/taskRepository';

// 定数定義
const MAX_COMPLETED_TASKS_DISPLAY = 5;

// CreateTaskModal の型定義と統一
interface CreateTaskFormData {
  title: string;
  date: string;
  description: string;
  image?: File | null;
}

export default function Home() {
  const { user, loading, error } = useUser();
  const {
    tasks,
    statistics,
    isLoading: tasksLoading,
    isUpdating,
    error: taskError,
    createTask,
    updateTask,
    toggleTaskStatus,
    clearError
  } = useTasks();
  
  const [showTaskForm, setShowTaskForm] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);

  // タスク作成ハンドラー
  const handleCreateTaskFromModal = useCallback(async (data: CreateTaskFormData) => {
    const createTaskData: CreateTaskData = {
      title: data.title,
      description: data.description,
      date: data.date || undefined,
    };
    await createTask(createTaskData);
    setShowTaskForm(false);
  }, [createTask]);

  // タスク状態切り替えハンドラー
  const handleToggleTask = useCallback(async (taskId: string) => {
    await toggleTaskStatus(taskId);
  }, [toggleTaskStatus]);

  // タスク編集開始ハンドラー
  const handleEditTask = useCallback((task: Task) => {
    setEditingTask(task);
  }, []);

  // タスク編集完了ハンドラー
  const handleUpdateTask = useCallback(async (taskId: string, updateData: UpdateTaskData) => {
    await updateTask(taskId, updateData);
    setEditingTask(null);
  }, [updateTask]);

  // モーダル制御ハンドラー
  const handleCloseTaskForm = useCallback(() => {
    setShowTaskForm(false);
  }, []);

  const handleCloseEditModal = useCallback(() => {
    setEditingTask(null);
  }, []);

  const handleOpenTaskForm = useCallback(() => {
    setShowTaskForm(true);
  }, []);

  // ユーザーエラー再試行ハンドラー
  const handleRetryUserLoad = useCallback(() => {
    window.location.reload();
  }, []);

  // ローディング状態
  if (loading) {
    return (
      <LoadingSpinner 
        message="ユーザー情報を読み込み中..." 
        size="lg" 
        fullScreen={true}
      />
    );
  }

  // エラー状態
  if (error || !user) {
    return (
      <UserErrorBoundary 
        error={error || 'ユーザー情報の取得に失敗しました'} 
        onRetry={handleRetryUserLoad}
      />
    );
  }

  return (
    <DashboardLayout user={user}>
      <div className="space-y-6">
        {/* エラー表示 */}
        {taskError && (
          <ErrorBanner 
            error={taskError} 
            onClose={clearError} 
          />
        )}

        {/* タスク作成モーダル */}
        <CreateTaskModal
          isOpen={showTaskForm}
          onClose={handleCloseTaskForm}
          onCreateTask={handleCreateTaskFromModal}
        />

        {/* タスク編集モーダル */}
        <TaskEditModal
          isOpen={!!editingTask}
          onClose={handleCloseEditModal}
          task={editingTask}
          isUpdating={isUpdating}
          onUpdate={handleUpdateTask}
        />

        {/* メインコンテンツエリア */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* To-Do Section */}
          <TaskSection
            tasks={tasks}
            isLoading={tasksLoading}
            onToggle={handleToggleTask}
            onEdit={handleEditTask}
            onAddTask={handleOpenTaskForm}
          />

          {/* Task Status Section */}
          <div className="space-y-6">
            {/* Task Status Chart */}
            <TaskStatistics statistics={statistics} />

            {/* Completed Tasks */}
            <CompletedTasks tasks={tasks} maxDisplayCount={MAX_COMPLETED_TASKS_DISPLAY} />
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
