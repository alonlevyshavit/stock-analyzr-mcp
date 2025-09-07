#!/usr/bin/env tsx
import { spawn } from 'child_process';
import dotenv from 'dotenv';

dotenv.config({ path: '../.env' });

interface TestCase {
  name: string;
  method: string;
  params: any;
  expectedSuccess: boolean;
  description: string;
}

const testCases: TestCase[] = [
  {
    name: "Test API Connection",
    method: "tools/call",
    params: { name: "test_api_connection", arguments: {} },
    expectedSuccess: true,
    description: "Should successfully test FMP API connection"
  },
  {
    name: "Fetch Apple Profile",
    method: "tools/call", 
    params: { 
      name: "fetch_company_data", 
      arguments: { ticker: "AAPL", dataTypes: ["profile"] }
    },
    expectedSuccess: true,
    description: "Should fetch Apple company profile"
  },
  {
    name: "Fetch Apple Quote",
    method: "tools/call",
    params: {
      name: "fetch_company_data",
      arguments: { ticker: "AAPL", dataTypes: ["quote"] }
    },
    expectedSuccess: true,
    description: "Should fetch Apple stock quote"
  },
  {
    name: "Fetch Multiple Data Types",
    method: "tools/call",
    params: {
      name: "fetch_company_data", 
      arguments: { 
        ticker: "MSFT", 
        dataTypes: ["profile", "quote", "income_statement", "balance_sheet"] 
      }
    },
    expectedSuccess: true,
    description: "Should fetch multiple data types for Microsoft"
  },
  {
    name: "Invalid Ticker",
    method: "tools/call",
    params: {
      name: "fetch_company_data",
      arguments: { ticker: "INVALID_TICKER_XYZ" }
    },
    expectedSuccess: false,
    description: "Should handle invalid ticker gracefully"
  },
  {
    name: "Missing Required Parameter", 
    method: "tools/call",
    params: {
      name: "fetch_company_data",
      arguments: { dataTypes: ["quote"] } // missing ticker
    },
    expectedSuccess: false,
    description: "Should reject request missing required ticker parameter"
  },
  {
    name: "Unknown Tool",
    method: "tools/call",
    params: {
      name: "nonexistent_tool",
      arguments: {}
    },
    expectedSuccess: false,
    description: "Should reject calls to nonexistent tools"
  }
];

async function runComprehensiveTest() {
  console.log('🚀 Running Comprehensive MCP Server Tests\n');
  console.log('=' .repeat(60));
  
  const server = spawn('tsx', ['../src/server.ts'], {
    stdio: ['pipe', 'pipe', 'pipe'],
    env: { ...process.env }
  });

  let serverReady = false;
  server.stderr.on('data', (data) => {
    const msg = data.toString();
    if (msg.includes('Stock Analysis MCP Server running')) {
      serverReady = true;
    }
  });

  // Wait for server to be ready
  while (!serverReady) {
    await new Promise(resolve => setTimeout(resolve, 100));
  }

  // Initialize server
  console.log('1. Initializing server...');
  const initMessage = {
    jsonrpc: "2.0",
    id: 1,
    method: "initialize",
    params: {
      protocolVersion: "2025-06-18",
      capabilities: {},
      clientInfo: { name: "test-client", version: "1.0.0" }
    }
  };
  
  server.stdin.write(JSON.stringify(initMessage) + '\n');
  await new Promise(resolve => setTimeout(resolve, 500));

  // List tools
  console.log('2. Listing available tools...');
  const listToolsMessage = {
    jsonrpc: "2.0",
    id: 2,
    method: "tools/list",
    params: {}
  };
  
  server.stdin.write(JSON.stringify(listToolsMessage) + '\n');
  await new Promise(resolve => setTimeout(resolve, 500));

  // Run test cases
  console.log('3. Running test cases...\n');
  
  let passed = 0;
  let failed = 0;
  
  for (let i = 0; i < testCases.length; i++) {
    const test = testCases[i];
    const id = i + 10; // Start IDs from 10
    
    console.log(`Test ${i + 1}: ${test.name}`);
    console.log(`Description: ${test.description}`);
    
    const message = {
      jsonrpc: "2.0",
      id,
      method: test.method,
      params: test.params
    };
    
    // Set up response listener
    let responseReceived = false;
    let testPassed = false;
    
    const responseHandler = (data: Buffer) => {
      const responses = data.toString().split('\n').filter(line => line.trim());
      
      for (const line of responses) {
        try {
          const response = JSON.parse(line);
          if (response.id === id) {
            responseReceived = true;
            
            const hasError = !!response.error;
            testPassed = test.expectedSuccess ? !hasError : hasError;
            
            if (testPassed) {
              console.log('  ✅ PASSED');
              passed++;
            } else {
              console.log('  ❌ FAILED');
              failed++;
              if (response.error) {
                console.log(`     Error: ${response.error.message || JSON.stringify(response.error)}`);
              }
            }
            
            // Log some response data for successful calls
            if (!hasError && response.result?.content?.[0]?.text) {
              const content = response.result.content[0].text;
              if (content.length > 200) {
                console.log(`     Response: ${content.substring(0, 200)}...`);
              } else {
                console.log(`     Response: ${content}`);
              }
            }
          }
        } catch (e) {
          // Ignore JSON parsing errors for partial messages
        }
      }
    };
    
    server.stdout.on('data', responseHandler);
    
    // Send request
    server.stdin.write(JSON.stringify(message) + '\n');
    
    // Wait for response with timeout
    const startTime = Date.now();
    while (!responseReceived && Date.now() - startTime < 5000) {
      await new Promise(resolve => setTimeout(resolve, 100));
    }
    
    server.stdout.removeListener('data', responseHandler);
    
    if (!responseReceived) {
      console.log('  ⏰ TIMEOUT - No response received');
      failed++;
    }
    
    console.log(); // Empty line between tests
  }
  
  // Summary
  console.log('=' .repeat(60));
  console.log(`📊 Test Results Summary:`);
  console.log(`  ✅ Passed: ${passed}`);
  console.log(`  ❌ Failed: ${failed}`);
  console.log(`  📈 Success Rate: ${((passed / (passed + failed)) * 100).toFixed(1)}%`);
  
  if (failed === 0) {
    console.log('\n🎉 All tests passed! MCP server is working correctly.');
  } else {
    console.log(`\n⚠️  ${failed} test(s) failed. Please review the issues above.`);
  }
  
  server.kill();
  process.exit(failed === 0 ? 0 : 1);
}

runComprehensiveTest().catch(console.error);