import { User } from '@/types/common';

// UserRepository インターフェース
export interface UserRepository {
  getCurrentUser(): Promise<User>;
  getUserById(id: string): Promise<User | null>;
}

// LocalStorage実装（開発用）
export class LocalStorageUserRepository implements UserRepository {
  private readonly STORAGE_KEY = 'todo-current-user';

  async getCurrentUser(): Promise<User> {
    try {
      const stored = localStorage.getItem(this.STORAGE_KEY);
      if (stored) {
        return JSON.parse(stored);
      }
      
      // デフォルトユーザーを返す（初回アクセス時）
      const defaultUser: User = {
        id: '1',
        name: 'Sundar Gurung',
        email: 'sundargurung360@gmail.com',
        avatar: '/placeholder-avatar.svg'
      };
      
      // ローカルストレージに保存
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(defaultUser));
      return defaultUser;
    } catch (error) {
      console.error('Failed to get user from localStorage:', error);
      throw new Error('ユーザー情報の取得に失敗しました');
    }
  }

  async getUserById(id: string): Promise<User | null> {
    const currentUser = await this.getCurrentUser();
    return currentUser.id === id ? currentUser : null;
  }
}

// API実装（本番用）
export class ApiUserRepository implements UserRepository {
  private readonly baseURL = process.env.NEXT_PUBLIC_API_URL || '/api';

  async getCurrentUser(): Promise<User> {
    try {
      const response = await fetch(`${this.baseURL}/user/current`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          // 認証ヘッダーが必要な場合
          // 'Authorization': `Bearer ${getAuthToken()}`,
        },
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const result = await response.json();
      return result.data || result;
    } catch (error) {
      console.error('Failed to fetch current user:', error);
      throw new Error('ユーザー情報の取得に失敗しました');
    }
  }

  async getUserById(id: string): Promise<User | null> {
    try {
      const response = await fetch(`${this.baseURL}/users/${id}`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        if (response.status === 404) {
          return null;
        }
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const result = await response.json();
      return result.data || result;
    } catch (error) {
      console.error(`Failed to fetch user ${id}:`, error);
      return null;
    }
  }
}
