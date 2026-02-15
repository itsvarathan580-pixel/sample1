import { cn } from '@/lib/utils';
import { Check, X } from 'lucide-react';

interface AttendanceBadgeProps {
  status: 'present' | 'absent';
  size?: 'sm' | 'md' | 'lg';
  showIcon?: boolean;
  className?: string;
}

export function AttendanceBadge({
  status,
  size = 'md',
  showIcon = true,
  className,
}: AttendanceBadgeProps) {
  const sizeClasses = {
    sm: 'px-2 py-0.5 text-xs',
    md: 'px-3 py-1 text-sm',
    lg: 'px-4 py-1.5 text-base',
  };

  const iconSizes = {
    sm: 'w-3 h-3',
    md: 'w-4 h-4',
    lg: 'w-5 h-5',
  };

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full font-medium',
        sizeClasses[size],
        status === 'present' ? 'attendance-present' : 'attendance-absent',
        className
      )}
    >
      {showIcon &&
        (status === 'present' ? (
          <Check className={iconSizes[size]} />
        ) : (
          <X className={iconSizes[size]} />
        ))}
      {status === 'present' ? 'Present' : 'Absent'}
    </span>
  );
}
