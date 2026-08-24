import { Link } from 'react-router-dom';
import { Card, CardContent } from '@/components/ui/card';
import { MethodPill } from '../shared/MethodPill';
import { StatusBadge } from '../shared/StatusBadge';
import type { EndpointDef } from '@/data/types';

interface EndpointCardProps {
  endpoint: EndpointDef;
}

export function EndpointCard({ endpoint }: EndpointCardProps) {
  return (
    <Link to={`/reference/${endpoint.id}`} className="block">
      <Card className="rounded-xl border border-border-soft ring-0 transition-[border-color,box-shadow] hover:border-primary hover:shadow-card-hover">
        <CardContent className="flex flex-col gap-2.5">
          <div className="flex items-center gap-2">
            <MethodPill method={endpoint.method} />
            <StatusBadge status={endpoint.status} />
          </div>
          <div className="text-[15px] font-semibold text-foreground">{endpoint.name}</div>
          <div className="truncate font-mono text-[11.5px] text-text-fainter">{endpoint.path}</div>
          <div className="text-[13px] leading-relaxed text-text-faint">{endpoint.summary}</div>
        </CardContent>
      </Card>
    </Link>
  );
}
