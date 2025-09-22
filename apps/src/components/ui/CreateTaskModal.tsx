'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Modal from './Modal';

interface CreateTaskModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCreateTask: (task: {
    title: string;
    date: string;
    description: string;
    image?: File | null;
  }) => void;
}

export default function CreateTaskModal({ isOpen, onClose, onCreateTask }: CreateTaskModalProps) {
  const [title, setTitle] = useState('');
  const [date, setDate] = useState('');
  const [description, setDescription] = useState('');
  const [image, setImage] = useState<File | null>(null);
  const [dragActive, setDragActive] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!title.trim()) {
      return;
    }

    onCreateTask({
      title: title.trim(),
      date,
      description: description.trim(),
      image
    });

    // フォームをリセット
    setTitle('');
    setDate('');
    setDescription('');
    setImage(null);
    onClose();
  };

  const handleImageUpload = (file: File) => {
    if (file && file.type.startsWith('image/')) {
      setImage(file);
    }
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleImageUpload(e.dataTransfer.files[0]);
    }
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      handleImageUpload(e.target.files[0]);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <div className="bg-gray-50 rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        {/* ヘッダー */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">Add New Task</h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 text-xl font-medium"
          >
            Close Back
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* 左側のフォーム */}
            <div className="lg:col-span-2 space-y-6">
              {/* タイトル入力 */}
              <div>
                <label htmlFor="title" className="block text-sm font-medium text-gray-900 mb-2">
                  Title
                </label>
                <input
                  type="text"
                  id="title"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-gray-900 placeholder-gray-500"
                  placeholder="Enter task title..."
                  required
                />
              </div>

              {/* 日付入力 */}
              <div>
                <label htmlFor="date" className="block text-sm font-medium text-gray-900 mb-2">
                  Date
                </label>
                <div className="relative">
                  <input
                    type="date"
                    id="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-gray-900"
                  />
                  <div className="absolute inset-y-0 right-3 flex items-center pointer-events-none">
                    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" className="text-gray-400">
                      <path d="M15.75 2.25H14.25V1.125C14.25 0.918 14.082 0.75 13.875 0.75C13.668 0.75 13.5 0.918 13.5 1.125V2.25H4.5V1.125C4.5 0.918 4.332 0.75 4.125 0.75C3.918 0.75 3.75 0.918 3.75 1.125V2.25H2.25C1.422 2.25 0.75 2.922 0.75 3.75V15.75C0.75 16.578 1.422 17.25 2.25 17.25H15.75C16.578 17.25 17.25 16.578 17.25 15.75V3.75C17.25 2.922 16.578 2.25 15.75 2.25ZM15.75 15.75H2.25V3.75H3.75V4.875C3.75 5.082 3.918 5.25 4.125 5.25C4.332 5.25 4.5 5.082 4.5 4.875V3.75H13.5V4.875C13.5 5.082 13.668 5.25 13.875 5.25C14.082 5.25 14.25 5.082 14.25 4.875V3.75H15.75V15.75Z" fill="currentColor"/>
                      <rect x="13.5" y="7.5" width="1.5" height="1.5" rx="0.5" fill="currentColor"/>
                      <rect x="13.5" y="10.5" width="1.5" height="1.5" rx="0.5" fill="currentColor"/>
                      <rect x="10.5" y="10.5" width="1.5" height="1.5" rx="0.5" fill="currentColor"/>
                      <rect x="10.5" y="7.5" width="1.5" height="1.5" rx="0.5" fill="currentColor"/>
                      <rect x="7.5" y="7.5" width="1.5" height="1.5" rx="0.5" fill="currentColor"/>
                      <rect x="7.5" y="10.5" width="1.5" height="1.5" rx="0.5" fill="currentColor"/>
                    </svg>
                  </div>
                </div>
              </div>

              {/* 説明入力 */}
              <div>
                <label htmlFor="description" className="block text-sm font-medium text-gray-900 mb-2">
                  Task Description
                </label>
                <textarea
                  id="description"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  rows={8}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-gray-900 placeholder-gray-500 resize-none"
                  placeholder="Write here..."
                />
              </div>
            </div>

            {/* 右側の画像アップロード */}
            <div className="space-y-4">
              <label className="block text-sm font-medium text-gray-900">
                Upload Image
              </label>
              
              <div
                className={`border-2 border-dashed rounded-lg p-6 text-center transition-colors ${
                  dragActive
                    ? 'border-blue-400 bg-blue-50'
                    : 'border-gray-300 hover:border-gray-400'
                }`}
                onDragEnter={handleDrag}
                onDragLeave={handleDrag}
                onDragOver={handleDrag}
                onDrop={handleDrop}
              >
                {image ? (
                  <div className="space-y-3">
                    <div className="w-full h-32 bg-gray-100 rounded-lg flex items-center justify-center relative">
                      <Image
                        src={URL.createObjectURL(image)}
                        alt="Preview"
                        fill
                        className="object-contain rounded-lg"
                      />
                    </div>
                    <p className="text-sm text-gray-600">{image.name}</p>
                    <button
                      type="button"
                      onClick={() => setImage(null)}
                      className="text-sm text-red-500 hover:text-red-600"
                    >
                      Remove
                    </button>
                  </div>
                ) : (
                  <div className="space-y-3">
                    <div className="w-16 h-16 mx-auto bg-gray-100 rounded-lg flex items-center justify-center">
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-gray-400">
                        <path d="M21 19V5C21 3.9 20.1 3 19 3H5C3.9 3 3 3.9 3 5V19C3 20.1 3.9 21 5 21H19C20.1 21 21 20.1 21 19ZM8.5 13.5L11 16.51L14.5 12L19 18H5L8.5 13.5Z" fill="currentColor"/>
                      </svg>
                    </div>
                    <div className="text-gray-600">
                      <p className="text-sm">Drag & Drop files here</p>
                      <p className="text-xs text-gray-500 mt-1">or</p>
                    </div>
                    <label className="inline-block">
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleFileInput}
                        className="hidden"
                      />
                      <span className="bg-gray-200 hover:bg-gray-300 text-gray-700 px-4 py-2 rounded-lg text-sm font-medium cursor-pointer transition-colors">
                        Browse
                      </span>
                    </label>
                  </div>
                )}
              </div>

              {/* 作成ボタン */}
              <button
                type="submit"
                disabled={!title.trim()}
                className="w-full bg-red-500 hover:bg-red-600 disabled:bg-gray-300 disabled:cursor-not-allowed text-white font-medium py-3 px-6 rounded-lg transition-colors"
              >
                Done
              </button>
            </div>
          </div>
        </form>
      </div>
    </Modal>
  );
}
