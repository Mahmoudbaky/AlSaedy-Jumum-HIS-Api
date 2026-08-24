import { useMemo, useState } from 'react';
import { TopBar } from '../components/catalog/TopBar';
import { Hero } from '../components/catalog/Hero';
import { FilterChips, type FilterValue } from '../components/catalog/FilterChips';
import { EndpointGroupSection } from '../components/catalog/EndpointGroupSection';
import { groups } from '@/data/groups';
import { endpoints } from '@/data/catalog';

export function CatalogPage() {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<FilterValue>('all');

  const filteredEndpoints = useMemo(() => {
    const q = search.trim().toLowerCase();
    return endpoints.filter((ep) => {
      const matchesSearch =
        !q ||
        ep.name.toLowerCase().includes(q) ||
        ep.path.toLowerCase().includes(q) ||
        ep.summary.toLowerCase().includes(q);

      const matchesFilter = filter === 'all' || ep.status === filter || ep.method === filter;

      return matchesSearch && matchesFilter;
    });
  }, [search, filter]);

  return (
    <div className="flex min-h-full flex-col bg-background">
      <TopBar search={search} onSearchChange={setSearch} />
      <div className="mx-auto w-full max-w-[1120px] flex-1 px-4 pt-8 pb-14 sm:px-8 lg:px-12 lg:pt-10">
        <Hero />
        <FilterChips value={filter} onChange={setFilter} />
        {groups.map((group) => (
          <EndpointGroupSection
            key={group.id}
            group={group}
            endpoints={filteredEndpoints.filter((ep) => ep.groupId === group.id)}
          />
        ))}
      </div>
    </div>
  );
}
