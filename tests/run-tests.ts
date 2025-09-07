#!/usr/bin/env tsx
/**
 * Test Runner for Stock Analysis MCP Server
 * 
 * This script runs all available tests for the MCP server to ensure
 * everything is working correctly.
 */

import { spawn } from 'child_process';
import { resolve } from 'path';
import dotenv from 'dotenv';

// Load environment variables
dotenv.config({ path: require('path').resolve(__dirname, '../.env') });

interface TestSuite {
  name: string;
  file: string;
  description: string;
  timeout: number;
}

const testSuites: TestSuite[] = [
  {
    name: "Direct API Test",
    file: "test-direct.ts", 
    description: "Tests FMP API directly without MCP layer",
    timeout: 10000
  },
  {
    name: "Simple MCP Test",
    file: "simple-test.ts",
    description: "Basic MCP server communication test", 
    timeout: 8000
  },
  {
    name: "Comprehensive MCP Test", 
    file: "comprehensive-test.ts",
    description: "Full test suite including error cases",
    timeout: 30000
  }
];

async function runTestSuite(suite: TestSuite): Promise<boolean> {
  console.log(`\n${'='.repeat(60)}`);
  console.log(`🧪 Running: ${suite.name}`);
  console.log(`📝 ${suite.description}`);
  console.log(`${'='.repeat(60)}\n`);

  return new Promise((resolve) => {
    const testProcess = spawn('tsx', [suite.file], {
      cwd: __dirname,
      stdio: 'inherit',
      env: { ...process.env }
    });

    const timeout = setTimeout(() => {
      console.log(`\n⏰ Test suite timed out after ${suite.timeout}ms`);
      testProcess.kill();
      resolve(false);
    }, suite.timeout);

    testProcess.on('exit', (code) => {
      clearTimeout(timeout);
      const success = code === 0;
      
      if (success) {
        console.log(`\n✅ ${suite.name} - PASSED`);
      } else {
        console.log(`\n❌ ${suite.name} - FAILED (exit code: ${code})`);
      }
      
      resolve(success);
    });

    testProcess.on('error', (error) => {
      clearTimeout(timeout);
      console.error(`\n💥 ${suite.name} - ERROR:`, error.message);
      resolve(false);
    });
  });
}

async function runAllTests() {
  console.log('🚀 Stock Analysis MCP Server - Test Suite');
  console.log(`📅 ${new Date().toISOString()}\n`);

  // Check prerequisites
  const apiKey = process.env.FMP_API_KEY;
  if (!apiKey) {
    console.error('❌ FMP_API_KEY not found in environment variables');
    console.log('\nPlease add your FMP API key to .env file:');
    console.log('FMP_API_KEY=your_api_key_here\n');
    process.exit(1);
  }

  console.log(`✅ Environment: API key configured (${apiKey.substring(0, 8)}...)`);
  console.log(`📁 Test directory: ${__dirname}`);
  console.log(`🏃 Running ${testSuites.length} test suites...\n`);

  const results: Array<{ suite: TestSuite; passed: boolean }> = [];

  // Run each test suite
  for (const suite of testSuites) {
    const passed = await runTestSuite(suite);
    results.push({ suite, passed });
    
    // Brief pause between test suites
    if (suite !== testSuites[testSuites.length - 1]) {
      await new Promise(resolve => setTimeout(resolve, 1000));
    }
  }

  // Summary
  console.log(`\n${'='.repeat(60)}`);
  console.log('📊 TEST RESULTS SUMMARY');
  console.log(`${'='.repeat(60)}`);

  const passed = results.filter(r => r.passed).length;
  const failed = results.filter(r => !r.passed).length;

  results.forEach(({ suite, passed }) => {
    const status = passed ? '✅ PASSED' : '❌ FAILED';
    console.log(`  ${status} - ${suite.name}`);
  });

  console.log(`\n📈 Results: ${passed}/${results.length} test suites passed`);
  console.log(`🎯 Success Rate: ${((passed / results.length) * 100).toFixed(1)}%`);

  if (failed === 0) {
    console.log('\n🎉 All tests passed! The MCP server is working correctly.');
    process.exit(0);
  } else {
    console.log(`\n⚠️  ${failed} test suite(s) failed. Please review the issues above.`);
    process.exit(1);
  }
}

// Run all tests
runAllTests().catch((error) => {
  console.error('💥 Test runner failed:', error);
  process.exit(1);
});