import axios from 'axios';
import { apiConfig } from '@/data/config';

// Per-mode value: .env.development points at localhost, .env.production at the public host.
const client = axios.create({
  baseURL: apiConfig.baseUrl,
  headers: { 'Content-Type': 'application/json' },
});

export class ApiError extends Error {
  statusCode: number;

  constructor(message: string, statusCode: number) {
    super(message);
    this.name = 'ApiError';
    this.statusCode = statusCode;
  }
}

interface RequestOptions {
  method?: 'GET' | 'POST' | 'PATCH' | 'DELETE';
  body?: unknown;
  token?: string | null;
}

interface ApiEnvelope<T> {
  success: boolean;
  message: string;
  data?: T;
  error?: string;
}

export async function request<T>(path: string, options: RequestOptions = {}): Promise<T> {
  const { method = 'GET', body, token } = options;

  try {
    const response = await client.request<ApiEnvelope<T>>({
      url: path,
      method,
      data: body,
      headers: token ? { Authorization: `Bearer ${token}` } : undefined,
    });

    if (!response.data.success) {
      throw new ApiError(response.data.message, response.status);
    }

    return response.data.data as T;
  } catch (error) {
    if (error instanceof ApiError) {
      throw error;
    }
    if (axios.isAxiosError<ApiEnvelope<T>>(error)) {
      const message = error.response?.data?.message ?? error.message;
      const statusCode = error.response?.status ?? 0;
      throw new ApiError(message, statusCode);
    }
    throw new ApiError('Unable to reach the server. Please check your connection.', 0);
  }
}
