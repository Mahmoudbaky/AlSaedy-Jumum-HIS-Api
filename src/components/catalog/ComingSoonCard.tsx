import { Card, CardContent } from '@/components/ui/card';

interface ComingSoonCardProps {
  label?: string;
}

export function ComingSoonCard({ label = 'More endpoints' }: ComingSoonCardProps) {
  return (
    <Card className="min-h-[120px] justify-center rounded-xl border border-dashed border-border-dashed ring-0">
      <CardContent className="flex flex-col items-center justify-center gap-2 text-center text-text-fainter">
        <div className="text-[13px] font-semibold">{label}</div>
        <div className="text-xs">Coming soon</div>
      </CardContent>
    </Card>
  );
}
