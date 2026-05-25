# API Module Documentation

## Overview
The `api.ts` module provides utilities for managing API requests with built-in caching and rate limiting.

## Core Components

### ApiCache Class
Manages in-memory caching of API responses with TTL support.

#### Methods
- `get(key: string)`: Retrieve cached data if not expired
- `set(key: string, data: unknown, duration?: number)`: Store data with optional custom duration
- `invalidate(key: string)`: Clear specific cache entry
- `clear()`: Clear all cached data

### Rate Limiting
Tracks per-API-key rate limits with both minute and daily constraints.

#### Limits
- Minute limit: Resets every 60 seconds
- Daily limit: Resets every 24 hours

## Usage Examples

### Fetching API Data
```typescript
const result = await fetchApiData(
  'https://api.example.com/data',
  true, // use cache
  apiKey // optional
);

if (result.error) {
  console.error(result.error);
} else {
  console.log(result.data);
}
```

### Testing Connection
```typescript
const { success, fields, error } = await testApiConnection(
  'https://api.example.com/test'
);

if (success) {
  console.log('Available fields:', Object.keys(fields));
}
```

### Value Formatting
```typescript
// Format as currency
formatValue(1234.56, 'currency'); // "₹1,234.56"

// Format as percentage
formatValue(0.95, 'percentage'); // "0.95%"

// Format as number
formatValue(1000000, 'number'); // "1,000,000"
```

## Configuration Constants

- `CACHE_DURATION`: 60 seconds (default cache time)
- `CACHE_MAX_AGE`: 5 minutes (maximum age for entries)
- `CACHE_CLEANUP_INTERVAL`: 10 minutes (cleanup frequency)
