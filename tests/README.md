# Stock Analysis MCP Server - Test Suite

This directory contains all tests for the Stock Analysis MCP Server.

## Test Structure

```
tests/
├── README.md                    # This file
├── run-tests.ts                 # Main test runner for integration tests
├── unit/                        # Unit tests (Jest)
│   ├── fmp-adapter.test.ts     # Tests for FMP API adapter
│   └── cache.test.ts           # Tests for cache manager
├── test-direct.ts              # Direct FMP API testing
├── simple-test.ts              # Basic MCP server communication
├── comprehensive-test.ts       # Full MCP server test suite
└── test-mcp-client.ts         # MCP client integration test
```

## Test Types

### 1. Unit Tests (`unit/`)
- **Framework**: Jest with TypeScript
- **Purpose**: Test individual components in isolation
- **Coverage**: FMP Adapter, Cache Manager, Rate Limiter, etc.
- **Run with**: `npm run test:unit`

### 2. Integration Tests
- **Framework**: Custom TypeScript test runners
- **Purpose**: Test MCP server end-to-end functionality
- **Coverage**: Full MCP protocol communication, API integration
- **Run with**: `npm run test:integration`

### 3. Direct API Tests
- **Purpose**: Test FMP API connectivity without MCP layer
- **Use case**: Debugging API issues, validating credentials
- **Run with**: `npm run test:api`

## Available Test Commands

| Command | Description |
|---------|-------------|
| `npm test` | Run Jest unit tests |
| `npm run test:unit` | Run only unit tests |
| `npm run test:integration` | Run integration test suite |
| `npm run test:api` | Test FMP API directly |
| `npm run test:mcp` | Simple MCP server test |
| `npm run test:comprehensive` | Full MCP test suite |
| `npm run test:all` | Run both unit and integration tests |
| `npm run test:coverage` | Generate test coverage report |
| `npm run test:watch` | Run tests in watch mode |

## Prerequisites

### Required Environment Variables
```bash
# .env file
FMP_API_KEY=your_fmp_api_key_here
```

Get your free API key from [Financial Modeling Prep](https://site.financialmodelingprep.com/developer/docs).

### Dependencies
All test dependencies are included in the main package.json:
- `jest` - Unit testing framework
- `ts-jest` - TypeScript support for Jest
- `@types/jest` - TypeScript definitions
- `tsx` - TypeScript execution for integration tests

## Running Tests

### Quick Start
```bash
# Run all tests
npm run test:all

# Run just the integration tests (most comprehensive)
npm run test:integration

# Run with API key validation
npm run test:api
```

### Individual Test Files
```bash
# Test FMP API directly
tsx tests/test-direct.ts

# Basic MCP server test
tsx tests/simple-test.ts

# Comprehensive MCP test suite
tsx tests/comprehensive-test.ts
```

## Test Categories

### 1. API Connectivity Tests
- Valid API key verification
- Rate limiting behavior
- Error handling (403, 404, 429 errors)
- Data format validation

### 2. MCP Protocol Tests
- Server initialization
- Tool discovery
- Tool execution
- Error propagation
- JSON-RPC compliance

### 3. Data Integration Tests
- Company profile fetching
- Stock quote retrieval
- Financial statements
- Multiple data type requests
- Invalid ticker handling

### 4. Cache & Performance Tests
- Cache hit/miss behavior
- TTL expiration
- Memory usage
- Response times

## Expected Test Results

### Successful Run
```
✅ All tests passed! The MCP server is working correctly.
📈 Results: 3/3 test suites passed
🎯 Success Rate: 100.0%
```

### Common Issues

#### API Key Problems
```
❌ FMP_API_KEY not found in environment variables
```
**Solution**: Add your API key to `.env` file

#### Rate Limiting
```
❌ Rate limit exceeded. Please try again later.
```
**Solution**: Wait a moment and retry, or upgrade FMP plan

#### Network Issues
```
❌ API connection failed
```
**Solution**: Check internet connection and FMP service status

## Continuous Integration

The test suite is designed to work in CI environments:
- Tests can run without a real API key (unit tests only)
- Integration tests are skipped if no API key is found
- Exit codes properly indicate success/failure

## Coverage Reports

Generate coverage reports with:
```bash
npm run test:coverage
```

Reports are generated in the `coverage/` directory:
- `coverage/lcov-report/index.html` - HTML report
- `coverage/lcov.info` - LCOV format for CI tools

## Debugging Tests

### Verbose Output
```bash
# Run with detailed output
npm run test:integration -- --verbose

# Run Jest with verbose output
npm run test:unit -- --verbose
```

### Individual Test Debugging
```bash
# Run specific test file with tsx for detailed output
tsx tests/simple-test.ts
```

### Server Logs
The test runners show server logs and errors, including:
- Zod validation errors
- API response errors
- Cache operations
- Rate limiting status

## Writing New Tests

### Unit Tests
Add new unit tests in `tests/unit/`:
```typescript
// tests/unit/my-component.test.ts
import { MyComponent } from '../../src/my-component';

describe('MyComponent', () => {
  it('should do something', () => {
    expect(true).toBe(true);
  });
});
```

### Integration Tests
Add test cases to `tests/comprehensive-test.ts` or create new test files following the pattern in existing files.

## Support

If tests are failing:
1. Check your FMP API key is valid
2. Verify your internet connection
3. Check FMP service status
4. Review error messages in test output
5. Try running `npm run test:api` to isolate API issues