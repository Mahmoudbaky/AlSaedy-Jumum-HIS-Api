import { useState } from 'react';
import { Menu } from 'lucide-react';
import { Navigate, useParams } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Logo } from '../components/shared/Logo';
import { ThemeToggle } from '../components/shared/ThemeToggle';
import { Sidebar } from '../components/detail/Sidebar';
import { Breadcrumb } from '../components/detail/Breadcrumb';
import { StatusBadge } from '../components/shared/StatusBadge';
import { MethodPathBar } from '../components/detail/MethodPathBar';
import { AuthorizationSection } from '../components/detail/AuthorizationSection';
import { ParamsTable } from '../components/detail/ParamsTable';
import { ResponseFieldsTable } from '../components/detail/ResponseFieldsTable';
import { ErrorCodesRow } from '../components/detail/ErrorCodesRow';
import { CodeSamplePane } from '../components/detail/CodeSamplePane';
import { endpointsById } from '@/data/catalog';
import { groups } from '@/data/groups';

export function EndpointDetailPage() {
  const { endpointId } = useParams<{ endpointId: string }>();
  const [navOpen, setNavOpen] = useState(false);
  const endpoint = endpointId ? endpointsById[endpointId] : undefined;

  if (!endpoint) {
    return <Navigate to="/" replace />;
  }

  const group = groups.find((g) => g.id === endpoint.groupId);

  return (
    // Below lg the page scrolls normally (h-screen columns don't work on phones);
    // at lg it becomes the fixed two-pane app shell, and the code pane splits out at xl.
    <div className="flex min-h-screen flex-col bg-background lg:grid lg:h-screen lg:min-h-0 lg:grid-cols-[264px_1fr] lg:overflow-hidden xl:grid-cols-[296px_1fr_464px]">
      <div className="flex items-center gap-2.5 border-b border-border-soft px-4 py-3 lg:hidden">
        <Button
          type="button"
          variant="ghost"
          size="icon-sm"
          aria-label="Open navigation"
          onClick={() => setNavOpen(true)}
        >
          <Menu className="size-4" />
        </Button>
        <Logo />
        <div className="ml-auto">
          <ThemeToggle />
        </div>
      </div>

      <Sidebar
        activeEndpointId={endpoint.id}
        open={navOpen}
        onClose={() => setNavOpen(false)}
      />

      <main className="min-w-0 px-4 pt-6 pb-12 sm:px-8 lg:overflow-y-auto lg:px-11 lg:pt-8.5 lg:pb-15">
        <Breadcrumb groupName={group?.name ?? endpoint.groupId} endpointName={endpoint.name} />
        <div className="flex flex-wrap items-center gap-3">
          <h2 className="text-[22px] font-bold tracking-tight sm:text-[27px]">{endpoint.name}</h2>
          <StatusBadge status={endpoint.status} />
        </div>

        <MethodPathBar endpoint={endpoint} />

        <p className="mb-6.5 max-w-[64ch] text-sm leading-relaxed text-text-muted sm:text-[15px]">
          {endpoint.summary}
        </p>

        <AuthorizationSection auth={endpoint.auth} />

        <h3 className="mb-3 text-sm font-semibold">Parameters</h3>
        <ParamsTable params={endpoint.params} />

        <h3 className="mb-3 text-sm font-semibold">
          Response — <code className="font-mono text-status-stable-fg">200 OK</code>
        </h3>
        <ResponseFieldsTable fields={endpoint.responseFields} />

        <ErrorCodesRow errors={endpoint.errors} />

        {/* Without the third column, samples follow the docs instead of disappearing */}
        <div className="mt-10 xl:hidden">
          <h3 className="mb-3 text-sm font-semibold">Code samples</h3>
          <CodeSamplePane endpoint={endpoint} inline />
        </div>
      </main>

      <div className="hidden xl:block xl:h-full xl:overflow-hidden">
        <CodeSamplePane endpoint={endpoint} />
      </div>
    </div>
  );
}
