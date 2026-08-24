import { request } from './http';
import type {
  SafeBusiness,
  SafeApiKey,
  TokenPair,
  GenerateApiKeyResult,
  OtpChallenge,
  BusinessIp,
} from './types';

export const businessRegister = (data: {
  name: string;
  email: string;
  password: string;
  contactName?: string;
}) => request<SafeBusiness>('/businesses/auth/register', { method: 'POST', body: data });

export const businessLogin = (email: string, password: string) =>
  request<OtpChallenge>('/businesses/auth/login', {
    method: 'POST',
    body: { email, password },
  });

export const businessVerifyOtp = (email: string, code: string) =>
  request<{ business: SafeBusiness; tokens: TokenPair }>('/businesses/auth/verify-otp', {
    method: 'POST',
    body: { email, code },
  });

export const businessResendOtp = (email: string) =>
  request<null>('/businesses/auth/resend-otp', { method: 'POST', body: { email } });

export const businessForgotPassword = (email: string) =>
  request<null>('/businesses/auth/forgot-password', { method: 'POST', body: { email } });

export const businessResetPassword = (data: {
  email: string;
  code: string;
  newPassword: string;
  confirmPassword: string;
}) => request<null>('/businesses/auth/reset-password', { method: 'POST', body: data });

export const businessRefresh = (refreshToken: string) =>
  request<TokenPair>('/businesses/auth/refresh', { method: 'POST', body: { refreshToken } });

export const businessLogout = (refreshToken: string) =>
  request<null>('/businesses/auth/logout', { method: 'POST', body: { refreshToken } });

export const businessChangePassword = (
  token: string,
  data: { currentPassword: string; newPassword: string; confirmPassword: string }
) =>
  request<null>('/businesses/auth/change-password', { method: 'POST', body: data, token });

export const getMyProfile = (token: string) =>
  request<SafeBusiness>('/businesses/me', { token });

export const listMyApiKeys = (token: string) =>
  request<SafeApiKey[]>('/businesses/me/api-keys', { token });

export const generateMyApiKey = (token: string) =>
  request<GenerateApiKeyResult>('/businesses/me/api-keys/generate', { method: 'POST', token });

export const revokeMyApiKey = (token: string, apiKeyId: string) =>
  request<null>(`/businesses/me/api-keys/${apiKeyId}/revoke`, { method: 'POST', token });

export const listMyIps = (token: string) => request<BusinessIp[]>('/businesses/me/ips', { token });

export const addMyIp = (token: string, data: { ip: string; label?: string }) =>
  request<BusinessIp>('/businesses/me/ips', { method: 'POST', body: data, token });

export const deleteMyIp = (token: string, ipId: string) =>
  request<null>(`/businesses/me/ips/${ipId}`, { method: 'DELETE', token });
