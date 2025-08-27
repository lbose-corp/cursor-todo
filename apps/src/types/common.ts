// 共通型定義
export interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
}

export interface MenuItemType {
  id: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  href: string;
  active?: boolean;
}

export interface TaskStatistics {
  completed: number;
  inProgress: number;
  notStarted: number;
  total: number;
}

export type Priority = 'Extreme' | 'Moderate' | 'Low';
export type TaskStatus = 'Not Started' | 'In Progress' | 'Completed';

export interface Task {
  id: string;
  title: string;
  description: string;
  date: string;
  priority: Priority;
  status: TaskStatus;
  imageUrl?: string;
  createdAt: string;
  completedAt?: string;
}

// API関連の型定義
export interface ApiResponse<T> {
  data: T;
  message?: string;
  success: boolean;
}

export interface ApiError {
  message: string;
  code: string;
  status: number;
}
