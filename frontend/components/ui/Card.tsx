import { cn } from '@/lib/utils/cn';
import { HTMLAttributes, forwardRef } from 'react';
import { Spotlight } from './Spotlight';

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  spotlight?: boolean;
}

export const Card = forwardRef<HTMLDivElement, CardProps>(
  ({ className, children, spotlight = false, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          'relative overflow-hidden rounded-2xl border border-gray-800 bg-gray-900/50 backdrop-blur-xl transition-colors hover:border-gray-700',
          className
        )}
        {...props}
      >
        {spotlight && <Spotlight className="from-cyan-500/20 via-blue-500/20 to-transparent" />}
        <div className="relative z-10 p-6">{children}</div>
      </div>
    );
  }
);

Card.displayName = 'Card';
