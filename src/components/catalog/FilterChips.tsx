import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

export type FilterValue = 'all' | 'stable' | 'beta' | 'GET' | 'POST';

const OPTIONS: { value: FilterValue; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'stable', label: 'Stable' },
  { value: 'beta', label: 'Beta' },
  { value: 'GET', label: 'GET' },
  { value: 'POST', label: 'POST' },
];

interface FilterChipsProps {
  value: FilterValue;
  onChange: (value: FilterValue) => void;
}

export function FilterChips({ value, onChange }: FilterChipsProps) {
  return (
    <div className="mt-8 mb-5 flex flex-wrap items-center gap-2">
      {OPTIONS.map((opt) => {
        const active = value === opt.value;
        return (
          <Button
            key={opt.value}
            type="button"
            variant="ghost"
            size="sm"
            onClick={() => onChange(opt.value)}
            className={cn(
              'h-auto rounded-pill px-3.5 py-1.5 text-[13px] font-normal',
              active
                ? 'bg-chip-active font-semibold text-chip-active-foreground hover:bg-chip-active hover:text-chip-active-foreground'
                : 'bg-secondary text-text-muted hover:bg-secondary hover:text-text-muted'
            )}
          >
            {opt.label}
          </Button>
        );
      })}
    </div>
  );
}
