'use client';

import React from 'react';

interface ErrorBannerProps {
  error: string;
  onClose: () => void;
}

export default function ErrorBanner({ error, onClose }: ErrorBannerProps) {
  return (
    <div className="bg-red-50 border border-red-200 rounded-lg p-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center">
          <div className="text-red-400 mr-2">⚠️</div>
          <p className="text-red-800">{error}</p>
        </div>
        <button
          onClick={onClose}
          className="text-red-400 hover:text-red-600 transition-colors"
        >
          ×
        </button>
      </div>
    </div>
  );
}
