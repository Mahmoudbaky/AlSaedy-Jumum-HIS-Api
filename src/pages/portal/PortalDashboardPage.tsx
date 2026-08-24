import { useCallback, useEffect, useRef, useState } from 'react';
import { AlertCircle, KeyRound, RefreshCw, ShieldCheck, Network, UserCog } from 'lucide-react';
import { PortalHeader } from '@/components/portal/PortalHeader';
import { ApiKeysTable } from '@/components/portal/ApiKeysTable';
import { GenerateKeyDialog } from '@/components/portal/GenerateKeyDialog';
import { ChangePasswordForm } from '@/components/portal/ChangePasswordForm';
import { IpWhitelistTab } from '@/components/portal/IpWhitelistTab';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useBusinessAuth } from '@/context/BusinessAuthContext';
import * as businessApi from '@/lib/businessApi';
import type { GenerateApiKeyResult, SafeApiKey } from '@/lib/types';

const tabTriggerClass =
  'flex-none gap-2 rounded-none border-0 px-1 pb-3 text-[13.5px] text-text-faint ' +
  'after:absolute after:inset-x-0 after:-bottom-px after:h-0.5 after:rounded-full after:bg-primary after:opacity-0 ' +
  'hover:text-foreground data-[state=active]:bg-transparent data-[state=active]:text-foreground ' +
  'data-[state=active]:shadow-none data-[state=active]:after:opacity-100';

export function PortalDashboardPage() {
  const { authFetch, business, refreshProfile } = useBusinessAuth();
  const [apiKeys, setApiKeys] = useState<SafeApiKey[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [revokingId, setRevokingId] = useState<string | null>(null);
  const [newKeyResult, setNewKeyResult] = useState<GenerateApiKeyResult | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const didRefreshProfile = useRef(false);

  // The session's profile is captured at login, so an admin toggling canProvideIp wouldn't
  // show up until re-login. Refresh once on mount so tab visibility reflects current permission.
  useEffect(() => {
    if (didRefreshProfile.current) return;
    didRefreshProfile.current = true;
    void refreshProfile().catch(() => {
      // Non-fatal: fall back to the cached profile from the session.
    });
  }, [refreshProfile]);

  const load = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const result = await authFetch((token) => businessApi.listMyApiKeys(token));
      setApiKeys(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load API keys');
    } finally {
      setIsLoading(false);
    }
  }, [authFetch]);

  useEffect(() => {
    void load();
  }, [load]);

  const hasActiveKey = apiKeys.some((key) => key.status === 'active' || key.status === 'expiring');

  const handleGenerate = async () => {
    setIsGenerating(true);
    setError(null);
    try {
      const result = await authFetch((token) => businessApi.generateMyApiKey(token));
      setNewKeyResult(result);
      await load();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to generate API key');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleRevoke = async (apiKeyId: string) => {
    setRevokingId(apiKeyId);
    setError(null);
    try {
      await authFetch((token) => businessApi.revokeMyApiKey(token, apiKeyId));
      await load();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to revoke API key');
    } finally {
      setRevokingId(null);
    }
  };

  return (
    <div className="min-h-screen bg-muted/40">
      <PortalHeader />
      <main className="mx-auto w-full max-w-4xl px-4 py-8 sm:px-8 sm:py-10">
        <div className="mb-8 flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">API Keys</h1>
            <p className="mt-1.5 text-sm text-text-faint">
              Manage the credentials your systems use to call the AlSaedy HIS API.
            </p>
          </div>
          <Button
            type="button"
            disabled={isGenerating || isLoading}
            onClick={() => void handleGenerate()}
          >
            {hasActiveKey ? <RefreshCw /> : <KeyRound />}
            {isGenerating ? 'Generating…' : hasActiveKey ? 'Rotate key' : 'Generate key'}
          </Button>
        </div>

        <Tabs defaultValue="keys" className="w-full flex-col gap-0">
          <TabsList
            variant="line"
            className="h-auto w-full justify-start gap-6 rounded-none border-b border-border-soft bg-transparent p-0"
          >
            <TabsTrigger value="keys" className={tabTriggerClass}>
              <KeyRound />
              API Keys
              {!isLoading && apiKeys.length > 0 && (
                <span className="rounded-pill bg-subtle-2 px-1.5 py-0.5 text-[11px] font-semibold text-text-faint">
                  {apiKeys.length}
                </span>
              )}
            </TabsTrigger>
            {business?.can_provide_ip && (
              <TabsTrigger value="ips" className={tabTriggerClass}>
                <Network />
                IP Whitelist
              </TabsTrigger>
            )}
            <TabsTrigger value="account" className={tabTriggerClass}>
              <UserCog />
              Account
            </TabsTrigger>
          </TabsList>

          <TabsContent value="keys" className="mt-6">
            <div className="rounded-xl border border-border-soft bg-background">
              <div className="flex items-center gap-2.5 border-b border-border-soft px-5 py-3.5 text-[13px] text-text-muted">
                <ShieldCheck className="size-4 shrink-0 text-primary" />
                <p>
                  Keys are valid for 67 days. You&apos;ll get an email reminder 7 days before expiry.
                </p>
              </div>

              {error && (
                <div className="flex items-start gap-2.5 border-b border-border-soft bg-destructive/5 px-5 py-3.5 text-sm text-destructive">
                  <AlertCircle className="mt-px size-4 shrink-0" />
                  <p>{error}</p>
                </div>
              )}

              <div className="p-5">
                {isLoading ? (
                  <div className="flex flex-col gap-2.5" aria-busy="true">
                    {[0, 1, 2].map((row) => (
                      <div key={row} className="h-10 animate-pulse rounded-lg bg-subtle-2" />
                    ))}
                  </div>
                ) : (
                  <ApiKeysTable apiKeys={apiKeys} onRevoke={handleRevoke} revokingId={revokingId} />
                )}
              </div>
            </div>
          </TabsContent>

          {business?.can_provide_ip && (
            <TabsContent value="ips" className="mt-6">
              <IpWhitelistTab />
            </TabsContent>
          )}

          <TabsContent value="account" className="mt-6">
            <div className="max-w-md rounded-xl border border-border-soft bg-background p-6">
              <h2 className="text-base font-semibold tracking-tight">Change password</h2>
              <p className="mt-1 mb-5 text-[13px] text-text-faint">
                You&apos;ll be signed out and asked to sign in again with the new password.
              </p>
              <ChangePasswordForm />
            </div>
          </TabsContent>
        </Tabs>
      </main>

      <GenerateKeyDialog result={newKeyResult} onClose={() => setNewKeyResult(null)} />
    </div>
  );
}
