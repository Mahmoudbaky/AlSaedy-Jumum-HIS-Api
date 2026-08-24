import { useCallback, useEffect, useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { AlertCircle, ArrowLeft, BadgeCheck, KeyRound, Network, Pause, Play } from 'lucide-react';
import { AdminHeader } from '@/components/admin/AdminHeader';
import { ApiKeysTable } from '@/components/portal/ApiKeysTable';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { useAdminAuth } from '@/context/AdminAuthContext';
import * as adminApi from '@/lib/adminApi';
import type { BusinessWithApiKeys } from '@/lib/types';

const formatDate = (iso: string): string =>
  new Date(iso).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' });

function MetaField({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col gap-1">
      <span className="text-[11px] font-semibold tracking-wide text-text-fainter uppercase">
        {label}
      </span>
      <span className="text-[13px] text-text-muted">{value}</span>
    </div>
  );
}

export function AdminBusinessDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { authFetch } = useAdminAuth();
  const [data, setData] = useState<BusinessWithApiKeys | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isUpdatingStatus, setIsUpdatingStatus] = useState(false);
  const [isConfirming, setIsConfirming] = useState(false);
  const [isUpdatingIpPermission, setIsUpdatingIpPermission] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    if (!id) return;
    setIsLoading(true);
    setError(null);
    try {
      const result = await authFetch((token) => adminApi.getBusinessById(token, id));
      setData(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load business');
    } finally {
      setIsLoading(false);
    }
  }, [id, authFetch]);

  useEffect(() => {
    void load();
  }, [load]);

  const toggleStatus = async () => {
    if (!id || !data) return;
    const nextStatus = data.business.status === 'active' ? 'suspended' : 'active';
    setIsUpdatingStatus(true);
    try {
      const business = await authFetch((token) => adminApi.updateBusinessStatus(token, id, nextStatus));
      setData((prev) => (prev ? { ...prev, business } : prev));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update status');
    } finally {
      setIsUpdatingStatus(false);
    }
  };

  const confirm = async () => {
    if (!id) return;
    setIsConfirming(true);
    try {
      const business = await authFetch((token) => adminApi.confirmBusiness(token, id));
      setData((prev) => (prev ? { ...prev, business } : prev));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to confirm business');
    } finally {
      setIsConfirming(false);
    }
  };

  const setIpPermission = async (canProvideIp: boolean) => {
    if (!id) return;
    setIsUpdatingIpPermission(true);
    setError(null);
    try {
      const business = await authFetch((token) =>
        adminApi.setIpPermission(token, id, canProvideIp)
      );
      setData((prev) => (prev ? { ...prev, business } : prev));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update IP permission');
    } finally {
      setIsUpdatingIpPermission(false);
    }
  };

  if (!id) {
    return <Navigate to="/admin" replace />;
  }

  const isActive = data?.business.status === 'active';

  return (
    <div className="min-h-screen bg-muted/40">
      <AdminHeader />
      <main className="mx-auto w-full max-w-4xl px-4 py-8 sm:px-8 sm:py-10">
        <Link
          to="/admin"
          className="mb-6 inline-flex items-center gap-1.5 text-[13px] text-text-faint hover:text-foreground"
        >
          <ArrowLeft className="size-3.5" />
          All businesses
        </Link>

        {error && (
          <div className="mb-6 flex items-start gap-2.5 rounded-xl border border-destructive/20 bg-destructive/5 px-5 py-3.5 text-sm text-destructive">
            <AlertCircle className="mt-px size-4 shrink-0" />
            <p>{error}</p>
          </div>
        )}

        {isLoading && (
          <div className="flex flex-col gap-4" aria-busy="true">
            <div className="h-32 animate-pulse rounded-xl bg-subtle-2" />
            <div className="h-56 animate-pulse rounded-xl bg-subtle-2" />
          </div>
        )}

        {!isLoading && data && (
          <>
            <div className="mb-6 rounded-xl border border-border-soft bg-background p-6">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <h1 className="text-2xl font-bold tracking-tight">{data.business.name}</h1>
                    <Badge
                      variant={isActive ? 'default' : 'destructive'}
                      className="rounded-pill capitalize"
                    >
                      {data.business.status}
                    </Badge>
                    {!data.business.confirmed && (
                      <Badge
                        variant="outline"
                        className="rounded-pill bg-status-beta-bg text-status-beta-fg"
                      >
                        Pending
                      </Badge>
                    )}
                  </div>
                  <p className="mt-1.5 text-sm text-text-muted">{data.business.email}</p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {!data.business.confirmed && (
                    <Button type="button" disabled={isConfirming} onClick={() => void confirm()}>
                      <BadgeCheck />
                      {isConfirming ? 'Confirming…' : 'Confirm business'}
                    </Button>
                  )}
                  <Button
                    type="button"
                    variant={isActive ? 'destructive' : 'default'}
                    disabled={isUpdatingStatus}
                    onClick={() => void toggleStatus()}
                  >
                    {isActive ? <Pause /> : <Play />}
                    {isUpdatingStatus
                      ? 'Updating…'
                      : isActive
                        ? 'Suspend business'
                        : 'Reactivate business'}
                  </Button>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-x-6 gap-y-4 border-t border-border-soft pt-5 sm:grid-cols-4">
                <MetaField label="Business ID" value={data.business.public_id} />
                <MetaField label="Contact" value={data.business.contact_name ?? '—'} />
                <MetaField label="Created" value={formatDate(data.business.created_at)} />
                <MetaField label="Last updated" value={formatDate(data.business.updated_at)} />
              </div>
            </div>

            <div className="mb-6 rounded-xl border border-border-soft bg-background">
              <div className="flex items-center gap-2.5 border-b border-border-soft px-5 py-3.5">
                <Network className="size-4 shrink-0 text-primary" />
                <h2 className="text-sm font-semibold">IP whitelist</h2>
                <span className="ml-auto text-[13px] text-text-faint">
                  {data.ips.length} {data.ips.length === 1 ? 'address' : 'addresses'}
                </span>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border-soft px-5 py-4">
                <div className="max-w-lg">
                  <Label htmlFor="can-provide-ip" className="text-[13.5px] font-medium">
                    Allow this business to manage an IP whitelist
                  </Label>
                  <p className="mt-1 text-[13px] text-text-faint">
                    When enabled, the business can register the IP addresses its systems call from,
                    and every API request is checked against that list.
                  </p>
                </div>
                <Switch
                  id="can-provide-ip"
                  checked={data.business.can_provide_ip}
                  disabled={isUpdatingIpPermission}
                  onCheckedChange={(checked) => void setIpPermission(checked)}
                />
              </div>

              {/* Fail-closed: enabling with an empty list blocks the business immediately. */}
              {data.business.can_provide_ip && data.ips.length === 0 && (
                <div className="flex items-start gap-2.5 border-b border-border-soft bg-destructive/5 px-5 py-3.5 text-sm">
                  <AlertCircle className="mt-0.5 size-4 shrink-0 text-destructive" />
                  <div>
                    <p className="font-medium text-destructive">
                      This business&apos;s API access is blocked
                    </p>
                    <p className="mt-0.5 text-[13px] text-destructive/80">
                      IP checking is on but no addresses are registered, so all their API requests
                      are rejected until they add one in the business portal.
                    </p>
                  </div>
                </div>
              )}

              <div className="p-5">
                {!data.business.can_provide_ip ? (
                  <p className="text-[13px] text-text-faint">
                    IP checking is off — this business&apos;s API requests are accepted from any
                    address.
                  </p>
                ) : data.ips.length === 0 ? (
                  <div className="rounded-xl border border-dashed border-border-dashed px-6 py-8 text-center text-sm text-text-faint">
                    No IP addresses registered yet.
                  </div>
                ) : (
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>IP / range</TableHead>
                        <TableHead>Label</TableHead>
                        <TableHead>Added</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {data.ips.map((entry) => (
                        <TableRow key={entry.id}>
                          <TableCell className="font-mono text-[12.5px]">{entry.ip_cidr}</TableCell>
                          <TableCell className="text-text-muted">{entry.label ?? '—'}</TableCell>
                          <TableCell className="text-text-muted">
                            {formatDate(entry.created_at)}
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                )}
              </div>
            </div>

            <div className="rounded-xl border border-border-soft bg-background">
              <div className="flex items-center gap-2.5 border-b border-border-soft px-5 py-3.5">
                <KeyRound className="size-4 shrink-0 text-primary" />
                <h2 className="text-sm font-semibold">API key history</h2>
                <span className="ml-auto text-[13px] text-text-faint">
                  {data.apiKeys.length} {data.apiKeys.length === 1 ? 'key' : 'keys'}
                </span>
              </div>
              <div className="p-5">
                <ApiKeysTable apiKeys={data.apiKeys} />
              </div>
            </div>
          </>
        )}
      </main>
    </div>
  );
}
