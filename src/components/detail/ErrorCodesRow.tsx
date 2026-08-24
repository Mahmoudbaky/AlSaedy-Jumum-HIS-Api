import type { ErrorCodeDef } from '@/data/types';

interface ErrorCodesRowProps {
  errors: ErrorCodeDef[];
}

export function ErrorCodesRow({ errors }: ErrorCodesRowProps) {
  return (
    <div className="flex flex-wrap gap-5 font-mono text-[12.5px] text-text-fainter">
      {errors.map((e) => (
        <span key={e.code}>
          <span className="text-destructive">{e.code}</span> {e.slug}
        </span>
      ))}
    </div>
  );
}
