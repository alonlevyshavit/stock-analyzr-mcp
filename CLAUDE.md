# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a Stock Analysis MCP (Model Context Protocol) Server implementation planned for comprehensive financial analysis. The system is designed to provide computational tools for precise stock valuation combined with LLM-driven qualitative analysis.

## Development Status

**Current Status: Phase 2 - Essential Tools (60% Complete)**

The MCP server infrastructure is fully implemented and operational. Core financial data fetching with advanced period/limit controls is complete. Currently working on computational analysis tools.

## Planned Architecture

### Core Philosophy
- **Computational Tools**: Handle mathematical calculations (DCF, WACC, financial ratios) with perfect precision
- **LLM Analysis**: Handles qualitative analysis, business judgment, and semantic understanding
- **Clear Separation**: Math done by tools, interpretation done by AI, structure enforced by templates

### Key Components
1. **Company Data Fetcher** ✅ - Primary tool for comprehensive financial data retrieval (IMPLEMENTED)
   - Supports annual/quarterly period selection
   - Configurable data limits (1-20 periods)
   - All 8 financial data types supported
2. **DCF Calculator** 🚧 - Discounted cash flow analysis with sensitivity testing (IN PROGRESS)
3. **WACC Calculator** 📋 - Cost of capital calculations using CAPM (PLANNED)
4. **Financial Ratio Calculator** 📋 - Complex ratio computations (PLANNED)
5. **Relative Valuation Calculator** 📋 - Peer comparison analysis (PLANNED)
6. **Monte Carlo Simulator** 📋 - Probabilistic sensitivity analysis (PLANNED)

### Data Integration Layer
- **Adapter Pattern** ✅ - FMP adapter fully implemented (IMPLEMENTED)
- **Smart Caching** ✅ - NodeCache with intelligent TTL by data type (IMPLEMENTED)  
- **Rate Limiting** ✅ - Token bucket algorithm for API management (IMPLEMENTED)
- **Fallback Logic** 📋 - Automatic failover between data sources (PLANNED)

### Framework Selection Logic (Planned)
- **Growth Company Framework**: For high-growth companies (>15% revenue growth)
- **Mature Company DCF Framework**: For stable, profitable companies with predictable cash flows
- **Turnaround/Special Situation Framework**: For distressed or transitioning companies

## Technology Stack (Planned)

- **Framework**: Anthropic MCP SDK
- **Language**: TypeScript
- **Data Storage**: SQLite (caching), Redis (optional)
- **APIs**: Alpha Vantage (primary), Financial Modeling Prep, Yahoo Finance
- **Deployment**: Docker/Docker Compose
- **Testing**: Jest

## Project Structure (Planned)

```
stock-analysis-mcp/
├── src/
│   ├── server.ts                    # Main MCP server entry point
│   ├── tools/                       # Computational analysis tools
│   │   ├── company-data-fetcher.ts
│   │   └── computational/           # Math-focused tools
│   ├── adapters/                    # Data source adapters
│   ├── models/                      # TypeScript interfaces
│   ├── utils/                       # Cache, rate limiting, calculations
│   └── prompts/                     # System prompts and templates
├── config/                          # Environment configurations
├── tests/                           # Unit, integration, e2e tests
└── docs/                            # API and framework documentation
```

## Common Development Commands (Planned)

Since no package.json exists yet, these are the anticipated commands:

```bash
# Development
npm run dev          # Start development server
npm run build        # Build TypeScript to JavaScript
npm run test         # Run all tests
npm run test:unit    # Run unit tests only
npm run test:integration  # Run integration tests

# Linting and formatting
npm run lint         # ESLint checking
npm run lint:fix     # Auto-fix linting issues
npm run format       # Prettier formatting

# Docker deployment
docker-compose up -d # Start with Docker
docker-compose down  # Stop containers
```

## Implementation Phases

### Phase 1: Core Infrastructure ✅ (COMPLETED)
- ✅ MCP server setup and tool registry
- ✅ Data adapter pattern implementation (FMP)  
- ✅ Basic caching and rate limiting
- ✅ Enhanced data fetching with period/limit controls

### Phase 2: Essential Tools 🚧 (60% COMPLETE - CURRENT PHASE)
- 🚧 DCF, WACC, and ratio calculators (IN PROGRESS)
- 📋 Monte Carlo simulation (PLANNED)
- 📋 System prompts and framework instructions (PLANNED)
- 📋 Report templates (PLANNED)

### Phase 3: Extended Features 📋 (PLANNED)
- 📋 Multi-source data integration (Alpha Vantage, Yahoo Finance)
- ✅ Enhanced caching and error handling (COMPLETED)
- 📋 Docker deployment setup (PLANNED)
- ✅ Comprehensive testing (COMPLETED)

### Phase 4: Testing & Polish 📋 (PLANNED)
- 📋 End-to-end testing
- 📋 Performance optimization
- 📋 Production deployment
- 📋 Documentation completion

## Key Design Principles

1. **Mathematical Precision**: All calculations handled by dedicated tools
2. **LLM Judgment**: Qualitative analysis and business assessment by AI
3. **Structured Output**: Report templates ensure consistency
4. **Data Quality**: Comprehensive validation and quality assessment
5. **Fallback Resilience**: Multiple data sources with automatic failover
6. **Production Ready**: Monitoring, logging, and deployment considerations

## Getting Started

1. **Environment Setup**: Configure FMP_API_KEY in your Claude Desktop configuration
2. **Install Dependencies**: `npm install`
3. **Build Project**: `npm run build` 
4. **Start Server**: `npm start` (or `tsx run-server.ts`)
5. **Run Tests**: `npm test` to verify functionality

## Current Implementation Status

### ✅ Completed Features
- **MCP Server Infrastructure**: Full MCP protocol implementation with stdio transport
- **Financial Data Fetching**: Comprehensive data retrieval with 8 data types:
  - Company profiles, quotes, income statements, balance sheets, cash flows, ratios, key metrics
  - Annual/quarterly period selection
  - Configurable limits (1-20 periods)
- **Caching System**: Intelligent caching with TTL by data type
- **Rate Limiting**: Token bucket algorithm for API management
- **Error Handling**: Comprehensive error handling and logging
- **Testing**: Unit tests for cache and FMP adapter

### 🚧 In Progress  
- **DCF Calculator**: Discounted cash flow analysis tool

### 📋 Next Steps
- WACC Calculator, Financial Ratio Calculator, Monte Carlo Simulator
- System prompts and framework instructions
- Report templates

## Architecture Notes

- **Computational Precision**: All financial data fetching is deterministic and testable
- **LLM Integration**: Ready for qualitative analysis and framework application  
- **Production Ready**: Monitoring, logging, and error handling implemented
- **Extensible**: Clean architecture supports additional data providers and calculation tools