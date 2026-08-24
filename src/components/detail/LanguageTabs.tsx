import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { codeLanguages, type CodeLanguage } from '@/lib/codeSamples';

interface LanguageTabsProps {
  active: CodeLanguage;
  onChange: (lang: CodeLanguage) => void;
}

export function LanguageTabs({ active, onChange }: LanguageTabsProps) {
  return (
    <Tabs value={active} onValueChange={(v) => onChange(v as CodeLanguage)}>
      <TabsList variant="line" className="h-auto gap-1.5 bg-transparent p-0">
        {codeLanguages.map((lang) => (
          <TabsTrigger
            key={lang.id}
            value={lang.id}
            className="h-auto rounded-t-md rounded-b-none border-0 px-3 py-1.5 font-mono text-xs font-medium text-code-text-dim after:hidden data-active:bg-border data-active:text-code-bg data-active:shadow-none"
          >
            {lang.label}
          </TabsTrigger>
        ))}
      </TabsList>
    </Tabs>
  );
}
