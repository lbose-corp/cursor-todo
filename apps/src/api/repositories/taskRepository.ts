import { Task, Priority, TaskStatus } from '@/types/common';

// タスク作成用のデータ型
export interface CreateTaskData {
  title: string;
  description?: string;
  date?: string;
  priority?: Priority;
  imageUrl?: string;
}

// タスク更新用のデータ型
export interface UpdateTaskData extends Partial<CreateTaskData> {
  status?: TaskStatus;
}

// TaskRepositoryのインターフェース
export interface TaskRepository {
  // タスクの取得
  getTasks(): Promise<Task[]>;
  getTaskById(id: string): Promise<Task | null>;
  
  // タスクの作成
  createTask(data: CreateTaskData): Promise<Task>;
  
  // タスクの更新
  updateTask(id: string, data: UpdateTaskData): Promise<Task>;
  
  // タスクの削除
  deleteTask(id: string): Promise<void>;
  
  // タスクの完了状態の切り替え
  toggleTaskStatus(id: string): Promise<Task>;
}

// ローカルストレージを使用したTaskRepositoryの実装
export class LocalStorageTaskRepository implements TaskRepository {
  private readonly storageKey = 'cursor-todo-tasks';

  // ローカルストレージからタスクを取得（プライベートメソッド）
  private loadTasks(): Task[] {
    try {
      const tasksJson = localStorage.getItem(this.storageKey);
      return tasksJson ? JSON.parse(tasksJson) : [];
    } catch (error) {
      console.error('Failed to load tasks from localStorage:', error);
      return [];
    }
  }

  // ローカルストレージにタスクを保存
  private saveTasks(tasks: Task[]): void {
    try {
      localStorage.setItem(this.storageKey, JSON.stringify(tasks));
    } catch (error) {
      console.error('Failed to save tasks to localStorage:', error);
      throw new Error('タスクの保存に失敗しました');
    }
  }

  // ユニークIDの生成
  private generateId(): string {
    return `task-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
  }

  // 現在の日時をISO文字列で取得
  private getCurrentDateTime(): string {
    return new Date().toISOString();
  }

  async getTasks(): Promise<Task[]> {
    return Promise.resolve(this.loadTasks());
  }

  async getTaskById(id: string): Promise<Task | null> {
    const tasks = this.loadTasks();
    const task = tasks.find(t => t.id === id);
    return Promise.resolve(task || null);
  }

  async createTask(data: CreateTaskData): Promise<Task> {
    const tasks = this.loadTasks();
    
    // 新しいタスクオブジェクトを作成
    const newTask: Task = {
      id: this.generateId(),
      title: data.title.trim(),
      description: data.description?.trim() || '',
      date: data.date || '',
      priority: data.priority || 'Moderate',
      status: 'Not Started',
      imageUrl: data.imageUrl?.trim() || '',
      createdAt: this.getCurrentDateTime(),
    };

    // タスクリストに追加
    tasks.unshift(newTask); // 新しいタスクを先頭に追加
    this.saveTasks(tasks);

    return Promise.resolve(newTask);
  }

  async updateTask(id: string, data: UpdateTaskData): Promise<Task> {
    const tasks = this.loadTasks();
    const taskIndex = tasks.findIndex(t => t.id === id);

    if (taskIndex === -1) {
      throw new Error('タスクが見つかりません');
    }

    const existingTask = tasks[taskIndex];
    
    // タスクを更新
    const updatedTask: Task = {
      ...existingTask,
      ...(data.title !== undefined && { title: data.title.trim() }),
      ...(data.description !== undefined && { description: data.description.trim() }),
      ...(data.date !== undefined && { date: data.date }),
      ...(data.priority !== undefined && { priority: data.priority }),
      ...(data.status !== undefined && { status: data.status }),
      ...(data.imageUrl !== undefined && { imageUrl: data.imageUrl.trim() }),
    };

    // 完了状態が変更された場合は完了日時を設定
    if (data.status === 'Completed' && existingTask.status !== 'Completed') {
      updatedTask.completedAt = this.getCurrentDateTime();
    } else if (data.status !== 'Completed') {
      updatedTask.completedAt = undefined;
    }

    tasks[taskIndex] = updatedTask;
    this.saveTasks(tasks);

    return Promise.resolve(updatedTask);
  }

  async deleteTask(id: string): Promise<void> {
    const tasks = this.loadTasks();
    const filteredTasks = tasks.filter(t => t.id !== id);

    if (filteredTasks.length === tasks.length) {
      throw new Error('タスクが見つかりません');
    }

    this.saveTasks(filteredTasks);
    return Promise.resolve();
  }

  async toggleTaskStatus(id: string): Promise<Task> {
    const tasks = this.loadTasks();
    const task = tasks.find(t => t.id === id);

    if (!task) {
      throw new Error('タスクが見つかりません');
    }

    // ステータスの切り替えロジック
    let newStatus: TaskStatus;
    switch (task.status) {
      case 'Not Started':
        newStatus = 'In Progress';
        break;
      case 'In Progress':
        newStatus = 'Completed';
        break;
      case 'Completed':
        newStatus = 'Not Started';
        break;
      default:
        newStatus = 'Not Started';
    }

    return this.updateTask(id, { status: newStatus });
  }
}

// デフォルトのリポジトリインスタンス
export const taskRepository = new LocalStorageTaskRepository();
