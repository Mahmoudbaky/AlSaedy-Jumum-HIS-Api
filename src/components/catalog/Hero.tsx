import { brand } from '@/data/config';

export function Hero() {
  return (
    <div className="max-w-[640px]">
      <span className="font-mono text-xs font-semibold tracking-wide text-primary">
        {brand.versionLabel}
      </span>
      <h1 className="mt-2 mb-3 text-[26px] font-bold tracking-tight sm:text-[34px]">
        Patient Data API Library
      </h1>
      <p className="text-[15px] leading-relaxed text-text-faint sm:text-base">
        Every endpoint for retrieving patient records from the Jumum branch. Browse by category,
        then drill into full reference docs and code samples.
      </p>
    </div>
  );
}
