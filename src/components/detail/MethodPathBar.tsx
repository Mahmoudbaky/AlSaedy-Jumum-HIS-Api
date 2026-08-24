import { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { MethodPill } from '../shared/MethodPill';
import { Button } from '@/components/ui/button';
import { apiConfig } from '@/data/config';
import type { EndpointDef } from '@/data/types';

interface MethodPathBarProps {
  endpoint: EndpointDef;
}

export function MethodPathBar({ endpoint }: MethodPathBarProps) {
  const [copied, setCopied] = useState(false);
  const fullUrl = apiConfig.endpointUrl(endpoint.path);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(fullUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="mt-5 mb-6 flex flex-wrap items-center gap-x-3 gap-y-2 rounded-lg border border-border-soft bg-muted px-3.5 py-3">
      <MethodPill method={endpoint.method} size="md" />
      {/* Origin + version prefix dimmed so the endpoint path still reads first */}
      <span className="min-w-0 font-mono text-[13px] font-medium break-all sm:text-sm">
        <span className="text-text-fainter">{apiConfig.docsBaseUrl}</span>
        <span className="text-text-muted">{endpoint.path}</span>
      </span>
      <div className="ml-auto flex items-center gap-3">
        {endpoint.hipaaPhi && (
          <span className="font-mono text-[11px] whitespace-nowrap text-text-fainter">
            HIPAA · PHI
          </span>
        )}
        <Button
          type="button"
          variant="ghost"
          size="icon-sm"
          aria-label="Copy request URL"
          title="Copy request URL"
          onClick={() => void handleCopy()}
        >
          {copied ? <Check className="size-3.5" /> : <Copy className="size-3.5" />}
        </Button>
      </div>
    </div>
  );
}
