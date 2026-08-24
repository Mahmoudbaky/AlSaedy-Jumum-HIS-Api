import { useCallback, useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { AlertCircle, Plus, ShieldAlert, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { useBusinessAuth } from '@/context/BusinessAuthContext';
import * as businessApi from '@/lib/businessApi';
import type { BusinessIp } from '@/lib/types';

const formatDate = (iso: string): string =>
  new Date(iso).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' });

const addIpSchema = z.object({
  ip: z.string().min(1, 'Enter an IP address or CIDR range'),
  label: z.string().optional(),
});
type AddIpFormValues = z.infer<typeof addIpSchema>;

export function IpWhitelistTab() {
  const { authFetch } = useBusinessAuth();
  const [ips, setIps] = useState<BusinessIp[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<AddIpFormValues>({ resolver: zodResolver(addIpSchema) });

  const load = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      setIps(await authFetch((token) => businessApi.listMyIps(token)));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load IP whitelist');
    } finally {
      setIsLoading(false);
    }
  }, [authFetch]);

  useEffect(() => {
    void load();
  }, [load]);

  const onAdd = async (values: AddIpFormValues) => {
    setError(null);
    try {
      const entry = await authFetch((token) =>
        businessApi.addMyIp(token, { ip: values.ip.trim(), label: values.label?.trim() || undefined })
      );
      setIps((prev) => [entry, ...prev]);
      reset();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to add IP address');
    }
  };

  const onDelete = async (ipId: string) => {
    setDeletingId(ipId);
    setError(null);
    try {
      await authFetch((token) => businessApi.deleteMyIp(token, ipId));
      setIps((prev) => prev.filter((entry) => entry.id !== ipId));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to remove IP address');
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="rounded-xl border border-border-soft bg-background">
      <div className="flex items-center gap-2.5 border-b border-border-soft px-5 py-3.5 text-[13px] text-text-muted">
        <ShieldAlert className="size-4 shrink-0 text-primary" />
        <p>Only requests coming from these addresses can use your API key.</p>
      </div>

      {error && (
        <div className="flex items-start gap-2.5 border-b border-border-soft bg-destructive/5 px-5 py-3.5 text-sm text-destructive">
          <AlertCircle className="mt-px size-4 shrink-0" />
          <p>{error}</p>
        </div>
      )}

      {/* Fail-closed: an empty list blocks every request, so make that impossible to miss. */}
      {!isLoading && ips.length === 0 && (
        <div className="flex items-start gap-2.5 border-b border-border-soft bg-destructive/5 px-5 py-3.5 text-sm">
          <AlertCircle className="mt-0.5 size-4 shrink-0 text-destructive" />
          <div>
            <p className="font-medium text-destructive">API access is currently blocked</p>
            <p className="mt-0.5 text-[13px] text-destructive/80">
              Your whitelist is empty, so every API request is rejected. Add at least one IP address
              below to allow your systems to connect.
            </p>
          </div>
        </div>
      )}

      <form
        className="flex flex-wrap items-end gap-3 border-b border-border-soft px-5 py-4"
        onSubmit={handleSubmit(onAdd)}
      >
        <div className="flex min-w-[190px] flex-1 flex-col gap-1.5">
          <Label htmlFor="ip">IP address or CIDR range</Label>
          <Input id="ip" placeholder="203.0.113.5 or 203.0.113.0/24" {...register('ip')} />
          {errors.ip && <p className="text-xs text-destructive">{errors.ip.message}</p>}
        </div>
        <div className="flex min-w-[150px] flex-1 flex-col gap-1.5">
          <Label htmlFor="label">Label (optional)</Label>
          <Input id="label" placeholder="Production server" {...register('label')} />
        </div>
        <Button type="submit" disabled={isSubmitting}>
          <Plus />
          {isSubmitting ? 'Adding…' : 'Add IP'}
        </Button>
      </form>

      <div className="p-5">
        {isLoading ? (
          <div className="flex flex-col gap-2.5" aria-busy="true">
            {[0, 1].map((row) => (
              <div key={row} className="h-10 animate-pulse rounded-lg bg-subtle-2" />
            ))}
          </div>
        ) : ips.length === 0 ? (
          <div className="rounded-xl border border-dashed border-border-dashed px-6 py-10 text-center text-sm text-text-faint">
            No IP addresses whitelisted yet.
          </div>
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>IP / range</TableHead>
                <TableHead>Label</TableHead>
                <TableHead>Added</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {ips.map((entry) => (
                <TableRow key={entry.id}>
                  <TableCell className="font-mono text-[12.5px]">{entry.ip_cidr}</TableCell>
                  <TableCell className="text-text-muted">{entry.label ?? '—'}</TableCell>
                  <TableCell className="text-text-muted">{formatDate(entry.created_at)}</TableCell>
                  <TableCell className="text-right">
                    <Button
                      type="button"
                      variant="destructive"
                      size="sm"
                      disabled={deletingId === entry.id}
                      onClick={() => void onDelete(entry.id)}
                    >
                      <Trash2 />
                      {deletingId === entry.id ? 'Removing…' : 'Remove'}
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </div>
    </div>
  );
}
