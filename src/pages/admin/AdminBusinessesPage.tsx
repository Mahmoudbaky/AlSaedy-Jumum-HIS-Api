import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AlertCircle, BadgeCheck, Building2, Pause, Play, Plus } from 'lucide-react';
import { AdminHeader } from '@/components/admin/AdminHeader';
import { CreateBusinessDialog } from '@/components/admin/CreateBusinessDialog';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { useAdminAuth } from '@/context/AdminAuthContext';
import * as adminApi from '@/lib/adminApi';
import type { SafeBusiness } from '@/lib/types';

const formatDate = (iso: string): string =>
  new Date(iso).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' });

export function AdminBusinessesPage() {
  const { authFetch } = useAdminAuth();
  const [businesses, setBusinesses] = useState<SafeBusiness[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  // id of the row whose action is in flight, so only that row's buttons disable
  const [pendingId, setPendingId] = useState<string | null>(null);

  const load = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const result = await authFetch((token) => adminApi.listBusinesses(token));
      setBusinesses(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load businesses');
    } finally {
      setIsLoading(false);
    }
  }, [authFetch]);

  useEffect(() => {
    void load();
  }, [load]);

  // Both endpoints return the updated business, so patch the row in place instead of refetching.
  const replaceBusiness = (updated: SafeBusiness) =>
    setBusinesses((prev) => prev.map((b) => (b.id === updated.id ? updated : b)));

  const approve = async (business: SafeBusiness) => {
    setPendingId(business.id);
    setError(null);
    try {
      const updated = await authFetch((token) => adminApi.confirmBusiness(token, business.id));
      replaceBusiness(updated);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to approve business');
    } finally {
      setPendingId(null);
    }
  };

  const toggleFreeze = async (business: SafeBusiness) => {
    const nextStatus = business.status === 'active' ? 'suspended' : 'active';
    setPendingId(business.id);
    setError(null);
    try {
      const updated = await authFetch((token) =>
        adminApi.updateBusinessStatus(token, business.id, nextStatus)
      );
      replaceBusiness(updated);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update business status');
    } finally {
      setPendingId(null);
    }
  };

  const pendingCount = businesses.filter((business) => !business.confirmed).length;

  return (
    <div className="min-h-screen bg-muted/40">
      <AdminHeader />
      <main className="mx-auto w-full max-w-4xl px-4 py-8 sm:px-8 sm:py-10">
        <div className="mb-8 flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">Businesses</h1>
            <p className="mt-1.5 text-sm text-text-faint">
              Approve new sign-ups and control API access for each business.
            </p>
          </div>
          <Button type="button" onClick={() => setDialogOpen(true)}>
            <Plus />
            New business
          </Button>
        </div>

        {error && (
          <div className="mb-6 flex items-start gap-2.5 rounded-xl border border-destructive/20 bg-destructive/5 px-5 py-3.5 text-sm text-destructive">
            <AlertCircle className="mt-px size-4 shrink-0" />
            <p>{error}</p>
          </div>
        )}

        <div className="rounded-xl border border-border-soft bg-background">
          <div className="flex items-center gap-2.5 border-b border-border-soft px-5 py-3.5">
            <Building2 className="size-4 shrink-0 text-primary" />
            <h2 className="text-sm font-semibold">All businesses</h2>
            {!isLoading && (
              <span className="ml-auto flex items-center gap-2 text-[13px] text-text-faint">
                {pendingCount > 0 && (
                  <Badge
                    variant="outline"
                    className="rounded-pill bg-status-beta-bg text-status-beta-fg"
                  >
                    {pendingCount} pending
                  </Badge>
                )}
                {businesses.length} total
              </span>
            )}
          </div>

          <div className="p-5">
            {isLoading && (
              <div className="flex flex-col gap-2.5" aria-busy="true">
                {[0, 1, 2, 3].map((row) => (
                  <div key={row} className="h-10 animate-pulse rounded-lg bg-subtle-2" />
                ))}
              </div>
            )}

            {!isLoading && businesses.length === 0 && (
              <div className="rounded-xl border border-dashed border-border-dashed px-6 py-10 text-center text-sm text-text-faint">
                No businesses yet.
              </div>
            )}

            {!isLoading && businesses.length > 0 && (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead>Email</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Created</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {businesses.map((business) => (
                    <TableRow key={business.id}>
                      <TableCell>
                        <Link
                          to={`/admin/businesses/${business.id}`}
                          className="block font-medium hover:text-primary"
                        >
                          {business.name}
                        </Link>
                      </TableCell>
                      <TableCell className="text-text-muted">{business.email}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1.5">
                          <Badge
                            variant={business.status === 'active' ? 'default' : 'destructive'}
                            className="rounded-pill capitalize"
                          >
                            {business.status}
                          </Badge>
                          {!business.confirmed && (
                            <Badge
                              variant="outline"
                              className="rounded-pill bg-status-beta-bg text-status-beta-fg"
                            >
                              Pending
                            </Badge>
                          )}
                        </div>
                      </TableCell>
                      <TableCell className="text-text-muted">
                        {formatDate(business.created_at)}
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-2">
                          {!business.confirmed && (
                            <Button
                              type="button"
                              size="sm"
                              disabled={pendingId === business.id}
                              onClick={() => void approve(business)}
                            >
                              <BadgeCheck />
                              {pendingId === business.id ? 'Working…' : 'Approve'}
                            </Button>
                          )}
                          <Button
                            type="button"
                            size="sm"
                            variant={business.status === 'active' ? 'destructive' : 'outline'}
                            disabled={pendingId === business.id}
                            onClick={() => void toggleFreeze(business)}
                          >
                            {business.status === 'active' ? <Pause /> : <Play />}
                            {pendingId === business.id
                              ? 'Working…'
                              : business.status === 'active'
                                ? 'Freeze'
                                : 'Unfreeze'}
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
          </div>
        </div>
      </main>

      <CreateBusinessDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        onCreated={() => void load()}
      />
    </div>
  );
}
