'use client';

import React, { useState, useEffect } from 'react';
import Modal from './Modal';
import { Task } from '@/types/common';
import { UpdateTaskData } from '@/api/repositories/taskRepository';

interface TaskEditModalProps {
  isOpen: boolean;
  onClose: () => void;
  task: Task | null;
  isUpdating: boolean;
  onUpdate: (taskId: string, updateData: UpdateTaskData) => void;
}

export default function TaskEditModal({ 
  isOpen, 
  onClose, 
  task, 
  isUpdating, 
  onUpdate 
}: TaskEditModalProps) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [status, setStatus] = useState<'Not Started' | 'In Progress' | 'Completed'>('Not Started');
  const [date, setDate] = useState('');

  // タスクが変更されたときにフォームを初期化
  useEffect(() => {
    if (task) {
      setTitle(task.title);
      setDescription(task.description || '');
      setStatus(task.status);
      setDate(task.date ? task.date.split('T')[0] : '');
    }
  }, [task]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!task || !title.trim()) {
      return;
    }

    const updateData: UpdateTaskData = {
      title: title.trim(),
      description: description.trim() || undefined,
      status,
      date: date || undefined,
    };

    onUpdate(task.id, updateData);
  };

  const handleClose = () => {
    if (!isUpdating) {
      onClose();
    }
  };

  if (!task) {
    return null;
  }

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title="Edit Task"
      size="md"
      closeOnBackdropClick={!isUpdating}
      closeOnEscape={!isUpdating}
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* タイトル */}
        <div>
          <label htmlFor="edit-title" className="block text-sm font-medium text-gray-700 mb-1">
            タスク名
          </label>
          <input
            type="text"
            id="edit-title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            required
            disabled={isUpdating}
          />
        </div>

        {/* 説明 */}
        <div>
          <label htmlFor="edit-description" className="block text-sm font-medium text-gray-700 mb-1">
            説明
          </label>
          <textarea
            id="edit-description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={3}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-none"
            disabled={isUpdating}
          />
        </div>

        {/* ステータス */}
        <div>
          <label htmlFor="edit-status" className="block text-sm font-medium text-gray-700 mb-1">
            ステータス
          </label>
          <select
            id="edit-status"
            value={status}
            onChange={(e) => setStatus(e.target.value as 'Not Started' | 'In Progress' | 'Completed')}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            disabled={isUpdating}
          >
            <option value="Not Started">未開始</option>
            <option value="In Progress">進行中</option>
            <option value="Completed">完了</option>
          </select>
        </div>

        {/* 期限 */}
        <div>
          <label htmlFor="edit-date" className="block text-sm font-medium text-gray-700 mb-1">
            期限
          </label>
          <input
            type="date"
            id="edit-date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            disabled={isUpdating}
          />
        </div>

        {/* ボタン */}
        <div className="flex justify-end space-x-3 pt-4">
          <button
            type="button"
            onClick={handleClose}
            className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
            disabled={isUpdating}
          >
            キャンセル
          </button>
          <button
            type="submit"
            className="px-4 py-2 text-sm font-medium text-white bg-blue-600 border border-transparent rounded-md hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
            disabled={isUpdating || !title.trim()}
          >
            {isUpdating ? '更新中...' : '更新'}
          </button>
        </div>
      </form>
    </Modal>
  );
}
