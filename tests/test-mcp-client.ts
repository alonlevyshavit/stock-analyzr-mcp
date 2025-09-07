#!/usr/bin/env tsx
import { Client } from '@modelcontextprotocol/sdk/client/index.js';
import { StdioClientTransport } from '@modelcontextprotocol/sdk/client/stdio.js';
import dotenv from 'dotenv';

// Load environment variables
dotenv.config({ path: '../.env' });

async function testMCPClient() {
  console.log('🚀 Testing MCP Server as Claude would...\n');

  const transport = new StdioClientTransport({
    command: 'tsx',
    args: ['../src/server.ts'],
    env: { ...process.env },
  });

  const client = new Client({
    name: 'test-client',
    version: '1.0.0',
  }, {
    capabilities: {},
  });

  try {
    console.log('Connecting to server...');
    await client.connect(transport);
    console.log('✅ Connected!\n');

    // List tools
    console.log('📋 Available tools:');
    const tools = await client.listTools();
    tools.tools.forEach(tool => {
      console.log(`  - ${tool.name}: ${tool.description}`);
    });
    console.log();

    // Test 1: Test API connection
    console.log('🔧 Test 1: Testing API connection...');
    try {
      const result = await client.callTool('test_api_connection', {});
      console.log(result.content[0].text);
    } catch (error: any) {
      console.error('❌ Error:', error.message);
    }
    console.log();

    // Test 2: Fetch Apple data
    console.log('🔧 Test 2: Fetching Apple (AAPL) data...');
    try {
      const result = await client.callTool('fetch_company_data', {
        ticker: 'AAPL',
        dataTypes: ['profile', 'quote']
      });
      
      const data = JSON.parse(result.content[0].text);
      
      if (data.profile) {
        console.log('Company Profile:');
        console.log(`  Name: ${data.profile.companyName}`);
        console.log(`  Sector: ${data.profile.sector}`);
        console.log(`  Market Cap: $${(data.profile.marketCap / 1e9).toFixed(2)}B`);
      }
      
      if (data.quote) {
        console.log('\nStock Quote:');
        console.log(`  Price: $${data.quote.price}`);
        console.log(`  Change: ${data.quote.change} (${data.quote.changesPercentage?.toFixed(2) || 'N/A'}%)`);
      }
    } catch (error: any) {
      console.error('❌ Error:', error.message);
    }
    console.log();

    // Test 3: Test with invalid ticker
    console.log('🔧 Test 3: Testing error handling (invalid ticker)...');
    try {
      await client.callTool('fetch_company_data', {
        ticker: 'INVALID_TICKER_XYZ',
        dataTypes: ['quote']
      });
    } catch (error: any) {
      console.log('✅ Error handled correctly:', error.message);
    }

    console.log('\n✅ All tests completed!');

  } catch (error: any) {
    console.error('❌ Connection error:', error.message);
  } finally {
    await client.close();
    process.exit(0);
  }
}

testMCPClient().catch(console.error);