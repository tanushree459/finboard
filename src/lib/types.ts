/**
 * Exported types and interfaces for the API module
 */

export interface CacheEntry {
  data: unknown;
  timestamp: number;
  expiresAt: number;
}

export interface ApiKeyConfig {
  id: string;
  key: string;
  rateLimit?: number; // requests per minute
  dailyLimit?: number; // requests per day
  provider?: string;
}

export interface ApiResponse<T = unknown> {
  data: T | null;
  error?: string;
  timestamp?: number;
  cached?: boolean;
}

export interface RateLimitInfo {
  allowed: boolean;
  message?: string;
  retryAfter?: number;
}

export interface FlattenedField {
  path: string;
  value: unknown;
  type: string;
}

export interface ApiConnectionTest {
  success: boolean;
  fields?: Record<string, FlattenedField>;
  error?: string;
}

export type ValueFormat = 'currency' | 'percentage' | 'number' | 'text';

export interface FormattedValue {
  formatted: string;
  original: unknown;
  format: ValueFormat;
}
