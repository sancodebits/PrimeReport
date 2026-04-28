import React from 'react';

export function SkeletonCard() {
  return (
    <div className="news-card">
      <div className="h-44 skeleton" />
      <div className="p-4 space-y-3">
        <div className="flex items-center justify-between">
          <div className="h-5 w-20 skeleton rounded-full" />
          <div className="h-4 w-24 skeleton rounded" />
        </div>
        <div className="space-y-2">
          <div className="h-4 w-full skeleton rounded" />
          <div className="h-4 w-5/6 skeleton rounded" />
        </div>
        <div className="space-y-1.5">
          <div className="h-3 w-full skeleton rounded" />
          <div className="h-3 w-full skeleton rounded" />
          <div className="h-3 w-3/4 skeleton rounded" />
        </div>
        <div className="flex justify-between pt-2 border-t border-ink-100 dark:border-ink-700">
          <div className="h-3 w-16 skeleton rounded" />
          <div className="flex gap-2">
            <div className="h-8 w-8 skeleton rounded-lg" />
            <div className="h-8 w-8 skeleton rounded-lg" />
            <div className="h-8 w-8 skeleton rounded-lg" />
          </div>
        </div>
      </div>
    </div>
  );
}

export default function SkeletonGrid({ count = 9 }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
      {Array.from({ length: count }).map((_, i) => <SkeletonCard key={i} />)}
    </div>
  );
}
