import { Logo } from '@/components/shared/Logo';
import { ThemeToggle } from '@/components/shared/ThemeToggle';
import { Button } from '@/components/ui/button';
import { useAdminAuth } from '@/context/AdminAuthContext';

export function AdminHeader() {
  const { user, logout } = useAdminAuth();

  return (
    <div className="flex flex-wrap items-center gap-x-3.5 gap-y-2 border-b border-border-soft bg-background px-4 py-3.5 sm:px-8 sm:py-4">
      <Logo />
      <span className="rounded-md bg-accent px-2.5 py-1.5 text-[13px] font-semibold text-primary sm:ml-3.5">
        Admin
      </span>
      <div className="ml-auto flex items-center gap-2 sm:gap-3">
        {user && (
          <span className="hidden text-[13px] text-text-muted sm:inline">{user.username}</span>
        )}
        <ThemeToggle />
        <Button type="button" variant="outline" size="sm" onClick={() => void logout()}>
          Log out
        </Button>
      </div>
    </div>
  );
}
