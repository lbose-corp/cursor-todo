import { useState, useEffect, useCallback, useMemo } from 'react';
import { User } from '@/types/common';
import { UserService } from '@/api/services/userService';
import { LocalStorageUserRepository, ApiUserRepository } from '@/api/repositories/userRepository';

// カスタムフックの戻り値の型定義
interface UseUserReturn {
  user: User | null;
  loading: boolean;
  error: string | null;
  refetch: () => Promise<void>;
  isAuthenticated: boolean;
}

/**
 * ユーザー情報を管理するカスタムフック
 */
export function useUser(): UseUserReturn {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  // Repository の選択（環境に応じて）
  const repository = useMemo(() => {
    return process.env.NODE_ENV === 'development' 
      ? new LocalStorageUserRepository()
      : new ApiUserRepository();
  }, []);

  // UserService のインスタンス作成
  const userService = useMemo(() => {
    return new UserService(repository);
  }, [repository]);

  // ユーザー情報を取得する関数
  const fetchUser = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      
      const fetchedUser = await userService.getCurrentUser();
      
      // ユーザー情報の検証
      if (!userService.validateUser(fetchedUser)) {
        throw new Error('取得したユーザー情報が無効です');
      }
      
      setUser(fetchedUser);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'ユーザー情報の取得に失敗しました';
      setError(errorMessage);
      setUser(null);
      console.error('useUser: Failed to fetch user:', err);
    } finally {
      setLoading(false);
    }
  }, [userService]);

  // コンポーネントマウント時にユーザー情報を取得
  useEffect(() => {
    fetchUser();
  }, [fetchUser]);

  // 認証状態の判定
  const isAuthenticated = useMemo(() => {
    return user !== null && !error;
  }, [user, error]);

  return {
    user,
    loading,
    error,
    refetch: fetchUser,
    isAuthenticated,
  };
}
