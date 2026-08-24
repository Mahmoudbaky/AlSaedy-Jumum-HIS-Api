import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import type { ResponseFieldDef } from '@/data/types';

interface ResponseFieldsTableProps {
  fields: ResponseFieldDef[];
}

export function ResponseFieldsTable({ fields }: ResponseFieldsTableProps) {
  return (
    <div className="mb-8 overflow-hidden rounded-lg border border-border-soft">
      <Table>
        <TableHeader className="sr-only">
          <TableRow>
            <TableHead>Field</TableHead>
            <TableHead>Description</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {fields.map((f) => (
            <TableRow key={f.name} className="align-top hover:bg-transparent">
              <TableCell className="w-[220px] whitespace-normal py-3.5">
                <code className="font-mono text-[13px] font-semibold text-foreground">{f.name}</code>
                <div className="mt-1 font-mono text-[11.5px] text-text-fainter">{f.type}</div>
              </TableCell>
              <TableCell className="whitespace-normal py-3.5 text-[13.5px] leading-relaxed text-text-muted">
                {f.description}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
