import { Link } from 'react-router-dom';
import { Logo } from '../shared/Logo';
import { SearchBox } from '../shared/SearchBox';
import { ThemeToggle } from '../shared/ThemeToggle';

interface TopBarProps {
  search: string;
  onSearchChange: (value: string) => void;
}

export function TopBar({ search, onSearchChange }: TopBarProps) {
  return (
    <div className="flex flex-wrap items-center gap-x-3.5 gap-y-3 border-b border-border-soft bg-background px-4 py-3.5 sm:px-8 sm:py-4">
      <Logo />
      <nav className="flex gap-1.5 sm:ml-3.5">
        <span className="rounded-md bg-accent px-2.5 py-1.5 text-[13px] font-semibold text-primary">
          API Reference
        </span>
        {/* <span className="rounded-md px-2.5 py-1.5 text-[13px] text-text-faint" aria-disabled="true">
          Guides
        </span>
        <span className="rounded-md px-2.5 py-1.5 text-[13px] text-text-faint" aria-disabled="true">
          Changelog
        </span> */}
      </nav>
      {/* Full-width search on its own row below sm, inline and fixed-width above */}
      <div className="order-last w-full sm:order-none sm:ml-auto sm:w-52 lg:w-60">
        <SearchBox value={search} onChange={onSearchChange} placeholder="Search the library…" />
      </div>
      <Link
        className="ml-auto text-[13px] font-semibold whitespace-nowrap text-primary sm:ml-0"
        to="/portal/login"
      >
        Get API keys
      </Link>
      <ThemeToggle />
    </div>
  );
}
