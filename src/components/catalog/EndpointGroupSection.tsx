import { EndpointCard } from './EndpointCard';
import { ComingSoonCard } from './ComingSoonCard';
import type { EndpointDef, GroupDef } from '@/data/types';

interface EndpointGroupSectionProps {
  group: GroupDef;
  endpoints: EndpointDef[];
}

export function EndpointGroupSection({ group, endpoints }: EndpointGroupSectionProps) {
  if (!group.comingSoon && endpoints.length === 0) return null;

  const subtitle = group.comingSoon
    ? 'coming soon'
    : `${endpoints.length} endpoint${endpoints.length === 1 ? '' : 's'}${group.status ? ` · ${group.status}` : ''}`;

  return (
    <section className="mb-9">
      <div className="mb-3.5 flex items-baseline gap-2.5">
        <h2 className="text-base font-bold">{group.name}</h2>
        <span className="text-[13px] text-text-fainter">{subtitle}</span>
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {group.comingSoon ? (
          <ComingSoonCard />
        ) : (
          endpoints.map((ep) => <EndpointCard key={ep.id} endpoint={ep} />)
        )}
      </div>
    </section>
  );
}
