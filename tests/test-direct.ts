#!/usr/bin/env tsx
import dotenv from 'dotenv';
import { FMPAdapter } from '../src/adapters/fmp-adapter.js';

// Load environment variables
dotenv.config({ path: '../.env' });

async function testFMPDirectly() {
  console.log('🔧 Testing FMP API directly...\n');

  const apiKey = process.env.FMP_API_KEY || 'demo';
  console.log(`API Key: ${apiKey}\n`);

  try {
    const adapter = new FMPAdapter(apiKey);
    
    // Test 1: Get Apple Quote
    console.log('Test 1: Fetching Apple (AAPL) quote...');
    try {
      const quote = await adapter.getQuote('AAPL');
      if (quote) {
        console.log('✅ Quote retrieved successfully!');
        console.log(`  Price: $${quote.price}`);
        console.log(`  Change: ${quote.change} (${quote.changesPercentage?.toFixed(2) || 'N/A'}%)`);
        console.log(`  Volume: ${(quote.volume / 1e6).toFixed(2)}M`);
      } else {
        console.log('❌ No quote data returned');
      }
    } catch (error: any) {
      console.log(`❌ Failed: ${error.message}`);
    }
    console.log();

    // Test 2: Get Company Profile
    console.log('Test 2: Fetching Apple (AAPL) profile...');
    try {
      const profile = await adapter.getCompanyProfile('AAPL');
      if (profile) {
        console.log('✅ Profile retrieved successfully!');
        console.log(`  Company: ${profile.companyName}`);
        console.log(`  Sector: ${profile.sector}`);
        console.log(`  Industry: ${profile.industry}`);
        console.log(`  Market Cap: $${(profile.marketCap / 1e9).toFixed(2)}B`);
      } else {
        console.log('❌ No profile data returned');
      }
    } catch (error: any) {
      console.log(`❌ Failed: ${error.message}`);
    }
    console.log();

    // Test 3: Test Connection
    console.log('Test 3: Testing API connection...');
    try {
      const isConnected = await adapter.testConnection();
      if (isConnected) {
        console.log('✅ API connection successful!');
      } else {
        console.log('❌ API connection failed');
      }
    } catch (error: any) {
      console.log(`❌ Failed: ${error.message}`);
    }

  } catch (error: any) {
    console.error('❌ Error initializing adapter:', error.message);
  }
}

// Run the test
testFMPDirectly().catch(console.error);