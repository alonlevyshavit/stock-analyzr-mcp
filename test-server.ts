#!/usr/bin/env tsx

import { spawn } from 'child_process';
import * as readline from 'readline';

async function testServer() {
  console.log('Starting Stock Analysis MCP Server test...\n');

  // Check if API key is set
  if (!process.env.FMP_API_KEY) {
    console.error('❌ Error: FMP_API_KEY environment variable is not set');
    console.log('\nPlease set your FMP API key:');
    console.log('  export FMP_API_KEY=your_api_key_here');
    console.log('\nYou can get a free API key from: https://financialmodelingprep.com/developer');
    process.exit(1);
  }

  console.log('✅ FMP API key found');
  console.log('Starting server...\n');

  // Start the server
  const server = spawn('tsx', ['src/server.ts'], {
    stdio: ['pipe', 'pipe', 'inherit'],
    env: { ...process.env },
  });

  const rl = readline.createInterface({
    input: server.stdout,
    output: process.stdout,
    terminal: false,
  });

  // Send initialization request
  const initRequest = {
    jsonrpc: '2.0',
    id: 1,
    method: 'initialize',
    params: {
      protocolVersion: '2024-11-05',
      capabilities: {},
      clientInfo: {
        name: 'test-client',
        version: '1.0.0',
      },
    },
  };

  server.stdin.write(JSON.stringify(initRequest) + '\n');

  // Wait for initialization response
  await new Promise((resolve) => {
    rl.once('line', (line) => {
      try {
        const response = JSON.parse(line);
        console.log('📥 Initialization response:', JSON.stringify(response, null, 2));
        resolve(response);
      } catch (error) {
        console.error('Error parsing response:', error);
      }
    });
  });

  // List available tools
  const listToolsRequest = {
    jsonrpc: '2.0',
    id: 2,
    method: 'tools/list',
    params: {},
  };

  console.log('\n📤 Listing available tools...');
  server.stdin.write(JSON.stringify(listToolsRequest) + '\n');

  await new Promise((resolve) => {
    rl.once('line', (line) => {
      try {
        const response = JSON.parse(line);
        console.log('📥 Available tools:', JSON.stringify(response.result?.tools, null, 2));
        resolve(response);
      } catch (error) {
        console.error('Error parsing response:', error);
      }
    });
  });

  // Test fetching company data
  const fetchDataRequest = {
    jsonrpc: '2.0',
    id: 3,
    method: 'tools/call',
    params: {
      name: 'fetch_company_data',
      arguments: {
        ticker: 'AAPL',
        dataTypes: ['profile', 'quote'],
      },
    },
  };

  console.log('\n📤 Fetching Apple (AAPL) company data...');
  server.stdin.write(JSON.stringify(fetchDataRequest) + '\n');

  await new Promise((resolve) => {
    rl.once('line', (line) => {
      try {
        const response = JSON.parse(line);
        if (response.error) {
          console.error('❌ Error:', response.error);
        } else {
          console.log('✅ Successfully fetched company data!');
          const content = response.result?.content?.[0]?.text;
          if (content) {
            const data = JSON.parse(content);
            console.log('\n📊 Company Profile:');
            if (data.profile) {
              console.log(`  Name: ${data.profile.companyName}`);
              console.log(`  Sector: ${data.profile.sector}`);
              console.log(`  Industry: ${data.profile.industry}`);
              console.log(`  Market Cap: $${(data.profile.marketCap / 1e9).toFixed(2)}B`);
            }
            if (data.quote) {
              console.log('\n💹 Current Quote:');
              console.log(`  Price: $${data.quote.price}`);
              console.log(`  Change: ${data.quote.change} (${data.quote.changesPercentage}%)`);
              console.log(`  Volume: ${(data.quote.volume / 1e6).toFixed(2)}M`);
            }
          }
        }
        resolve(response);
      } catch (error) {
        console.error('Error parsing response:', error);
      }
    });
  });

  console.log('\n✅ Test completed successfully!');
  
  // Clean shutdown
  server.kill();
  process.exit(0);
}

// Run the test
testServer().catch((error) => {
  console.error('Test failed:', error);
  process.exit(1);
});