import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { cn } from '@/lib/utils';
import type { ParamDef } from '@/data/types';

interface ParamsTableProps {
  params: ParamDef[];
}

export function ParamsTable({ params }: ParamsTableProps) {
  return (
    <div className="mb-8 overflow-hidden rounded-lg border border-border-soft">
      <Table>
        <TableHeader className="sr-only">
          <TableRow>
            <TableHead>Parameter</TableHead>
            <TableHead>Description</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {params.map((p) => (
            <TableRow key={p.name} className="align-top hover:bg-transparent">
              <TableCell className="w-[220px] whitespace-normal py-3.5">
                <div className="flex flex-wrap items-center gap-2">
                  <code className="font-mono text-[13px] font-semibold text-foreground">{p.name}</code>
                  <Badge
                    className={cn(
                      'h-auto rounded-pill px-1.5 py-0.5 text-[10px] font-semibold',
                      p.required
                        ? 'bg-status-deprecated-bg text-status-deprecated-fg'
                        : 'bg-secondary text-text-faint'
                    )}
                  >
                    {p.required ? 'required' : 'optional'}
                  </Badge>
                </div>
                <div className="mt-1 font-mono text-[11.5px] text-text-fainter">
                  {p.type} · {p.in}
                </div>
              </TableCell>
              <TableCell className="whitespace-normal py-3.5 text-[13.5px] leading-relaxed text-text-muted">
                {p.description}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
