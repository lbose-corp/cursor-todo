import { Task, TaskStatistics } from '@/types/common';
import { 
  TaskRepository, 
  CreateTaskData, 
  UpdateTaskData,
  taskRepository 
} from '@/api/repositories/taskRepository';

/**
 * タスク管理のビジネスロジックを提供するサービス
 */
export class TaskService {
  constructor(private repository: TaskRepository = taskRepository) {}

  /**
   * 全てのタスクを取得
   */
  async getAllTasks(): Promise<Task[]> {
    try {
      return await this.repository.getTasks();
    } catch (error) {
      console.error('Failed to fetch tasks:', error);
      throw new Error('タスクの取得に失敗しました');
    }
  }

  /**
   * 特定のタスクを取得
   */
  async getTaskById(id: string): Promise<Task | null> {
    try {
      return await this.repository.getTaskById(id);
    } catch (error) {
      console.error('Failed to fetch task:', error);
      throw new Error('タスクの取得に失敗しました');
    }
  }

  /**
   * 新しいタスクを作成
   */
  async createTask(data: CreateTaskData): Promise<Task> {
    try {
      // バリデーション
      this.validateTaskData(data);
      
      return await this.repository.createTask(data);
    } catch (error) {
      console.error('Failed to create task:', error);
      if (error instanceof Error) {
        throw error;
      }
      throw new Error('タスクの作成に失敗しました');
    }
  }

  /**
   * タスクを更新
   */
  async updateTask(id: string, data: UpdateTaskData): Promise<Task> {
    try {
      // タイトルが更新される場合はバリデーション
      if (data.title !== undefined) {
        this.validateTitle(data.title);
      }
      
      return await this.repository.updateTask(id, data);
    } catch (error) {
      console.error('Failed to update task:', error);
      if (error instanceof Error) {
        throw error;
      }
      throw new Error('タスクの更新に失敗しました');
    }
  }

  /**
   * タスクを削除
   */
  async deleteTask(id: string): Promise<void> {
    try {
      await this.repository.deleteTask(id);
    } catch (error) {
      console.error('Failed to delete task:', error);
      if (error instanceof Error) {
        throw error;
      }
      throw new Error('タスクの削除に失敗しました');
    }
  }

  /**
   * タスクの完了状態を切り替え
   */
  async toggleTaskStatus(id: string): Promise<Task> {
    try {
      return await this.repository.toggleTaskStatus(id);
    } catch (error) {
      console.error('Failed to toggle task status:', error);
      if (error instanceof Error) {
        throw error;
      }
      throw new Error('タスク状態の変更に失敗しました');
    }
  }

  /**
   * タスクの統計情報を取得
   */
  async getTaskStatistics(): Promise<TaskStatistics> {
    try {
      const tasks = await this.repository.getTasks();
      
      const statistics: TaskStatistics = {
        total: tasks.length,
        completed: tasks.filter(task => task.status === 'Completed').length,
        inProgress: tasks.filter(task => task.status === 'In Progress').length,
        notStarted: tasks.filter(task => task.status === 'Not Started').length,
      };

      return statistics;
    } catch (error) {
      console.error('Failed to get task statistics:', error);
      throw new Error('タスク統計の取得に失敗しました');
    }
  }

  /**
   * 優先度でタスクをフィルタリング
   */
  async getTasksByPriority(priority: string): Promise<Task[]> {
    try {
      const tasks = await this.repository.getTasks();
      return tasks.filter(task => task.priority === priority);
    } catch (error) {
      console.error('Failed to filter tasks by priority:', error);
      throw new Error('タスクのフィルタリングに失敗しました');
    }
  }

  /**
   * ステータスでタスクをフィルタリング
   */
  async getTasksByStatus(status: string): Promise<Task[]> {
    try {
      const tasks = await this.repository.getTasks();
      return tasks.filter(task => task.status === status);
    } catch (error) {
      console.error('Failed to filter tasks by status:', error);
      throw new Error('タスクのフィルタリングに失敗しました');
    }
  }

  /**
   * 期日でタスクをソート（昇順）
   */
  async getTasksSortedByDate(): Promise<Task[]> {
    try {
      const tasks = await this.repository.getTasks();
      return tasks.sort((a, b) => {
        // 期日が設定されていないタスクは最後に
        if (!a.date && !b.date) return 0;
        if (!a.date) return 1;
        if (!b.date) return -1;
        
        return new Date(a.date).getTime() - new Date(b.date).getTime();
      });
    } catch (error) {
      console.error('Failed to sort tasks by date:', error);
      throw new Error('タスクのソートに失敗しました');
    }
  }

  /**
   * 今日が期日のタスクを取得
   */
  async getTodayTasks(): Promise<Task[]> {
    try {
      const tasks = await this.repository.getTasks();
      const today = new Date().toISOString().split('T')[0]; // YYYY-MM-DD形式
      
      return tasks.filter(task => task.date === today);
    } catch (error) {
      console.error('Failed to get today tasks:', error);
      throw new Error('本日のタスク取得に失敗しました');
    }
  }

  /**
   * 期限切れのタスクを取得
   */
  async getOverdueTasks(): Promise<Task[]> {
    try {
      const tasks = await this.repository.getTasks();
      const today = new Date().toISOString().split('T')[0];
      
      return tasks.filter(task => 
        task.date && 
        task.date < today && 
        task.status !== 'Completed'
      );
    } catch (error) {
      console.error('Failed to get overdue tasks:', error);
      throw new Error('期限切れタスクの取得に失敗しました');
    }
  }

  /**
   * タスクデータのバリデーション
   */
  private validateTaskData(data: CreateTaskData): void {
    this.validateTitle(data.title);
    
    // 説明文の長さチェック
    if (data.description && data.description.length > 500) {
      throw new Error('説明文は500文字以内で入力してください');
    }
    
    // 日付の妥当性チェック
    if (data.date) {
      const date = new Date(data.date);
      if (isNaN(date.getTime())) {
        throw new Error('無効な日付形式です');
      }
    }
    
    // URLの妥当性チェック（簡易）
    if (data.imageUrl) {
      try {
        new URL(data.imageUrl);
      } catch {
        throw new Error('無効なURL形式です');
      }
    }
  }

  /**
   * タイトルのバリデーション
   */
  private validateTitle(title: string): void {
    if (!title || !title.trim()) {
      throw new Error('タイトルは必須です');
    }
    
    if (title.trim().length > 100) {
      throw new Error('タイトルは100文字以内で入力してください');
    }
  }
}

// デフォルトのサービスインスタンス
export const taskService = new TaskService();


