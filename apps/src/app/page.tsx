'use client';

import React from 'react';
import { DashboardLayout } from '@/components/layout';
import { useUser } from '@/hooks/useUser';

export default function Home() {
  const { user, loading, error } = useUser();

  // ローディング状態
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">ユーザー情報を読み込み中...</p>
        </div>
      </div>
    );
  }

  // エラー状態
  if (error || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="text-red-500 text-6xl mb-4">⚠️</div>
          <h2 className="text-xl font-semibold text-gray-900 mb-2">エラーが発生しました</h2>
          <p className="text-gray-600 mb-4">{error || 'ユーザー情報の取得に失敗しました'}</p>
          <button 
            onClick={() => window.location.reload()}
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition-colors"
          >
            再読み込み
          </button>
        </div>
      </div>
    );
  }

  return (
    <DashboardLayout user={user}>
      <div className="space-y-6">
        {/* メインコンテンツエリア */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* To-Do Section */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center space-x-2">
                  <div className="w-6 h-6 bg-red-100 rounded flex items-center justify-center">
                    <span className="text-red-600 text-sm">📋</span>
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900">To-Do</h3>
                  <span className="text-sm text-gray-500">20 June</span>
                  <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">+ Today</span>
                </div>
                <button className="text-red-500 hover:text-red-600 text-sm font-medium">
                  + Add task
                </button>
              </div>
              
              {/* Task placeholder */}
              <div className="text-center py-12 text-gray-500">
                <p>タスクがありません</p>
                <p className="text-sm">新しいタスクを追加してください</p>
              </div>
            </div>
          </div>

          {/* Task Status Section */}
          <div className="space-y-6">
            {/* Task Status Chart */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <div className="flex items-center space-x-2 mb-6">
                <div className="w-6 h-6 bg-blue-100 rounded flex items-center justify-center">
                  <span className="text-blue-600 text-sm">📊</span>
                </div>
                <h3 className="text-lg font-semibold text-gray-900">Task Status</h3>
              </div>
              
              {/* Status placeholder */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                    <span className="text-sm text-gray-600">Completed</span>
                  </div>
                  <span className="text-sm font-medium">84%</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                    <span className="text-sm text-gray-600">In Progress</span>
                  </div>
                  <span className="text-sm font-medium">46%</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                    <span className="text-sm text-gray-600">Not Started</span>
                  </div>
                  <span className="text-sm font-medium">13%</span>
                </div>
              </div>
            </div>

            {/* Completed Tasks */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <div className="flex items-center space-x-2 mb-6">
                <div className="w-6 h-6 bg-green-100 rounded flex items-center justify-center">
                  <span className="text-green-600 text-sm">✅</span>
                </div>
                <h3 className="text-lg font-semibold text-gray-900">Completed Task</h3>
              </div>
              
              {/* Completed tasks placeholder */}
              <div className="text-center py-8 text-gray-500">
                <p className="text-sm">完了したタスクがありません</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
