'use client';

import React from 'react';
import { TaskStatistics as TaskStatsType } from '@/types/common';

interface TaskStatisticsProps {
  statistics: TaskStatsType | null;
}

export default function TaskStatistics({ statistics }: TaskStatisticsProps) {
  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      <div className="flex items-center space-x-2 mb-6">
        <div className="w-6 h-6 bg-blue-100 rounded flex items-center justify-center">
          <span className="text-blue-600 text-sm">📊</span>
        </div>
        <h3 className="text-lg font-semibold text-gray-900">Task Status</h3>
      </div>
      
      {/* 統計情報 */}
      {statistics ? (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-green-500 rounded-full"></div>
              <span className="text-sm text-gray-600">Completed</span>
            </div>
            <span className="text-sm font-medium">
              {statistics.completed} / {statistics.total}
            </span>
          </div>
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
              <span className="text-sm text-gray-600">In Progress</span>
            </div>
            <span className="text-sm font-medium">
              {statistics.inProgress} / {statistics.total}
            </span>
          </div>
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-red-500 rounded-full"></div>
              <span className="text-sm text-gray-600">Not Started</span>
            </div>
            <span className="text-sm font-medium">
              {statistics.notStarted} / {statistics.total}
            </span>
          </div>
        </div>
      ) : (
        <div className="text-center py-4 text-gray-500">
          <p className="text-sm">統計情報を読み込み中...</p>
        </div>
      )}
    </div>
  );
}
