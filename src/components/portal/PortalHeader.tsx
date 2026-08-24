import { Logo } from '@/components/shared/Logo';
import { ThemeToggle } from '@/components/shared/ThemeToggle';
import { Button } from '@/components/ui/button';
import { useBusinessAuth } from '@/context/BusinessAuthContext';

export function PortalHeader() {
  const { business, logout } = useBusinessAuth();

  return (
    <div className="flex flex-wrap items-center gap-x-3.5 gap-y-2 border-b border-border-soft bg-background px-4 py-3.5 sm:px-8 sm:py-4">
      <Logo />
      <span className="rounded-md bg-accent px-2.5 py-1.5 text-[13px] font-semibold text-primary sm:ml-3.5">
        Business Portal
      </span>
      <div className="ml-auto flex min-w-0 items-center gap-2 sm:gap-3">
        {business && (
          <span className="hidden min-w-0 truncate text-[13px] text-text-muted lg:inline">
            {business.name} · {business.email}
          </span>
        )}
        <ThemeToggle />
        <Button type="button" variant="outline" size="sm" onClick={() => void logout()}>
          Log out
        </Button>
      </div>
    </div>
  );
}
