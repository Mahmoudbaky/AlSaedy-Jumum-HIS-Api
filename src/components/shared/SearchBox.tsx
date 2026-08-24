import { forwardRef } from 'react';
import { Search } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';

interface SearchBoxProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  shortcutHint?: string;
  className?: string;
}

export const SearchBox = forwardRef<HTMLInputElement, SearchBoxProps>(function SearchBox(
  { value, onChange, placeholder = 'Search…', shortcutHint, className },
  ref
) {
  return (
    <label
      className={cn(
        'flex items-center gap-2 rounded-lg border border-border bg-background px-2.5 py-1.5 focus-within:border-ring focus-within:ring-3 focus-within:ring-ring/50',
        className
      )}
    >
      <Search className="size-3.5 shrink-0 text-muted-foreground" strokeWidth={2.2} />
      <Input
        ref={ref}
        type="text"
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        className="h-auto border-0 bg-transparent p-0 text-[13px] shadow-none focus-visible:ring-0"
      />
      {shortcutHint && (
        <span className="shrink-0 rounded border border-border px-1 font-mono text-[11px] text-text-fainter">
          {shortcutHint}
        </span>
      )}
    </label>
  );
});
