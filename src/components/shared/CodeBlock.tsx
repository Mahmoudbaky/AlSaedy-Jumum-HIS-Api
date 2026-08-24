import { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface CodeBlockProps {
  label: string;
  code: string;
}

export function CodeBlock({ label, code }: CodeBlockProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="overflow-hidden rounded-lg border border-code-border bg-code-panel-bg">
      <div className="flex items-center border-b border-code-border px-3.5 py-2.5">
        <span className="font-mono text-[11.5px] text-code-accent">{label}</span>
        <Button
          type="button"
          variant="ghost"
          size="sm"
          onClick={handleCopy}
          className="ml-auto h-auto gap-1.5 rounded-md px-1.5 py-0.5 text-[11px] text-code-text-dim hover:bg-code-text/10 hover:text-code-text"
        >
          {copied ? <Check className="size-3.5" /> : <Copy className="size-3.5" />}
          {copied ? 'Copied!' : 'Copy'}
        </Button>
      </div>
      <pre className="m-0 overflow-x-auto whitespace-pre px-4 py-4 font-mono text-[12.5px] leading-[1.7] text-code-text">
        {code}
      </pre>
    </div>
  );
}
