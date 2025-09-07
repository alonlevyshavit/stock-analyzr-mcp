import dotenv from 'dotenv';

dotenv.config();

export const config = {
  fmp: {
    apiKey: process.env.FMP_API_KEY || '',
    baseUrl: 'https://financialmodelingprep.com/api/v3',
  },
  
  cache: {
    ttl: parseInt(process.env.CACHE_TTL || '300', 10),
    checkPeriod: parseInt(process.env.CACHE_CHECK_PERIOD || '60', 10),
    maxKeys: parseInt(process.env.CACHE_MAX_KEYS || '1000', 10),
  },
  
  rateLimit: {
    capacity: parseInt(process.env.RATE_LIMIT_CAPACITY || '100', 10),
    refillRate: parseInt(process.env.RATE_LIMIT_REFILL_RATE || '10', 10),
  },
  
  server: {
    logLevel: process.env.SERVER_LOG_LEVEL || 'info',
    nodeEnv: process.env.NODE_ENV || 'development',
  },
};

export function validateConfig(): void {
  const errors: string[] = [];
  
  if (!config.fmp.apiKey) {
    errors.push('FMP_API_KEY is required');
  }
  
  if (config.cache.ttl <= 0) {
    errors.push('CACHE_TTL must be positive');
  }
  
  if (config.rateLimit.capacity <= 0) {
    errors.push('RATE_LIMIT_CAPACITY must be positive');
  }
  
  if (errors.length > 0) {
    throw new Error(`Configuration errors:\n${errors.join('\n')}`);
  }
}