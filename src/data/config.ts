export const apiConfig = (() => {
  const baseUrl = stripTrailingSlash(
    import.meta.env.VITE_API_BASE_URL ?? 'https://api.al-saedy.info/api/v1'
  );

  // Docs can advertise the public API even while the app itself talks to localhost.
  const docsBaseUrl = stripTrailingSlash(import.meta.env.VITE_API_DOCS_BASE_URL ?? baseUrl);

  return {
    /** Where this app's own fetches go (portal/admin auth, API keys, …). */
    baseUrl,
    /** What the reference pages and code samples display. */
    docsBaseUrl,
    /** Version segment parsed off the docs URL, e.g. "v1". */
    version: docsBaseUrl.match(/\/(v\d+)\/?$/i)?.[1]?.toLowerCase() ?? 'v1',
    /** Full absolute URL for an endpoint path, as shown in the docs. */
    endpointUrl: (path: string) => `${docsBaseUrl}${path.startsWith('/') ? path : `/${path}`}`,
  };
})();

function stripTrailingSlash(url: string): string {
  return url.replace(/\/+$/, '');
}

export const brand = {
  name: 'AlSaedy HIS API — Jumum',
  versionLabel: `REST · ${apiConfig.version}`,
  shortVersion: apiConfig.version,
};
