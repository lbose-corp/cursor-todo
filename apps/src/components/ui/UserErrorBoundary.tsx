'use client';

import React from 'react';

interface UserErrorBoundaryProps {
  error: string | null;
  onRetry: () => void;
}

export default function UserErrorBoundary({ error, onRetry }: UserErrorBoundaryProps) {
  if (!error) return null;

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <div className="text-red-500 text-6xl mb-4">⚠️</div>
        <h2 className="text-xl font-semibold text-gray-900 mb-2">エラーが発生しました</h2>
        <p className="text-gray-600 mb-4">{error}</p>
        <button 
          onClick={onRetry}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition-colors"
        >
          再読み込み
        </button>
      </div>
    </div>
  );
}
