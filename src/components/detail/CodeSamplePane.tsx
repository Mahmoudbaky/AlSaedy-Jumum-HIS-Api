import { useMemo, useState } from 'react';
import { LanguageTabs } from './LanguageTabs';
import { CodeBlock } from '../shared/CodeBlock';
import { cn } from '@/lib/utils';
import { buildCodeSample, type CodeLanguage } from '@/lib/codeSamples';
import { apiConfig } from '@/data/config';
import type { EndpointDef } from '@/data/types';

interface CodeSamplePaneProps {
  endpoint: EndpointDef;
  /** Renders as a card inside the article flow instead of a full-height column. */
  inline?: boolean;
}

export function CodeSamplePane({ endpoint, inline = false }: CodeSamplePaneProps) {
  const [lang, setLang] = useState<CodeLanguage>('curl');

  const requestSample = useMemo(() => {
    const url = apiConfig.endpointUrl(endpoint.path);
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      [endpoint.auth.headerName]: 'YOUR_API_KEY',
    };
    const paramBody = Object.fromEntries(
      endpoint.params.filter((p) => p.in === 'body').map((p) => [p.name, p.example])
    );
    const body = endpoint.exampleRequest ?? (Object.keys(paramBody).length > 0 ? paramBody : undefined);
    return buildCodeSample(lang, {
      method: endpoint.method,
      url,
      headers,
      body,
    });
  }, [endpoint, lang]);

  const responseSample = useMemo(
    () => JSON.stringify(endpoint.exampleResponse, null, 2),
    [endpoint]
  );

  return (
    <aside
      className={cn(
        'flex flex-col overflow-hidden bg-code-bg text-code-text',
        inline
          ? 'rounded-xl border border-code-border'
          : 'h-full border-l border-code-border'
      )}
    >
      <div className="px-5 pt-4">
        <LanguageTabs active={lang} onChange={setLang} />
      </div>
      <div className="px-5 pt-3.5 pb-2 text-[11px] font-semibold tracking-wide text-text-faint uppercase">
        Request
      </div>
      <div className="mx-5">
        <CodeBlock label={lang} code={requestSample} />
      </div>
      <div className="flex items-center gap-2 px-5 pt-3.5 pb-2 text-[11px] font-semibold tracking-wide text-text-faint uppercase">
        Response
        <span className="font-mono text-[11px] font-medium tracking-normal text-code-success normal-case">
          200
        </span>
      </div>
      <div className={cn('mx-5 mb-5 overflow-auto', !inline && 'flex-1')}>
        <CodeBlock label="application/json" code={responseSample} />
      </div>
    </aside>
  );
}
