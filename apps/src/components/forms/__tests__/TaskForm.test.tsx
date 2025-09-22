import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import TaskForm, { TaskFormData } from '../TaskForm';

describe('TaskForm', () => {
  const mockOnSubmit = vi.fn();
  const mockOnCancel = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe('レンダリング', () => {
    it('フォームの基本要素が正しくレンダリングされる', () => {
      const { container } = render(<TaskForm onSubmit={mockOnSubmit} onCancel={mockOnCancel} />);

      // フォーム要素の存在確認
      expect(container.querySelector('form')).toBeInTheDocument();
      expect(screen.getByLabelText(/タスク名/)).toBeInTheDocument();
      expect(screen.getByLabelText(/説明/)).toBeInTheDocument();
      expect(screen.getByLabelText(/期限/)).toBeInTheDocument();
      expect(screen.getByRole('button', { name: /キャンセル/ })).toBeInTheDocument();
      expect(screen.getByRole('button', { name: /作成/ })).toBeInTheDocument();
    });

    it('必須フィールドにアスタリスクが表示される', () => {
      render(<TaskForm onSubmit={mockOnSubmit} onCancel={mockOnCancel} />);

      const titleLabel = screen.getByText(/タスク名/);
      expect(titleLabel).toHaveTextContent('*');
    });

    it('プレースホルダーテキストが正しく表示される', () => {
      render(<TaskForm onSubmit={mockOnSubmit} onCancel={mockOnCancel} />);

      expect(screen.getByPlaceholderText('タスク名を入力してください')).toBeInTheDocument();
      expect(screen.getByPlaceholderText('タスクの詳細を入力してください（任意）')).toBeInTheDocument();
    });

    it('初期データが正しく設定される', () => {
      const initialData: Partial<TaskFormData> = {
        title: 'テストタスク',
        description: 'テスト説明',
        dueDate: '2024-12-31',
      };

      render(
        <TaskForm
          onSubmit={mockOnSubmit}
          onCancel={mockOnCancel}
          initialData={initialData}
        />
      );

      expect(screen.getByDisplayValue('テストタスク')).toBeInTheDocument();
      expect(screen.getByDisplayValue('テスト説明')).toBeInTheDocument();
      expect(screen.getByDisplayValue('2024-12-31')).toBeInTheDocument();
    });
  });

  describe('フォーム入力とバリデーション', () => {
    it('タイトルフィールドの入力が正しく動作する', async () => {
      const user = userEvent.setup();
      render(<TaskForm onSubmit={mockOnSubmit} onCancel={mockOnCancel} />);

      const titleInput = screen.getByLabelText(/タスク名/);
      await user.type(titleInput, '新しいタスク');

      expect(titleInput).toHaveValue('新しいタスク');
    });

    it('説明フィールドの入力が正しく動作する', async () => {
      const user = userEvent.setup();
      render(<TaskForm onSubmit={mockOnSubmit} onCancel={mockOnCancel} />);

      const descriptionInput = screen.getByLabelText(/説明/);
      await user.type(descriptionInput, 'タスクの詳細説明');

      expect(descriptionInput).toHaveValue('タスクの詳細説明');
    });

    it('期限フィールドの入力が正しく動作する', async () => {
      const user = userEvent.setup();
      render(<TaskForm onSubmit={mockOnSubmit} onCancel={mockOnCancel} />);

      const dueDateInput = screen.getByLabelText(/期限/);
      await user.type(dueDateInput, '2024-12-31');

      expect(dueDateInput).toHaveValue('2024-12-31');
    });

    it('空のタイトルで送信ボタンが無効になる', () => {
      render(<TaskForm onSubmit={mockOnSubmit} onCancel={mockOnCancel} />);

      const submitButton = screen.getByRole('button', { name: /作成/ });
      expect(submitButton).toBeDisabled();
    });

    it('空白のみのタイトルで送信ボタンが無効になる', async () => {
      const user = userEvent.setup();
      render(<TaskForm onSubmit={mockOnSubmit} onCancel={mockOnCancel} />);

      const titleInput = screen.getByLabelText(/タスク名/);
      await user.type(titleInput, '   ');

      const submitButton = screen.getByRole('button', { name: /作成/ });
      expect(submitButton).toBeDisabled();
    });

    it('有効なタイトルで送信ボタンが有効になる', async () => {
      const user = userEvent.setup();
      render(<TaskForm onSubmit={mockOnSubmit} onCancel={mockOnCancel} />);

      const titleInput = screen.getByLabelText(/タスク名/);
      await user.type(titleInput, '有効なタスク');

      const submitButton = screen.getByRole('button', { name: /作成/ });
      expect(submitButton).toBeEnabled();
    });
  });

  describe('イベントハンドラー', () => {
    it('フォーム送信時にonSubmitが正しいデータで呼ばれる', async () => {
      const user = userEvent.setup();
      render(<TaskForm onSubmit={mockOnSubmit} onCancel={mockOnCancel} />);

      // フォームにデータを入力
      await user.type(screen.getByLabelText(/タスク名/), 'テストタスク');
      await user.type(screen.getByLabelText(/説明/), 'テスト説明');
      await user.type(screen.getByLabelText(/期限/), '2024-12-31');

      // フォームを送信
      await user.click(screen.getByRole('button', { name: /作成/ }));

      expect(mockOnSubmit).toHaveBeenCalledTimes(1);
      expect(mockOnSubmit).toHaveBeenCalledWith({
        title: 'テストタスク',
        description: 'テスト説明',
        dueDate: '2024-12-31',
      });
    });

    it('空の説明と期限で送信時にundefinedが渡される', async () => {
      const user = userEvent.setup();
      render(<TaskForm onSubmit={mockOnSubmit} onCancel={mockOnCancel} />);

      await user.type(screen.getByLabelText(/タスク名/), 'テストタスク');
      await user.click(screen.getByRole('button', { name: /作成/ }));

      expect(mockOnSubmit).toHaveBeenCalledWith({
        title: 'テストタスク',
        description: undefined,
        dueDate: undefined,
      });
    });

    it('空白のみの説明で送信時にundefinedが渡される', async () => {
      const user = userEvent.setup();
      render(<TaskForm onSubmit={mockOnSubmit} onCancel={mockOnCancel} />);

      await user.type(screen.getByLabelText(/タスク名/), 'テストタスク');
      await user.type(screen.getByLabelText(/説明/), '   ');
      await user.click(screen.getByRole('button', { name: /作成/ }));

      expect(mockOnSubmit).toHaveBeenCalledWith({
        title: 'テストタスク',
        description: undefined,
        dueDate: undefined,
      });
    });

    it('キャンセルボタンクリック時にonCancelが呼ばれる', async () => {
      const user = userEvent.setup();
      render(<TaskForm onSubmit={mockOnSubmit} onCancel={mockOnCancel} />);

      await user.click(screen.getByRole('button', { name: /キャンセル/ }));

      expect(mockOnCancel).toHaveBeenCalledTimes(1);
    });

    it('Enterキーでフォーム送信が実行される', async () => {
      const user = userEvent.setup();
      render(<TaskForm onSubmit={mockOnSubmit} onCancel={mockOnCancel} />);

      await user.type(screen.getByLabelText(/タスク名/), 'テストタスク');
      await user.keyboard('{Enter}');

      expect(mockOnSubmit).toHaveBeenCalledTimes(1);
    });

    it('空のタイトルでEnterキーを押しても送信されない', async () => {
      const user = userEvent.setup();
      render(<TaskForm onSubmit={mockOnSubmit} onCancel={mockOnCancel} />);

      await user.keyboard('{Enter}');

      expect(mockOnSubmit).not.toHaveBeenCalled();
    });
  });

  describe('ローディング状態', () => {
    it('ローディング中にすべての入力フィールドが無効になる', () => {
      render(
        <TaskForm
          onSubmit={mockOnSubmit}
          onCancel={mockOnCancel}
          isLoading={true}
        />
      );

      expect(screen.getByLabelText(/タスク名/)).toBeDisabled();
      expect(screen.getByLabelText(/説明/)).toBeDisabled();
      expect(screen.getByLabelText(/期限/)).toBeDisabled();
    });

    it('ローディング中にボタンが無効になる', () => {
      render(
        <TaskForm
          onSubmit={mockOnSubmit}
          onCancel={mockOnCancel}
          isLoading={true}
        />
      );

      expect(screen.getByRole('button', { name: /キャンセル/ })).toBeDisabled();
      expect(screen.getByRole('button', { name: /作成中.../ })).toBeDisabled();
    });

    it('ローディング中に送信ボタンのテキストが変わる', () => {
      render(
        <TaskForm
          onSubmit={mockOnSubmit}
          onCancel={mockOnCancel}
          isLoading={true}
        />
      );

      expect(screen.getByRole('button', { name: /作成中.../ })).toBeInTheDocument();
    });

    it('ローディング中にフォーム送信が無効になる', () => {
      const { container } = render(
        <TaskForm
          onSubmit={mockOnSubmit}
          onCancel={mockOnCancel}
          isLoading={true}
        />
      );

      // ローディング中は入力できないため、直接フォーム送信を試行
      const form = container.querySelector('form');
      fireEvent.submit(form!);

      expect(mockOnSubmit).not.toHaveBeenCalled();
    });
  });

  describe('エッジケース', () => {
    it('非常に長いタイトルが正しく処理される', async () => {
      const user = userEvent.setup();
      const longTitle = 'a'.repeat(1000);
      
      render(<TaskForm onSubmit={mockOnSubmit} onCancel={mockOnCancel} />);

      await user.type(screen.getByLabelText(/タスク名/), longTitle);
      await user.click(screen.getByRole('button', { name: /作成/ }));

      expect(mockOnSubmit).toHaveBeenCalledWith({
        title: longTitle,
        description: undefined,
        dueDate: undefined,
      });
    });

    it('改行を含む説明が正しく処理される', async () => {
      const user = userEvent.setup();
      const descriptionWithNewlines = '説明\n改行\nテスト';
      
      render(<TaskForm onSubmit={mockOnSubmit} onCancel={mockOnCancel} />);

      await user.type(screen.getByLabelText(/タスク名/), 'テストタスク');
      await user.type(screen.getByLabelText(/説明/), descriptionWithNewlines);
      await user.click(screen.getByRole('button', { name: /作成/ }));

      expect(mockOnSubmit).toHaveBeenCalledWith({
        title: 'テストタスク',
        description: descriptionWithNewlines,
        dueDate: undefined,
      });
    });

    it('特殊文字を含む入力が正しく処理される', async () => {
      const user = userEvent.setup();
      const specialChars = '!@#$%^&*()_+-=';
      
      render(<TaskForm onSubmit={mockOnSubmit} onCancel={mockOnCancel} />);

      await user.type(screen.getByLabelText(/タスク名/), specialChars);
      await user.click(screen.getByRole('button', { name: /作成/ }));

      expect(mockOnSubmit).toHaveBeenCalledWith({
        title: specialChars,
        description: undefined,
        dueDate: undefined,
      });
    });
  });

  describe('アクセシビリティ', () => {
    it('フォーム要素に適切なラベルが設定されている', () => {
      render(<TaskForm onSubmit={mockOnSubmit} onCancel={mockOnCancel} />);

      expect(screen.getByLabelText(/タスク名/)).toHaveAttribute('id', 'title');
      expect(screen.getByLabelText(/説明/)).toHaveAttribute('id', 'description');
      expect(screen.getByLabelText(/期限/)).toHaveAttribute('id', 'dueDate');
    });

    it('必須フィールドにrequired属性が設定されている', () => {
      render(<TaskForm onSubmit={mockOnSubmit} onCancel={mockOnCancel} />);

      expect(screen.getByLabelText(/タスク名/)).toHaveAttribute('required');
    });

    it('フォーカス管理が正しく動作する', async () => {
      const user = userEvent.setup();
      render(<TaskForm onSubmit={mockOnSubmit} onCancel={mockOnCancel} />);

      const titleInput = screen.getByLabelText(/タスク名/);
      await user.click(titleInput);
      expect(titleInput).toHaveFocus();
    });
  });
});
