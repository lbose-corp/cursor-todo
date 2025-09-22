'use client';

import { useState, useEffect, useCallback } from 'react';
import { Task, TaskStatistics } from '@/types/common';
import { taskService } from '@/api/services/taskService';
import { CreateTaskData, UpdateTaskData } from '@/api/repositories/taskRepository';

interface UseTasksReturn {
  // データ
  tasks: Task[];
  statistics: TaskStatistics | null;
  
  // ローディング状態
  isLoading: boolean;
  isCreating: boolean;
  isUpdating: boolean;
  isDeleting: boolean;
  
  // エラー状態
  error: string | null;
  
  // アクション
  createTask: (data: CreateTaskData) => Promise<Task>;
  updateTask: (id: string, data: UpdateTaskData) => Promise<Task>;
  deleteTask: (id: string) => Promise<void>;
  toggleTaskStatus: (id: string) => Promise<Task>;
  refreshTasks: () => Promise<void>;
  clearError: () => void;
}

/**
 * タスク管理のためのカスタムフック
 */
export const useTasks = (): UseTasksReturn => {
  // 状態管理
  const [tasks, setTasks] = useState<Task[]>([]);
  const [statistics, setStatistics] = useState<TaskStatistics | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isCreating, setIsCreating] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // エラーをクリア
  const clearError = useCallback(() => {
    setError(null);
  }, []);

  // 統計情報を更新
  const updateStatistics = useCallback((taskList: Task[]) => {
    const stats: TaskStatistics = {
      total: taskList.length,
      completed: taskList.filter(task => task.status === 'Completed').length,
      inProgress: taskList.filter(task => task.status === 'In Progress').length,
      notStarted: taskList.filter(task => task.status === 'Not Started').length,
    };
    setStatistics(stats);
  }, []);

  // タスクを再取得
  const refreshTasks = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);
      
      const taskList = await taskService.getAllTasks();
      setTasks(taskList);
      updateStatistics(taskList);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'タスクの取得に失敗しました';
      setError(errorMessage);
      console.error('Failed to refresh tasks:', err);
    } finally {
      setIsLoading(false);
    }
  }, [updateStatistics]);

  // 新しいタスクを作成
  const createTask = useCallback(async (data: CreateTaskData): Promise<Task> => {
    try {
      setIsCreating(true);
      setError(null);
      
      const newTask = await taskService.createTask(data);
      
      // タスクリストを更新
      const updatedTasks = [newTask, ...tasks];
      setTasks(updatedTasks);
      updateStatistics(updatedTasks);
      
      return newTask;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'タスクの作成に失敗しました';
      setError(errorMessage);
      console.error('Failed to create task:', err);
      throw err;
    } finally {
      setIsCreating(false);
    }
  }, [tasks, updateStatistics]);

  // タスクを更新
  const updateTask = useCallback(async (id: string, data: UpdateTaskData): Promise<Task> => {
    try {
      setIsUpdating(true);
      setError(null);
      
      const updatedTask = await taskService.updateTask(id, data);
      
      // タスクリストを更新
      const updatedTasks = tasks.map(task => 
        task.id === id ? updatedTask : task
      );
      setTasks(updatedTasks);
      updateStatistics(updatedTasks);
      
      return updatedTask;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'タスクの更新に失敗しました';
      setError(errorMessage);
      console.error('Failed to update task:', err);
      throw err;
    } finally {
      setIsUpdating(false);
    }
  }, [tasks, updateStatistics]);

  // タスクを削除
  const deleteTask = useCallback(async (id: string): Promise<void> => {
    try {
      setIsDeleting(true);
      setError(null);
      
      await taskService.deleteTask(id);
      
      // タスクリストから削除
      const updatedTasks = tasks.filter(task => task.id !== id);
      setTasks(updatedTasks);
      updateStatistics(updatedTasks);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'タスクの削除に失敗しました';
      setError(errorMessage);
      console.error('Failed to delete task:', err);
      throw err;
    } finally {
      setIsDeleting(false);
    }
  }, [tasks, updateStatistics]);

  // タスクの状態を切り替え
  const toggleTaskStatus = useCallback(async (id: string): Promise<Task> => {
    try {
      setError(null);
      
      const updatedTask = await taskService.toggleTaskStatus(id);
      
      // タスクリストを更新
      const updatedTasks = tasks.map(task => 
        task.id === id ? updatedTask : task
      );
      setTasks(updatedTasks);
      updateStatistics(updatedTasks);
      
      return updatedTask;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'タスク状態の変更に失敗しました';
      setError(errorMessage);
      console.error('Failed to toggle task status:', err);
      throw err;
    }
  }, [tasks, updateStatistics]);

  // 初期データの読み込み
  useEffect(() => {
    refreshTasks();
  }, [refreshTasks]);

  return {
    // データ
    tasks,
    statistics,
    
    // ローディング状態
    isLoading,
    isCreating,
    isUpdating,
    isDeleting,
    
    // エラー状態
    error,
    
    // アクション
    createTask,
    updateTask,
    deleteTask,
    toggleTaskStatus,
    refreshTasks,
    clearError,
  };
};

