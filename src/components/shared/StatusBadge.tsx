import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { statusBadgeClass } from '@/lib/colors';
import type { EndpointStatus } from '@/data/types';

interface StatusBadgeProps {
  status: EndpointStatus;
}

export function StatusBadge({ status }: StatusBadgeProps) {
  return (
    <Badge
      className={cn(
        'h-auto rounded-pill px-2.5 py-0.5 text-[11px] font-semibold capitalize',
        statusBadgeClass[status]
      )}
    >
      {status}
    </Badge>
  );
}
