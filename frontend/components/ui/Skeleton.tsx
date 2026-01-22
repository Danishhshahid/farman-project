'use client';

import { motion } from 'framer-motion';
import { cn } from '@/lib/utils/cn';

interface SkeletonProps {
  className?: string;
  animate?: boolean;
}

export function Skeleton({ className, animate = true }: SkeletonProps) {
  const baseClasses = 'bg-gray-200 rounded';
  
  if (animate) {
    return (
      <motion.div
        className={cn(baseClasses, className)}
        animate={{
          opacity: [0.5, 1, 0.5],
        }}
        transition={{
          duration: 1.5,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />
    );
  }

  return <div className={cn(baseClasses, className)} />;
}

export function TaskSkeleton() {
  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
      <div className="flex items-start gap-3">
        {/* Checkbox skeleton */}
        <Skeleton className="w-5 h-5 rounded flex-shrink-0 mt-1" />
        
        <div className="flex-1 space-y-2">
          {/* Title skeleton */}
          <Skeleton className="h-5 w-3/4" />
          
          {/* Description skeleton */}
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-2/3" />
        </div>

        {/* Action buttons skeleton */}
        <div className="flex gap-2 flex-shrink-0">
          <Skeleton className="w-8 h-8 rounded" />
          <Skeleton className="w-8 h-8 rounded" />
        </div>
      </div>
    </div>
  );
}

export function TaskListSkeleton({ count = 3 }: { count?: number }) {
  return (
    <div className="space-y-3">
      {Array.from({ length: count }).map((_, i) => (
        <TaskSkeleton key={i} />
      ))}
    </div>
  );
}
