#!/usr/bin/env tsx
import { Client } from '@modelcontextprotocol/sdk/client/index.js';
import { StdioClientTransport } from '@modelcontextprotocol/sdk/client/stdio.js';
import { spawn } from 'child_process';
import dotenv from 'dotenv';

// Load environment variables
dotenv.config();

async function testMCPServer() {
  console.log('🚀 Starting MCP Server Test...\n');

  // Check for API key
  const apiKey = process.env.FMP_API_KEY;
  if (!apiKey) {
    console.error('❌ FMP_API_KEY not found in .env file');
    console.log('Please add your API key to .env file:');
    console.log('FMP_API_KEY=your_api_key_here\n');
    process.exit(1);
  }

  console.log(`✅ FMP API Key found: ${apiKey.substring(0, 4)}...${apiKey.substring(apiKey.length - 4)}\n`);

  // Start the server process
  const serverProcess = spawn('tsx', ['src/server.ts'], {
    env: { ...process.env },
    stdio: ['pipe', 'pipe', 'pipe'],
  });

  // Capture server stderr (debug output)
  serverProcess.stderr.on('data', (data) => {
    console.log(`[Server]: ${data.toString().trim()}`);
  });

  // Create client transport
  const transport = new StdioClientTransport({
    command: 'tsx',
    args: ['src/server.ts'],
    env: { ...process.env },
  });

  // Create MCP client
  const client = new Client({
    name: 'test-client',
    version: '1.0.0',
  }, {
    capabilities: {},
  });

  try {
    // Connect to server
    await client.connect(transport);
    console.log('✅ Connected to MCP server\n');

    // List available tools
    const tools = await client.listTools();
    console.log('📋 Available tools:');
    tools.tools.forEach(tool => {
      console.log(`  - ${tool.name}: ${tool.description}`);
    });
    console.log();

    // Test 1: Test API connection
    console.log('🔧 Test 1: Testing API connection...');
    try {
      const testResult = await client.callTool('test_api_connection', {});
      console.log(testResult.content[0].text);
    } catch (error) {
      console.error('❌ Test failed:', error);
    }
    console.log();

    // Test 2: Fetch Apple stock data
    console.log('🔧 Test 2: Fetching Apple (AAPL) stock data...');
    try {
      const result = await client.callTool('fetch_company_data', {
        ticker: 'AAPL',
        dataTypes: ['profile', 'quote'],
      });
      
      const data = JSON.parse(result.content[0].text);
      
      if (data.profile) {
        console.log('Company Profile:');
        console.log(`  Name: ${data.profile.companyName}`);
        console.log(`  Sector: ${data.profile.sector}`);
        console.log(`  Industry: ${data.profile.industry}`);
        console.log(`  Market Cap: $${(data.profile.marketCap / 1e9).toFixed(2)}B`);
      }
      
      if (data.quote) {
        console.log('\nStock Quote:');
        console.log(`  Price: $${data.quote.price}`);
        console.log(`  Change: ${data.quote.change} (${data.quote.changesPercentage}%)`);
        console.log(`  Volume: ${(data.quote.volume / 1e6).toFixed(2)}M`);
      }
    } catch (error) {
      console.error('❌ Failed to fetch data:', error);
    }
    console.log();

    // Test 3: Fetch financial statements
    console.log('🔧 Test 3: Fetching Microsoft (MSFT) financial statements...');
    try {
      const result = await client.callTool('fetch_company_data', {
        ticker: 'MSFT',
        dataTypes: ['income_statement', 'balance_sheet'],
      });
      
      const data = JSON.parse(result.content[0].text);
      
      if (data.income_statement && data.income_statement.length > 0) {
        const latest = data.income_statement[0];
        console.log('Latest Income Statement:');
        console.log(`  Period: ${latest.date}`);
        console.log(`  Revenue: $${(latest.revenue / 1e9).toFixed(2)}B`);
        console.log(`  Net Income: $${(latest.netIncome / 1e9).toFixed(2)}B`);
      }
      
      if (data.balance_sheet && data.balance_sheet.length > 0) {
        const latest = data.balance_sheet[0];
        console.log('\nLatest Balance Sheet:');
        console.log(`  Total Assets: $${(latest.totalAssets / 1e9).toFixed(2)}B`);
        console.log(`  Total Debt: $${(latest.totalDebt / 1e9).toFixed(2)}B`);
        console.log(`  Cash: $${(latest.cashAndCashEquivalents / 1e9).toFixed(2)}B`);
      }
    } catch (error) {
      console.error('❌ Failed to fetch financial statements:', error);
    }

    console.log('\n✅ All tests completed!');

  } catch (error) {
    console.error('❌ Error:', error);
  } finally {
    // Clean up
    await client.close();
    serverProcess.kill();
    process.exit(0);
  }
}

// Run the test
testMCPServer().catch(console.error);