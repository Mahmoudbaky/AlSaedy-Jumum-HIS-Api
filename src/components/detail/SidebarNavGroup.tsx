import { Link } from 'react-router-dom';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { methodTextClass } from '@/lib/colors';
import type { EndpointDef, GroupDef } from '@/data/types';

interface SidebarNavGroupProps {
  group: GroupDef;
  endpoints: EndpointDef[];
  activeEndpointId: string;
}

export function SidebarNavGroup({ group, endpoints, activeEndpointId }: SidebarNavGroupProps) {
  return (
    <div>
      <div className="flex items-center gap-2 px-2.5 pt-5 pb-1.5 text-[11px] font-semibold tracking-wide text-text-fainter uppercase">
        {group.name}
        {group.comingSoon ? (
          <Badge className="h-auto rounded-pill bg-status-beta-bg px-1.5 py-0.5 font-mono text-[10px] font-semibold text-status-beta-fg">
            soon
          </Badge>
        ) : (
          <Badge className="h-auto rounded-pill bg-accent px-1.5 py-0.5 font-mono text-[10px] font-semibold text-primary">
            {endpoints.length}
          </Badge>
        )}
      </div>
      {group.comingSoon ? (
        <div className="px-2.5 pt-1.5 pb-2.5 text-xs text-text-fainter">
          More endpoints coming soon
        </div>
      ) : (
        <div className="flex flex-col gap-px">
          {endpoints.map((ep) => {
            const active = ep.id === activeEndpointId;
            return (
              <Link
                key={ep.id}
                to={`/reference/${ep.id}`}
                className={cn(
                  'flex items-center gap-2.5 rounded-md px-2.5 py-2 hover:bg-subtle-2',
                  active && 'bg-accent hover:bg-accent'
                )}
              >
                <span
                  className={cn(
                    'w-[34px] shrink-0 font-mono text-[10px] font-bold',
                    methodTextClass[ep.method]
                  )}
                >
                  {ep.method}
                </span>
                <span className="truncate text-[13px] text-text-muted">{ep.name}</span>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
