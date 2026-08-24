import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { cn } from '@/lib/utils';
import { apiKeyStatusBadgeClass } from '@/lib/colors';
import type { SafeApiKey } from '@/lib/types';

interface ApiKeysTableProps {
  apiKeys: SafeApiKey[];
  onRevoke?: (apiKeyId: string) => void;
  revokingId?: string | null;
}

const formatDate = (iso: string): string =>
  new Date(iso).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' });

const REVOCABLE_STATUSES: SafeApiKey['status'][] = ['active', 'expiring'];

export function ApiKeysTable({ apiKeys, onRevoke, revokingId }: ApiKeysTableProps) {
  if (apiKeys.length === 0) {
    return (
      <div className="rounded-xl border border-dashed border-border-dashed px-6 py-10 text-center text-sm text-text-faint">
        No API keys yet.
      </div>
    );
  }

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Key</TableHead>
          <TableHead>Status</TableHead>
          <TableHead>Issued</TableHead>
          <TableHead>Expires</TableHead>
          {onRevoke && <TableHead className="text-right">Actions</TableHead>}
        </TableRow>
      </TableHeader>
      <TableBody>
        {apiKeys.map((apiKey) => (
          <TableRow key={apiKey.id}>
            <TableCell className="font-mono text-[12.5px]">•••• {apiKey.id.slice(-4)}</TableCell>
            <TableCell>
              <Badge className={cn('h-auto rounded-pill px-2.5 py-0.5 text-[11px] font-semibold capitalize', apiKeyStatusBadgeClass[apiKey.status])}>
                {apiKey.status}
              </Badge>
            </TableCell>
            <TableCell className="text-text-muted">{formatDate(apiKey.issued_at)}</TableCell>
            <TableCell className="text-text-muted">{formatDate(apiKey.expires_at)}</TableCell>
            {onRevoke && (
              <TableCell className="text-right">
                {REVOCABLE_STATUSES.includes(apiKey.status) && (
                  <Button
                    type="button"
                    variant="destructive"
                    size="sm"
                    disabled={revokingId === apiKey.id}
                    onClick={() => onRevoke(apiKey.id)}
                  >
                    {revokingId === apiKey.id ? 'Revoking…' : 'Revoke'}
                  </Button>
                )}
              </TableCell>
            )}
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
