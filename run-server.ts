#!/usr/bin/env tsx
import { spawn } from 'child_process';
import dotenv from 'dotenv';

// Load environment variables
dotenv.config();

async function runMCPServer() {
  console.log('🚀 Starting MCP Server for debugging...\n');

  // Check for API key
  const apiKey = process.env.FMP_API_KEY;
  if (!apiKey) {
    console.error('❌ FMP_API_KEY not found in .env file');
    process.exit(1);
  }

  console.log(`✅ FMP API Key found: ${apiKey.substring(0, 8)}...${apiKey.substring(apiKey.length - 4)}\n`);
  console.log('Starting server... Press Ctrl+C to stop.\n');
  console.log('=' .repeat(60));
  console.log('Server logs will appear below:');
  console.log('=' .repeat(60) + '\n');

  // Start the server process
  const serverProcess = spawn('tsx', ['src/server.ts'], {
    env: { ...process.env },
    stdio: 'inherit', // This will show all output directly
  });

  // Handle process termination
  process.on('SIGINT', () => {
    console.log('\n\nShutting down server...');
    serverProcess.kill('SIGINT');
    process.exit(0);
  });

  serverProcess.on('error', (error) => {
    console.error('Failed to start server:', error);
    process.exit(1);
  });

  serverProcess.on('exit', (code) => {
    console.log(`Server exited with code ${code}`);
    process.exit(code || 0);
  });
}

// Run the server
runMCPServer().catch(console.error);