import type { HttpMethod } from '../data/types';

export type CodeLanguage = 'curl' | 'python' | 'javascript' | 'php';

export const codeLanguages: { id: CodeLanguage; label: string }[] = [
  { id: 'curl', label: 'cURL' },
  { id: 'python', label: 'Python' },
  { id: 'javascript', label: 'JavaScript' },
  { id: 'php', label: 'PHP' },
];

export interface CodeSampleRequest {
  method: HttpMethod;
  url: string;
  headers: Record<string, string>;
  body?: unknown;
}

export function buildCodeSample(lang: CodeLanguage, req: CodeSampleRequest): string {
  switch (lang) {
    case 'curl':
      return buildCurl(req);
    case 'python':
      return buildPython(req);
    case 'javascript':
      return buildJavaScript(req);
    case 'php':
      return buildPhp(req);
  }
}

function buildCurl({ method, url, headers, body }: CodeSampleRequest): string {
  const headerLines = Object.entries(headers)
    .map(([k, v]) => `  -H "${k}: ${v}" \\\n`)
    .join('');
  const dataLine = body !== undefined ? `  -d '${JSON.stringify(body)}'` : '';
  return `curl -X ${method} "${url}" \\\n${headerLines}${dataLine}`.trimEnd();
}

function buildPython({ method, url, headers, body }: CodeSampleRequest): string {
  const headersRepr = pyDict(headers);
  const pyMethod = method.toLowerCase();
  const bodyArg = body !== undefined ? `,\n    json=${pyDict(body)}` : '';
  return `import requests

resp = requests.${pyMethod}(
    "${url}",
    headers=${headersRepr}${bodyArg},
)
data = resp.json()`;
}

function buildJavaScript({ method, url, headers, body }: CodeSampleRequest): string {
  const headersRepr = JSON.stringify(headers, null, 2).replace(/\n/g, '\n  ');
  const bodyLine = body !== undefined ? `,\n  body: JSON.stringify(${JSON.stringify(body)})` : '';
  return `const res = await fetch("${url}", {
  method: "${method}",
  headers: ${headersRepr}${bodyLine}
});
const data = await res.json();`;
}

function buildPhp({ method, url, headers, body }: CodeSampleRequest): string {
  const headerLines = Object.entries(headers)
    .map(([k, v]) => `  "${k}: ${v}",\n`)
    .join('');
  const bodyLines =
    body !== undefined
      ? `curl_setopt($ch, CURLOPT_POSTFIELDS, '${JSON.stringify(body)}');\n`
      : '';
  return `$ch = curl_init("${url}");
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, "${method}");
curl_setopt($ch, CURLOPT_HTTPHEADER, [
${headerLines}]);
${bodyLines}curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
$data = json_decode(curl_exec($ch), true);`;
}

function pyDict(obj: Record<string, unknown> | unknown): string {
  return JSON.stringify(obj, null, 4)
    .replace(/"([^"]+)":/g, '"$1":')
    .replace(/\n/g, '\n    ');
}
