import { useState } from 'react';
import { Check, Copy, KeyRound, TriangleAlert } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogClose,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import type { GenerateApiKeyResult } from '@/lib/types';

interface GenerateKeyDialogProps {
  result: GenerateApiKeyResult | null;
  onClose: () => void;
}

export function GenerateKeyDialog({ result, onClose }: GenerateKeyDialogProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    if (!result) return;
    await navigator.clipboard.writeText(result.apiKey);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <Dialog open={!!result} onOpenChange={(open) => !open && onClose()}>
      {/* grid-cols-1 pins the implicit column to minmax(0,1fr) so the long key can't widen it */}
      <DialogContent className="grid-cols-1 gap-5 sm:max-w-lg">
        <DialogHeader className="flex-row items-start gap-3 pr-8">
          <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-accent text-primary">
            <KeyRound className="size-4.5" />
          </span>
          <div className="flex min-w-0 flex-col gap-1">
            <DialogTitle>Your new API key</DialogTitle>
            <DialogDescription>
              Copy it now — you won&apos;t be able to see it again.
            </DialogDescription>
          </div>
        </DialogHeader>

        {result && (
          <div className="min-w-0 overflow-hidden rounded-lg border border-border bg-muted">
            <div className="flex items-center justify-between gap-2 border-b border-border-soft px-3 py-2">
              <span className="text-[11px] font-semibold tracking-wide text-text-fainter uppercase">
                Secret key
              </span>
              <Button
                type="button"
                variant="outline"
                size="sm"
                className="bg-background"
                onClick={() => void handleCopy()}
              >
                {copied ? <Check className="size-3.5" /> : <Copy className="size-3.5" />}
                {copied ? 'Copied' : 'Copy'}
              </Button>
            </div>
            <code className="block px-3 py-3 font-mono text-[12.5px] leading-relaxed break-all text-foreground">
              {result.apiKey}
            </code>
          </div>
        )}

        <div className="flex min-w-0 items-start gap-2.5 rounded-lg border border-destructive/20 bg-destructive/5 px-3 py-2.5 text-sm">
          <TriangleAlert className="mt-0.5 size-4 shrink-0 text-destructive" />
          <div className="min-w-0">
            <p className="font-medium text-destructive">This is shown only once</p>
            <p className="mt-0.5 text-[13px] text-destructive/80">
              Store it securely. If you lose it, you&apos;ll need to generate a new one.
            </p>
          </div>
        </div>

        <DialogFooter>
          <DialogClose asChild>
            <Button type="button" onClick={onClose}>
              Done
            </Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
