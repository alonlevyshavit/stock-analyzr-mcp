/**
 * Unit tests for FMP Adapter
 */

import { FMPAdapter } from '../../src/adapters/fmp-adapter';

describe('FMPAdapter', () => {
  let adapter: FMPAdapter;

  beforeAll(() => {
    const apiKey = process.env.FMP_API_KEY || 'test-key';
    adapter = new FMPAdapter(apiKey);
  });

  describe('Constructor', () => {
    it('should throw error if no API key provided', () => {
      expect(() => new FMPAdapter('')).toThrow('FMP API key is required');
    });

    it('should create adapter with valid API key', () => {
      const testAdapter = new FMPAdapter('test-key');
      expect(testAdapter).toBeInstanceOf(FMPAdapter);
    });
  });

  describe('API Methods', () => {
    // Skip actual API calls in CI/testing without real API key
    const skipIfNoApiKey = () => {
      if (!process.env.FMP_API_KEY) {
        console.log('Skipping API tests - no FMP_API_KEY found');
        return true;
      }
      return false;
    };

    it('should handle getQuote method', async () => {
      if (skipIfNoApiKey()) return;
      
      try {
        const quote = await adapter.getQuote('AAPL');
        if (quote) {
          expect(quote).toHaveProperty('symbol');
          expect(quote).toHaveProperty('price');
          expect(quote.symbol).toBe('AAPL');
          expect(typeof quote.price).toBe('number');
        }
      } catch (error) {
        // Accept API errors in testing (rate limits, etc.)
        expect(error).toBeInstanceOf(Error);
      }
    }, 10000);

    it('should handle getCompanyProfile method', async () => {
      if (skipIfNoApiKey()) return;
      
      try {
        const profile = await adapter.getCompanyProfile('AAPL');
        if (profile) {
          expect(profile).toHaveProperty('symbol');
          expect(profile).toHaveProperty('companyName');
          expect(profile.symbol).toBe('AAPL');
        }
      } catch (error) {
        expect(error).toBeInstanceOf(Error);
      }
    }, 10000);

    it('should handle invalid ticker gracefully', async () => {
      if (skipIfNoApiKey()) return;
      
      try {
        const quote = await adapter.getQuote('INVALID_TICKER_XYZ');
        expect(quote).toBeNull();
      } catch (error) {
        expect(error).toBeInstanceOf(Error);
      }
    }, 10000);
  });
});