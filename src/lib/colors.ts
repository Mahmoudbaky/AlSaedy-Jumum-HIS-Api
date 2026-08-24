import type { EndpointStatus, HttpMethod } from '@/data/types';
import type { ApiKeyStatus } from '@/lib/types';

export const methodBadgeClass: Record<HttpMethod, string> = {
  GET: 'bg-method-get',
  POST: 'bg-method-post',
  PUT: 'bg-method-put',
  DELETE: 'bg-method-delete',
};

export const methodTextClass: Record<HttpMethod, string> = {
  GET: 'text-method-get',
  POST: 'text-method-post',
  PUT: 'text-method-put',
  DELETE: 'text-method-delete',
};

export const statusBadgeClass: Record<EndpointStatus, string> = {
  stable: 'text-status-stable-fg bg-status-stable-bg',
  beta: 'text-status-beta-fg bg-status-beta-bg',
  deprecated: 'text-status-deprecated-fg bg-status-deprecated-bg',
};

export const apiKeyStatusBadgeClass: Record<ApiKeyStatus, string> = {
  active: 'text-status-stable-fg bg-status-stable-bg',
  expiring: 'text-status-beta-fg bg-status-beta-bg',
  expired: 'text-text-faint bg-subtle-2',
  revoked: 'text-status-deprecated-fg bg-status-deprecated-bg',
};
