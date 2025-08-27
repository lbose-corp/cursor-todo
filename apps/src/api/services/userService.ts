import { User } from '@/types/common';
import { UserRepository } from '@/api/repositories/userRepository';

// UserService クラス
export class UserService {
  constructor(private repository: UserRepository) {}

  /**
   * 現在のユーザー情報を取得
   */
  async getCurrentUser(): Promise<User> {
    try {
      return await this.repository.getCurrentUser();
    } catch (error) {
      console.error('UserService: Failed to get current user:', error);
      throw error;
    }
  }

  /**
   * 指定されたIDのユーザー情報を取得
   */
  async getUserById(id: string): Promise<User | null> {
    if (!id.trim()) {
      throw new Error('ユーザーIDが必要です');
    }

    try {
      return await this.repository.getUserById(id);
    } catch (error) {
      console.error(`UserService: Failed to get user ${id}:`, error);
      throw error;
    }
  }

  /**
   * ユーザー情報が有効かどうかを検証
   */
  validateUser(user: User): boolean {
    return !!(
      user &&
      user.id &&
      user.name &&
      user.email &&
      user.avatar
    );
  }

  /**
   * ユーザーの表示名を取得（名前またはメールアドレス）
   */
  getDisplayName(user: User): string {
    return user.name || user.email || 'Unknown User';
  }

  /**
   * ユーザーのイニシャルを取得
   */
  getUserInitials(user: User): string {
    const name = this.getDisplayName(user);
    const parts = name.split(' ');
    
    if (parts.length >= 2) {
      return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
    }
    
    return name.slice(0, 2).toUpperCase();
  }
}
