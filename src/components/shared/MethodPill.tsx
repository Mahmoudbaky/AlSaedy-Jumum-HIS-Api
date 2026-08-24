import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { methodBadgeClass } from '@/lib/colors';
import type { HttpMethod } from '@/data/types';

interface MethodPillProps {
  method: HttpMethod;
  size?: 'sm' | 'md';
}

export function MethodPill({ method, size = 'sm' }: MethodPillProps) {
  return (
    <Badge
      className={cn(
        'h-auto shrink-0 rounded-sm font-mono font-bold tracking-wide text-white',
        methodBadgeClass[method],
        size === 'md' ? 'px-2.5 py-1 text-xs' : 'px-2 py-0.5 text-[11px]'
      )}
    >
      {method}
    </Badge>
  );
}
