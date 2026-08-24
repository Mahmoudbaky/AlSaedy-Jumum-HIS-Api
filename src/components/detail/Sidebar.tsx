import { useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';
import { Logo } from '../shared/Logo';
import { SearchBox } from '../shared/SearchBox';
import { ThemeToggle } from '../shared/ThemeToggle';
import { SidebarNavGroup } from './SidebarNavGroup';
// import { SidebarStatusFooter } from './SidebarStatusFooter';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { cn } from '@/lib/utils';
import { groups } from '@/data/groups';
import { endpointsByGroup } from '@/data/catalog';
import { brand } from '@/data/config';

interface SidebarProps {
  activeEndpointId: string;
  /** Drawer state — only meaningful below lg, where the sidebar is an overlay. */
  open?: boolean;
  onClose?: () => void;
}

export function Sidebar({ activeEndpointId, open = false, onClose }: SidebarProps) {
  const [search, setSearch] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        inputRef.current?.focus();
      }
      if (e.key === 'Escape') onClose?.();
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [onClose]);

  const q = search.trim().toLowerCase();

  return (
    <>
      {/* Backdrop: drawer-only, so it never renders on the lg static layout */}
      {open && (
        <div
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
          aria-hidden="true"
          onClick={onClose}
        />
      )}

      <aside
        className={cn(
          'fixed inset-y-0 left-0 z-50 flex w-[280px] flex-col overflow-hidden border-r border-border-soft bg-muted transition-transform duration-200',
          'lg:static lg:z-auto lg:h-full lg:w-auto lg:translate-x-0 lg:transition-none',
          open ? 'translate-x-0' : '-translate-x-full'
        )}
      >
        <div className="flex items-center gap-2.5 border-b border-border-soft px-5 pt-5 pb-4">
          <Logo showTagline />
          <span className="ml-auto rounded-sm border border-border bg-subtle-2 px-1.5 py-0.5 font-mono text-[11px] text-text-faint">
            {brand.shortVersion}
          </span>
          <div className="hidden lg:block">
            <ThemeToggle />
          </div>
          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            aria-label="Close navigation"
            className="lg:hidden"
            onClick={onClose}
          >
            <X className="size-4" />
          </Button>
        </div>
        <div className="px-4 pt-3.5 pb-2.5">
          <SearchBox
            ref={inputRef}
            value={search}
            onChange={setSearch}
            placeholder="Search endpoints…"
            shortcutHint="⌘K"
          />
        </div>
        <ScrollArea className="flex-1">
          <nav className="px-3 pt-1.5 pb-6" onClick={onClose}>
            {groups.map((group) => {
              const groupEndpoints = endpointsByGroup(group.id).filter(
                (ep) =>
                  !q ||
                  ep.name.toLowerCase().includes(q) ||
                  ep.path.toLowerCase().includes(q)
              );
              return (
                <SidebarNavGroup
                  key={group.id}
                  group={group}
                  endpoints={groupEndpoints}
                  activeEndpointId={activeEndpointId}
                />
              );
            })}
          </nav>
        </ScrollArea>
        {/* <SidebarStatusFooter /> */}
      </aside>
    </>
  );
}
