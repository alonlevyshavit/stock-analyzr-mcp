#!/usr/bin/env tsx
import { spawn } from 'child_process';
import dotenv from 'dotenv';

dotenv.config({ path: '../.env' });

const server = spawn('tsx', ['../src/server.ts'], {
  stdio: ['pipe', 'pipe', 'pipe'],
  env: { ...process.env }
});

// Capture and log all output
server.stdout.on('data', (data) => {
  console.log('STDOUT:', data.toString());
});

server.stderr.on('data', (data) => {
  console.log('STDERR:', data.toString());
});

server.on('error', (error) => {
  console.error('Process error:', error);
});

// Send a proper initialization message
const initMessage = {
  jsonrpc: "2.0",
  id: 1,
  method: "initialize",
  params: {
    protocolVersion: "2025-06-18",
    capabilities: {},
    clientInfo: {
      name: "simple-test",
      version: "1.0.0"
    }
  }
};

console.log('Sending init message:', JSON.stringify(initMessage));
server.stdin.write(JSON.stringify(initMessage) + '\n');

// Wait for response then send list tools
setTimeout(() => {
  const listToolsMessage = {
    jsonrpc: "2.0",
    id: 2,
    method: "tools/list",
    params: {}
  };
  
  console.log('Sending list tools:', JSON.stringify(listToolsMessage));
  server.stdin.write(JSON.stringify(listToolsMessage) + '\n');
  
  // Test API connection after another delay
  setTimeout(() => {
    const testApiMessage = {
      jsonrpc: "2.0",
      id: 3,
      method: "tools/call",
      params: {
        name: "test_api_connection",
        arguments: {}
      }
    };
    
    console.log('Sending test API call:', JSON.stringify(testApiMessage));
    server.stdin.write(JSON.stringify(testApiMessage) + '\n');
    
    // Clean up after a delay
    setTimeout(() => {
      server.kill();
      process.exit(0);
    }, 3000);
  }, 1000);
}, 1000);