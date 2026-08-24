import { Lock } from 'lucide-react';
import type { AuthDef } from '@/data/types';

interface AuthorizationSectionProps {
  auth: AuthDef;
}

export function AuthorizationSection({ auth }: AuthorizationSectionProps) {
  return (
    <>
      <div className="mb-3 flex items-center gap-2">
        <Lock className="size-4 text-primary" strokeWidth={2} />
        <h3 className="text-sm font-semibold">Authorization</h3>
      </div>
      <div className="mb-8 flex flex-col items-start gap-2.5 rounded-lg border border-border-soft px-4 py-3.5 sm:flex-row sm:gap-3.5">
        <span className="max-w-full overflow-x-auto rounded-md border border-border bg-subtle-2 px-2 py-0.5 font-mono text-[12.5px] font-semibold whitespace-nowrap text-foreground">
          {auth.headerName}: &lt;api_key&gt;
        </span>
        <span className="text-[13.5px] leading-relaxed text-text-faint">{auth.description}</span>
      </div>
    </>
  );
}
