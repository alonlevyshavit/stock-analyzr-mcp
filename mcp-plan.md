# Stock Analysis MCP Server - Complete Implementation Plan

## Table of Contents

### 1. [Executive Summary](#1-executive-summary)

- 1.1 [Project Overview](#11-project-overview)
- 1.2 [Key Features](#12-key-features)
- 1.3 [Technology Stack](#13-technology-stack)

### 2. [Architecture Design](#2-architecture-design)

- 2.1 [System Architecture Overview](#21-system-architecture-overview)
- 2.2 [Component Breakdown](#22-component-breakdown)
- 2.3 [Data Flow Diagram](#23-data-flow-diagram)

### 3. [Core Components](#3-core-components)

- 3.1 [Company Data Fetcher](#31-company-data-fetcher-primary-tool)
  - 3.1.1 [Purpose and Function](#311-purpose-and-function)
  - 3.1.2 [Data Retrieved](#312-data-retrieved)
  - 3.1.3 [Implementation Details](#313-implementation-details)
- 3.2 [Computational Tools](#32-computational-tools)
  - 3.2.1 [DCF Calculator](#321-dcf-calculator)
  - 3.2.2 [WACC Calculator](#322-wacc-calculator)
  - 3.2.3 [Financial Ratio Calculator](#323-financial-ratio-calculator)
  - 3.2.4 [Relative Valuation Calculator](#324-relative-valuation-calculator)
  - 3.2.5 [Monte Carlo Simulator](#325-monte-carlo-simulator)

### 4. [LLM Analysis Framework](#4-llm-analysis-framework)

- 4.1 [Framework Selection Logic](#41-framework-selection-logic)
- 4.2 [Growth Company Framework](#42-growth-company-framework)
- 4.3 [Mature Company DCF Framework](#43-mature-company-dcf-framework)
- 4.4 [Turnaround/Special Situation Framework](#44-turnaroundspecial-situation-framework)
- 4.5 [Report Templates](#45-report-templates)

### 5. [Data Integration Layer](#5-data-integration-layer)

- 5.1 [Adapter Pattern Design](#51-adapter-pattern-design)
- 5.2 [API Selection and Comparison](#52-api-selection-and-comparison)
- 5.3 [Data Normalization](#53-data-normalization)
- 5.4 [Caching Strategy](#54-caching-strategy)

### 6. [Implementation Details](#6-implementation-details)

- 6.1 [Project Structure](#61-project-structure)
- 6.2 [MCP Server Setup](#62-mcp-server-setup)
- 6.3 [Tool Implementation Examples](#63-tool-implementation-examples)
  - 6.3.1 [Company Data Fetcher Implementation](#631-company-data-fetcher-implementation)
  - 6.3.2 [DCF Calculator Implementation](#632-dcf-calculator-implementation)
  - 6.3.3 [WACC Calculator Implementation](#633-wacc-calculator-implementation)
- 6.4 [Data Adapter Implementation](#64-data-adapter-implementation)
  - 6.4.1 [Base Interface](#641-base-interface)
  - 6.4.2 [Alpha Vantage Adapter](#642-alpha-vantage-adapter)
  - 6.4.3 [Yahoo Finance Adapter](#643-yahoo-finance-adapter)
- 6.5 [Utility Functions](#65-utility-functions)

### 7. [System Prompts and AI Guidance](#7-system-prompts-and-ai-guidance)

- 7.1 [Core System Prompt](#71-core-system-prompt)
- 7.2 [Framework Instructions](#72-framework-instructions)
- 7.3 [Report Templates](#73-report-templates)
- 7.4 [Analysis Guidelines](#74-analysis-guidelines)

### 8. [Configuration and Deployment](#8-configuration-and-deployment)

- 8.1 [Configuration Management](#81-configuration-management)
- 8.2 [Environment Setup](#82-environment-setup)
- 8.3 [Docker Deployment](#83-docker-deployment)
- 8.4 [Production Considerations](#84-production-considerations)

### 9. [Testing Strategy](#9-testing-strategy)

- 9.1 [Unit Testing](#91-unit-testing)
- 9.2 [Integration Testing](#92-integration-testing)
- 9.3 [End-to-End Testing](#93-end-to-end-testing)

### 10. [Development Roadmap](#10-development-roadmap)

- 10.1 [Phase 1: Core Infrastructure (Weeks 1-2)](#101-phase-1-core-infrastructure-weeks-1-2)
- 10.2 [Phase 2: Essential Tools (Weeks 3-4)](#102-phase-2-essential-tools-weeks-3-4)
- 10.3 [Phase 3: Extended Features (Weeks 5-6)](#103-phase-3-extended-features-weeks-5-6)
- 10.4 [Phase 4: Testing & Polish (Weeks 7-8)](#104-phase-4-testing--polish-weeks-7-8)

### 11. [Future Enhancements](#11-future-enhancements)

- 11.1 [Additional Computational Tools](#111-additional-computational-tools)
- 11.2 [Alternative Data Sources](#112-alternative-data-sources)
- 11.3 [Advanced Features](#113-advanced-features)

### 12. [Architecture Benefits & Summary](#12-architecture-benefits--summary)

-----

## 1. Executive Summary

### 1.1 Project Overview

The Stock Analysis MCP Server provides a clean architecture that separates computational precision from analytical intelligence. This design leverages the strengths of both approaches:

- **Computational Tools**: Handle all mathematical calculations (DCF, WACC, financial ratios) with perfect precision and consistency
- **LLM Analysis**: Handles all qualitative analysis, semantic understanding, and business judgment using structured report templates
- **Clear Separation**: Math is done by tools, interpretation is done by AI, structure is enforced by templates

**Core Architecture Philosophy**:

- Mathematical calculations are implemented as MCP tools for consistency and auditability
- All qualitative analysis (competitive dynamics, management assessment, scenario building) is performed by the LLM
- Report templates ensure structured, comparable output without constraining analytical flexibility
- LLM orchestrates tools and applies judgment to produce comprehensive investment analysis

**Workflow Overview**:

1. **Data Collection**: LLM calls `fetch_company_data` to gather comprehensive financial information
1. **Framework Selection**: LLM analyzes company characteristics and selects appropriate analytical framework
1. **Computational Analysis**: LLM uses calculation tools (DCF, WACC, ratios) for precise mathematics
1. **Qualitative Analysis**: LLM applies business judgment, reads textual sources, assesses competitive dynamics
1. **Structured Output**: LLM follows framework-specific report template to ensure consistent, auditable analysis

### 1.2 Key Features

- **Pure Computational Tools**: DCF calculator, WACC calculator, ratio analysis, and Monte Carlo simulation ensure mathematical accuracy
- **LLM-Driven Analysis**: AI handles all qualitative assessment, semantic understanding, and business judgment
- **Structured Report Templates**: Framework-specific templates ensure consistent output format while preserving analytical flexibility
- **Framework Selection**: LLM chooses appropriate analytical approach based on company characteristics
- **Data Integrity**: Comprehensive data fetching with quality checks and validation
- **Smart Caching**: Reduces API calls and improves response times
- **Semantic Understanding**: LLM can read and interpret textual sources, management commentary, and business dynamics

**Example Analysis Flow**:

```
1. User: "Analyze Tesla stock"
2. LLM: Calls fetch_company_data("TSLA")
3. LLM: Analyzes data - sees 25% revenue growth, transitioning to profitability
4. LLM: Selects Growth Company Framework
5. LLM: Calls calculate_dcf() for intrinsic value
6. LLM: Applies qualitative judgment for business quality scoring
7. LLM: Follows Growth Framework report template
8. LLM: Delivers structured investment recommendation
```

### 1.3 Technology Stack

- **Framework**: Anthropic MCP SDK
- **Language**: TypeScript
- **Data Storage**: SQLite (for caching)
- **APIs**: Alpha Vantage (primary), Financial Modeling Prep, Yahoo Finance
- **Deployment**: Docker/Docker Compose
- **Testing**: Jest for unit/integration tests

-----

## 2. Architecture Design

### 2.1 System Architecture Overview

```
┌─────────────────────────────────────────────────────────────┐
│                    MCP Server Core                          │
├─────────────────────────────────────────────────────────────┤
│  Request Handler │ Tool Registry │ Response Formatter       │
└──────────┬──────────────┬──────────────┬───────────────────┘
           │              │              │
           ▼              ▼              ▼
┌─────────────────────────────────────────────────────────────┐
│                 Computational Tools                         │
├─────────────────────────────────────────────────────────────┤
│ Data Fetcher │ DCF Calculator │ WACC Calculator │ Ratios   │
│              │ Monte Carlo    │ Peer Analysis   │ Simulator │
└──────────┬──────────────┬──────────────┬───────────────────┘
           │              │              │
           ▼              ▼              ▼
┌─────────────────────────────────────────────────────────────┐
│                 Data Adapter Layer                          │
├─────────────────────────────────────────────────────────────┤
│   Adapter Interface │ Adapter Factory │ Cache Manager      │
└──────────┬──────────────┬──────────────┬───────────────────┘
           │              │              │
           ▼              ▼              ▼
┌─────────────────────────────────────────────────────────────┐
│              External Data Sources                          │
├─────────────────────────────────────────────────────────────┤
│ Alpha Vantage API │ FMP API │ Yahoo Finance │ Future APIs  │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│                    LLM Analysis Layer                       │
├─────────────────────────────────────────────────────────────┤
│ • Framework Selection Logic                                 │
│ • Qualitative Business Analysis                             │
│ • Semantic Understanding & Interpretation                   │  
│ • Report Template Application                               │
│ • Investment Recommendation Synthesis                       │
└─────────────────────────────────────────────────────────────┘
```

### 2.2 Component Breakdown

#### MCP Server Core

- **Request Handler**: Processes incoming tool requests from AI assistants
- **Tool Registry**: Manages available computational tools and their metadata
- **Response Formatter**: Standardizes tool output format for consistency

#### Computational Tools Layer

- **Data Fetcher**: Comprehensive company data retrieval and normalization
- **Mathematical Tools**: DCF, WACC, ratio calculations, Monte Carlo simulations
- **No Qualitative Tools**: All business judgment and interpretation handled by LLM

#### LLM Analysis Layer (System Prompt)

- **Framework Selection**: Instructions for choosing appropriate analytical approach
- **Qualitative Analysis**: Guidelines for business assessment and competitive analysis
- **Report Templates**: Structured output formats for each framework
- **Integration Logic**: Instructions for combining computational results with qualitative insights

#### Data Adapter Layer

- **Adapter Interface**: Common contract for all data sources
- **Adapter Factory**: Creates appropriate adapter based on configuration
- **Cache Manager**: Reduces API calls and improves performance

### 2.3 Data Flow Diagram

```
1. User Request: "Analyze XYZ stock"
   └─> LLM receives request
       └─> LLM calls fetch_company_data("XYZ")
           ├─> Tool checks cache for existing data
           ├─> If miss: Request from Data Adapter
           │   └─> Adapter selects best available API
           │       └─> Fetch and normalize data
           │           └─> Store in cache
           └─> Return comprehensive data package to LLM
               └─> LLM analyzes company characteristics
                   └─> LLM selects appropriate framework (Growth/DCF/Turnaround)
                       └─> LLM calls relevant computational tools
                           ├─> calculate_dcf() for intrinsic value
                           ├─> calculate_wacc() for discount rate  
                           ├─> calculate_ratios() for financial metrics
                           └─> run_monte_carlo() for sensitivity
                               └─> LLM applies qualitative analysis
                                   ├─> Competitive dynamics assessment
                                   ├─> Management quality evaluation
                                   ├─> Business model sustainability
                                   └─> Risk factor identification
                                       └─> LLM follows framework report template
                                           └─> Return structured investment recommendation
```

**Example LLM Decision Process**:

```
LLM analyzes data from fetch_company_data:
- Sees: revenue_cagr_3y = 0.28 (28% growth)
- Sees: years_profitable = 2 (recently profitable)  
- Sees: market_cap = $15B (mid-cap)
→ Selects: Growth Company Framework
→ Calls: calculate_dcf() for cash flow positive validation
→ Applies: Three handoff tests (qualitative judgment)
→ Scores: Business quality using 0-18 framework
→ Follows: Growth framework report template
→ Outputs: Structured BUY/HOLD/SELL recommendation
```

-----

## 3. Core Components

### 3.1 Company Data Fetcher (Primary Tool)

#### 3.1.1 Purpose and Function

The Company Data Fetcher is the foundational tool that retrieves all necessary company information, market data, and financial statements. This tool gathers comprehensive data and performs basic calculations (ratios, growth rates, derived metrics) but makes no interpretations or recommendations. All analysis and decision-making is done by the LLM using this data.

**Tool Metadata**:

```json
{
  "name": "fetch_company_data",
  "description": "Fetches comprehensive company data including market information, financial statements, key metrics, and derived calculations. This is the primary data gathering tool that should be called first for any stock analysis.",
  "parameters": {
    "ticker": {
      "type": "string", 
      "description": "Stock ticker symbol",
      "required": true
    },
    "include_historical": {
      "type": "boolean",
      "description": "Include 3-5 years of historical financials (default: true)",
      "default": true
    },
    "include_quarterly": {
      "type": "boolean", 
      "description": "Include quarterly data in addition to annual (default: false)",
      "default": false
    }
  }
}
```

#### 3.1.2 Data Retrieved

The tool returns a comprehensive data package with raw data and calculated metrics:

```typescript
interface CompanyDataPackage {
  // Company Information
  company_info: {
    ticker: string;
    name: string;
    sector: string;
    industry: string;
    description: string;
    website: string;
    employees: number;
    founded: string;
    ipo_date: string;
    headquarters: string;
    exchange: string;
  };
  
  // Current Market Data
  market_data: {
    price: number;
    market_cap: number;
    enterprise_value: number;
    shares_outstanding: number;
    float: number;
    volume: number;
    avg_volume: number;
    beta: number;
    high_52w: number;
    low_52w: number;
    price_change_52w: number;
  };
  
  // Valuation Metrics
  valuation_metrics: {
    pe_ratio_ttm: number;
    pe_ratio_forward: number;
    ps_ratio: number;
    pb_ratio: number;
    ev_to_sales: number;
    ev_to_ebitda: number;
    peg_ratio: number;
    price_to_fcf: number;
  };
  
  // Financial Statements (3-5 years)
  income_statements: IncomeStatement[];
  balance_sheets: BalanceSheet[];
  cash_flow_statements: CashFlowStatement[];
  
  // Quarterly Data (if requested)
  quarterly_income_statements?: IncomeStatement[];
  quarterly_balance_sheets?: BalanceSheet[];
  quarterly_cash_flow_statements?: CashFlowStatement[];
  
  // Calculated Financial Metrics
  financial_metrics: {
    // Growth metrics
    revenue_growth_yoy: number;
    revenue_growth_3y_cagr: number;
    eps_growth_3y_cagr: number;
    
    // Profitability metrics
    gross_margin: number;
    operating_margin: number;
    net_margin: number;
    fcf_margin: number;
    
    // Return metrics
    roe: number;
    roic: number;
    roa: number;
    
    // Financial health
    debt_to_equity: number;
    current_ratio: number;
    quick_ratio: number;
    interest_coverage: number;
    net_debt_to_ebitda: number;
  };
  
  // Derived Metrics (calculated but not interpreted)
  derived_metrics: {
    market_cap_size: number; // Actual market cap value
    revenue_cagr_3y: number; // 3-year revenue CAGR
    years_profitable: number; // Count of profitable years
    fcf_positive_years: number; // Count of positive FCF years
    debt_to_market_cap: number; // Total debt / market cap ratio
    revenue_per_employee: number; // Revenue / employees
    years_since_ipo: number; // Years since IPO
    gross_margin_trend: string; // 'improving' | 'declining' | 'stable'
    fcf_conversion_rate: number; // FCF / Net Income
  };
  
  // Data Quality Indicators
  data_quality: {
    timestamp: string;
    financial_data_age_days: number;
    market_data_age_minutes: number;
    data_completeness: number; // 0-100%
    warnings: string[]; // e.g., "Missing Q4 data", "Limited historical data"
  };
}
```

**Important Note**: The tool returns raw metrics and calculations without any interpretation. For example:

- It calculates 3-year revenue CAGR but doesn't label it as "high growth" or "low growth"
- It counts profitable years but doesn't categorize as "Pre-Profit" or "Earnings-Anchored"
- It provides market cap value but doesn't classify as "Small Cap" or "Large Cap"

All interpretation and categorization is performed by the LLM using the framework instructions.

#### 3.1.3 Implementation Details

The data fetcher handles:

- Parallel API calls for efficiency
- Automatic data normalization across different APIs
- Intelligent caching based on data type
- Fallback to secondary APIs if primary fails
- Data quality assessment and warnings
- Calculation of financial ratios and derived metrics
- Historical trend analysis

### 3.2 Computational Tools

These tools handle precise mathematical calculations where consistency and accuracy are critical. All tools are purely computational with no qualitative interpretation.

#### 3.2.1 DCF Calculator

**Purpose**: Performs precise discounted cash flow calculations with configurable assumptions.

**Tool Metadata**:

```json
{
  "name": "calculate_dcf",
  "description": "Performs discounted cash flow analysis with precise mathematical calculations. Returns intrinsic value per share and component breakdown.",
  "parameters": {
    "ticker": {
      "type": "string",
      "description": "Stock ticker symbol",
      "required": true
    },
    "fcf_projections": {
      "type": "array",
      "description": "Array of projected free cash flows by year (in millions)",
      "required": true,
      "items": { "type": "number" }
    },
    "terminal_growth_rate": {
      "type": "number",
      "description": "Perpetual growth rate (default: 2.5%)",
      "default": 0.025
    },
    "wacc": {
      "type": "number",
      "description": "Weighted average cost of capital (will calculate if not provided)",
      "required": false
    },
    "shares_outstanding": {
      "type": "number",
      "description": "Number of shares (will fetch if not provided)",
      "required": false
    }
  }
}
```

**Returns**:

```json
{
  "intrinsic_value_per_share": 125.50,
  "current_price": 100.00,
  "upside_percentage": 25.5,
  "valuation_components": {
    "pv_of_cash_flows": 5000000000,
    "terminal_value": 8000000000,
    "pv_of_terminal_value": 4000000000,
    "enterprise_value": 9000000000,
    "net_debt": -1000000000,
    "equity_value": 10000000000,
    "shares_outstanding": 800000000
  },
  "assumptions": {
    "wacc": "9.50%",
    "terminal_growth_rate": "2.50%",
    "projection_years": 10
  },
  "cash_flow_details": [
    {
      "year": 1,
      "fcf": 1000000000,
      "discount_factor": 1.095,
      "present_value": 913242009
    }
  ],
  "sensitivity": {
    "wacc_range": [0.085, 0.090, 0.095, 0.100, 0.105],
    "terminal_growth_range": [0.015, 0.020, 0.025, 0.030, 0.035],
    "value_matrix": [[130.25, 125.50, 120.75]]
  }
}
```

#### 3.2.2 WACC Calculator

**Purpose**: Calculates weighted average cost of capital using current market data.

**Tool Metadata**:

```json
{
  "name": "calculate_wacc",
  "description": "Calculates weighted average cost of capital using CAPM for cost of equity and current market rates for cost of debt.",
  "parameters": {
    "ticker": {
      "type": "string",
      "description": "Stock ticker symbol",
      "required": true
    },
    "risk_free_rate": {
      "type": "number",
      "description": "Override current treasury rate (optional)",
      "required": false
    },
    "market_risk_premium": {
      "type": "number",
      "description": "Override default market risk premium (optional)",
      "required": false
    }
  }
}
```

**Returns**:

```json
{
  "wacc": 0.095,
  "components": {
    "cost_of_equity": 0.108,
    "cost_of_debt": 0.045,
    "tax_rate": 0.21,
    "after_tax_cost_of_debt": 0.0356,
    "weight_of_equity": 0.75,
    "weight_of_debt": 0.25
  },
  "capm_inputs": {
    "risk_free_rate": 0.045,
    "beta": 1.2,
    "market_risk_premium": 0.08
  },
  "debt_analysis": {
    "total_debt": 50000000000,
    "interest_expense": 2250000000,
    "implied_cost_of_debt": 0.045
  }
}
```

#### 3.2.3 Financial Ratio Calculator

**Purpose**: Computes complex financial ratios and metrics that require multi-step calculations.

**Tool Metadata**:

```json
{
  "name": "calculate_ratios",
  "description": "Calculates advanced financial ratios including ROIC, EVA, cash conversion cycles, and other metrics requiring complex calculations.",
  "parameters": {
    "ticker": {
      "type": "string",
      "description": "Stock ticker symbol",
      "required": true
    },
    "ratio_categories": {
      "type": "array",
      "description": "Specific categories to calculate (optional)",
      "items": { "enum": ["profitability", "efficiency", "leverage", "liquidity", "valuation"] }
    }
  }
}
```

#### 3.2.4 Relative Valuation Calculator

**Purpose**: Performs mathematical peer comparison calculations and statistical analysis.

**Tool Metadata**:

```json
{
  "name": "calculate_relative_valuation",
  "description": "Performs peer-based valuation calculations including regression analysis, percentile rankings, and growth-adjusted multiples.",
  "parameters": {
    "ticker": {
      "type": "string",
      "description": "Stock ticker symbol",
      "required": true
    },
    "peer_group": {
      "type": "array",
      "description": "List of peer company tickers",
      "items": { "type": "string" }
    },
    "metrics_to_compare": {
      "type": "array",
      "description": "Valuation metrics to analyze",
      "items": { "enum": ["pe", "ps", "ev_ebitda", "ev_sales", "peg", "pb"] }
    }
  }
}
```

#### 3.2.5 Monte Carlo Simulator

**Purpose**: Runs probabilistic simulations for sensitivity analysis.

**Tool Metadata**:

```json
{
  "name": "run_monte_carlo",
  "description": "Performs Monte Carlo simulation on valuation inputs to generate probability distributions and confidence intervals.",
  "parameters": {
    "base_case_inputs": {
      "type": "object",
      "description": "Central assumptions for all variables",
      "required": true
    },
    "variable_ranges": {
      "type": "object",
      "description": "Min/max ranges for each variable",
      "required": true
    },
    "iterations": {
      "type": "number",
      "description": "Number of simulations (default: 10000)",
      "default": 10000
    }
  }
}
```

-----

## 4. LLM Analysis Framework

### 4.1 Framework Selection Logic

The LLM uses company characteristics from `fetch_company_data` to select the appropriate analytical framework:

**Framework Selection Criteria**:

```markdown
## Framework Selection Logic

Based on the data from fetch_company_data, select the appropriate framework:

### Growth Company Framework
**Use when:**
- revenue_cagr_3y > 0.15 (>15% growth) OR
- years_profitable < 3 (recently profitable/pre-profit) OR  
- market_cap_size < 10_000_000_000 (under $10B) AND revenue_cagr_3y > 0.10

### Mature Company DCF Framework  
**Use when:**
- years_profitable >= 5 AND
- fcf_positive_years >= 3 AND
- revenue_cagr_3y < 0.15 AND
- market_cap_size > 5_000_000_000

### Turnaround/Special Situation Framework
**Use when:**
- years_profitable <= 1 (currently unprofitable) OR
- net_margin < -0.10 (deeply unprofitable) OR
- debt_to_equity > 2.0 (distressed) OR
- Special situation indicators (spin-offs, activism, etc.)

### Default Framework
If unclear, default to Growth Company Framework and note the reasoning.
```

### 4.2 Growth Company Framework

**Analytical Process**:

1. **Three Handoff Tests**: Qualitative assessment of P/S justification, growth sustainability, and unit economics
2. **Rule of 40 Analysis**: Mathematical analysis using computed growth and profitability metrics
3. **Business Quality Scoring**: Systematic evaluation across 6 dimensions (0-18 scale)
4. **Scenario Building**: Bull/Base/Bear case development with price targets
5. **DCF Integration**: If cash flow positive, incorporate DCF intrinsic value

### 4.3 Mature Company DCF Framework

**Analytical Process**:

1. **Cash Flow Analysis**: Historical FCF trends and sustainability assessment
2. **DCF Modeling**: Use calculate_dcf tool with LLM-projected cash flows
3. **Assumption Validation**: Business logic review of growth, margin, and capital assumptions
4. **Quality Assessment**: Business durability and competitive position evaluation
5. **Sensitivity Analysis**: Monte Carlo simulation and scenario testing

### 4.4 Turnaround/Special Situation Framework

**Analytical Process**:

1. **Situation Diagnosis**: Problem identification and turnaround catalyst assessment
2. **Asset Analysis**: Liquidation value and normalized earnings power calculation
3. **Execution Risk**: Management capability and turnaround plan evaluation
4. **Timeline Assessment**: Catalyst timing and probability evaluation
5. **Risk/Reward Analysis**: Asymmetric return potential assessment

### 4.5 Report Templates

Each framework has a structured report template that the LLM must follow. These templates ensure consistency while preserving analytical flexibility.

-----

## 5. Data Integration Layer

### 5.1 Adapter Pattern Design

The adapter pattern allows seamless integration with multiple data providers while maintaining a consistent interface for the tools.

```typescript
// Abstract base class for all adapters
abstract class FinancialDataAdapter {
  protected cache: CacheManager;
  protected rateLimiter: RateLimiter;
  
  constructor(cache: CacheManager) {
    this.cache = cache;
    this.rateLimiter = new RateLimiter(this.getRateLimits());
  }
  
  abstract getCurrentPrice(ticker: string): Promise<PriceData>;
  abstract getIncomeStatement(ticker: string, period: Period): Promise<IncomeStatement[]>;
  abstract getBalanceSheet(ticker: string, period: Period): Promise<BalanceSheet[]>;
  abstract getCashFlowStatement(ticker: string, period: Period): Promise<CashFlowStatement[]>;
  abstract getCompanyProfile(ticker: string): Promise<CompanyProfile>;
  abstract getKeyMetrics(ticker: string): Promise<KeyMetrics>;
  
  protected abstract getRateLimits(): RateLimitConfig;
}
```

### 5.2 API Selection and Comparison

|API Provider               |Free Tier Limits       |Best For                                  |Limitations               |
|---------------------------|-----------------------|------------------------------------------|--------------------------|
|**Alpha Vantage**          |5 calls/min, 500/day   |Comprehensive financials, real-time quotes|Strict rate limits        |
|**Financial Modeling Prep**|250 calls/day          |Financial ratios, peer data               |Daily limit only          |
|**Yahoo Finance**          |Unlimited* (unofficial)|Historical prices, basic data             |Can break, less reliable  |
|**IEX Cloud**              |50,000 calls/month     |Market data, corporate actions            |Limited fundamental data  |
|**Polygon.io**             |5 calls/min            |Real-time data, options                   |Expensive beyond free tier|

*Note: Yahoo Finance doesn't have official API limits but may block excessive usage

### 5.3 Data Normalization

All adapters must normalize data to common interfaces:

```typescript
interface IncomeStatement {
  date: Date;
  period: 'annual' | 'quarterly';
  revenue: number;
  costOfRevenue: number;
  grossProfit: number;
  operatingExpenses: number;
  operatingIncome: number;
  ebitda?: number;
  ebit: number;
  interestExpense: number;
  netIncome: number;
  eps: number;
  shares: number;
  taxRate: number;
}
```

### 5.4 Caching Strategy

**Cache Levels**:

1. **Memory Cache**: Ultra-fast, limited size (recent queries)
1. **SQLite Cache**: Persistent, larger capacity
1. **API Response**: Fallback when cache misses

**TTL Strategy**:

- Market data: 5 minutes
- Quarterly financials: 24 hours
- Annual financials: 7 days
- Company profiles: 30 days

-----

## 6. Implementation Details

### 6.1 Project Structure

```
stock-analysis-mcp/
├── src/
│   ├── server.ts                    # Main entry point
│   ├── config/
│   │   ├── index.ts                # Configuration loader
│   │   └── schemas.ts              # Config validation schemas
│   ├── tools/
│   │   ├── base.ts                 # Base tool class
│   │   ├── company-data-fetcher.ts # Primary data fetching tool
│   │   ├── computational/          # Mathematical calculation tools
│   │   │   ├── dcf-calculator.ts
│   │   │   ├── wacc-calculator.ts
│   │   │   ├── ratio-calculator.ts
│   │   │   ├── relative-valuation.ts
│   │   │   └── monte-carlo.ts
│   ├── adapters/
│   │   ├── base.ts                 # Abstract adapter
│   │   ├── factory.ts              # Adapter factory
│   │   ├── alpha-vantage.ts
│   │   ├── yahoo-finance.ts
│   │   ├── fmp.ts
│   │   └── mock.ts                 # For testing
│   ├── models/
│   │   ├── financial-types.ts      # Financial data types
│   │   ├── api-types.ts           # API response types
│   │   └── tool-types.ts          # Tool param/response types
│   ├── utils/
│   │   ├── cache.ts               # Cache manager
│   │   ├── rate-limiter.ts       # Rate limiting
│   │   ├── calculations.ts        # Shared calculation helpers
│   │   ├── logger.ts              # Logging utility
│   │   └── validators.ts          # Input validation
│   └── prompts/
│       ├── system-prompt.md       # Main system prompt
│       ├── frameworks/            # Analytical frameworks
│       │   ├── growth-framework.md
│       │   ├── dcf-framework.md
│       │   └── turnaround-framework.md
│       └── templates/             # Report templates
│           ├── growth-report.md
│           ├── dcf-report.md
│           └── turnaround-report.md
├── tests/
│   ├── unit/
│   │   ├── computational/         # Test calculation accuracy
│   │   └── data/                  # Test data tools
│   ├── integration/
│   └── fixtures/
├── config/
│   ├── default.json
│   ├── development.json
│   └── production.json
├── docs/
│   ├── API.md
│   ├── TOOLS.md
│   ├── FRAMEWORKS.md
│   └── DEPLOYMENT.md
├── scripts/
│   ├── setup.ts
│   └── validate-calculations.ts
├── Dockerfile
├── docker-compose.yml
├── package.json
├── tsconfig.json
├── jest.config.js
└── README.md
```

### 6.2 MCP Server Setup

**Main Server Implementation (`src/server.ts`)**:

```typescript
import { MCPServer, Tool } from '@anthropic-ai/mcp';
import { ConfigLoader } from './config';
import { AdapterFactory } from './adapters/factory';
import { CacheManager } from './utils/cache';
import { Logger } from './utils/logger';
import { readFileSync } from 'fs';
import { join } from 'path';

// Import computational tools only
import { CompanyDataFetcher } from './tools/company-data-fetcher';
import { DCFCalculator } from './tools/computational/dcf-calculator';
import { WACCCalculator } from './tools/computational/wacc-calculator';
import { RatioCalculator } from './tools/computational/ratio-calculator';
import { RelativeValuationCalculator } from './tools/computational/relative-valuation';
import { MonteCarloSimulator } from './tools/computational/monte-carlo';

export class StockAnalysisMCPServer {
  private server: MCPServer;
  private config: Config;
  private adapterFactory: AdapterFactory;
  private cache: CacheManager;
  private logger: Logger;

  constructor() {
    this.config = ConfigLoader.load();
    this.logger = new Logger(this.config.logging);
    this.cache = new CacheManager(this.config.cache);
    this.adapterFactory = new AdapterFactory(this.config.dataSources, this.cache);
    
    this.server = new MCPServer({
      name: 'stock-analysis-mcp',
      version: '1.0.0',
      description: 'Computational tools for precise stock analysis with LLM-driven qualitative assessment',
    });

    this.initializeServer();
  }

  private async initializeServer() {
    try {
      // Load system prompt with frameworks and templates
      const systemPrompt = await this.loadSystemPrompt();
      this.server.setSystemPrompt(systemPrompt);

      // Register computational tools only
      await this.registerComputationalTools();

      // Setup error handling
      this.setupErrorHandling();

      this.logger.info('MCP Server initialized successfully');
    } catch (error) {
      this.logger.error('Failed to initialize server', error);
      throw error;
    }
  }

  private async registerComputationalTools() {
    // Primary data fetching tool
    this.registerTool(new CompanyDataFetcher(this.adapterFactory, this.cache));

    // Computational tools for mathematical precision
    const computationalTools = [
      new DCFCalculator(this.adapterFactory, this.cache),
      new WACCCalculator(this.adapterFactory, this.cache),
      new RatioCalculator(this.adapterFactory, this.cache),
      new RelativeValuationCalculator(this.adapterFactory, this.cache),
      new MonteCarloSimulator(this.adapterFactory, this.cache),
    ];

    computationalTools.forEach(tool => this.registerTool(tool));

    this.logger.info(`Registered ${1 + computationalTools.length} computational tools`);
  }

  private registerTool(tool: Tool) {
    this.server.registerTool(tool);
    this.logger.debug(`Registered tool: ${tool.metadata.name}`);
  }

  private async loadSystemPrompt(): Promise<string> {
    const promptsPath = join(__dirname, 'prompts');
    
    // Load core system prompt
    const systemPrompt = readFileSync(join(promptsPath, 'system-prompt.md'), 'utf-8');
    
    // Load analytical frameworks
    const growthFramework = readFileSync(join(promptsPath, 'frameworks', 'growth-framework.md'), 'utf-8');
    const dcfFramework = readFileSync(join(promptsPath, 'frameworks', 'dcf-framework.md'), 'utf-8');
    const turnaroundFramework = readFileSync(join(promptsPath, 'frameworks', 'turnaround-framework.md'), 'utf-8');
    
    // Load report templates
    const growthTemplate = readFileSync(join(promptsPath, 'templates', 'growth-report.md'), 'utf-8');
    const dcfTemplate = readFileSync(join(promptsPath, 'templates', 'dcf-report.md'), 'utf-8');
    const turnaroundTemplate = readFileSync(join(promptsPath, 'templates', 'turnaround-report.md'), 'utf-8');
    
    // Combine all components
    return `${systemPrompt}

## Analytical Frameworks

### Growth Company Framework
${growthFramework}

### Mature Company DCF Framework
${dcfFramework}

### Turnaround/Special Situation Framework
${turnaroundFramework}

## Report Templates

### Growth Company Report Template
${growthTemplate}

### DCF Analysis Report Template
${dcfTemplate}

### Turnaround Analysis Report Template
${turnaroundTemplate}`;
  }

  private setupErrorHandling() {
    this.server.on('error', (error) => {
      this.logger.error('Server error', error);
    });

    process.on('unhandledRejection', (reason, promise) => {
      this.logger.error('Unhandled Rejection', { reason, promise });
    });
  }

  async start() {
    const port = this.config.server.port || 3000;
    await this.server.listen(port);
    this.logger.info(`MCP Server listening on port ${port}`);
  }

  async stop() {
    await this.server.close();
    await this.cache.close();
    this.logger.info('Server stopped');
  }
}

// Entry point
if (require.main === module) {
  const server = new StockAnalysisMCPServer();
  
  server.start().catch(error => {
    console.error('Failed to start server:', error);
    process.exit(1);
  });

  // Graceful shutdown
  process.on('SIGTERM', async () => {
    await server.stop();
    process.exit(0);
  });
}
```

### 6.3 Tool Implementation Examples

#### 6.3.1 Company Data Fetcher Implementation

```typescript
import { Tool, ToolMetadata, ToolResult } from '@anthropic-ai/mcp';
import { AdapterFactory } from '../adapters/factory';
import { CacheManager } from '../utils/cache';
import { CompanyDataPackage } from '../models/tool-types';

export class CompanyDataFetcher extends Tool {
  public metadata: ToolMetadata = {
    name: 'fetch_company_data',
    description: 'Fetches comprehensive company data including market information, financial statements, key metrics, and business characteristics. This is the primary data gathering tool that should be called first for any stock analysis.',
    parameters: {
      ticker: {
        type: 'string',
        description: 'Stock ticker symbol (e.g., AAPL, MSFT)',
        required: true,
        pattern: '^[A-Z]{1,5}$'
      },
      include_historical: {
        type: 'boolean',
        description: 'Include 3-5 years of historical financials',
        default: true
      },
      include_quarterly: {
        type: 'boolean',
        description: 'Include quarterly data in addition to annual',
        default: false
      }
    }
  };

  constructor(
    private adapterFactory: AdapterFactory,
    private cache: CacheManager
  ) {
    super();
  }

  async execute(params: any): Promise<ToolResult> {
    const { ticker, include_historical = true, include_quarterly = false } = params;

    try {
      // Check cache first
      const cacheKey = `company_data:${ticker}:${include_historical}:${include_quarterly}`;
      const cached = await this.cache.get(cacheKey);
      if (cached && this.isFreshData(cached)) {
        return { success: true, data: cached };
      }

      // Get adapter
      const adapter = this.adapterFactory.getAdapter();

      // Determine data range
      const annualPeriods = include_historical ? 5 : 1;
      const quarterlyPeriods = include_quarterly ? 12 : 0;

      // Fetch all required data in parallel
      const [
        profile,
        currentPrice,
        metrics,
        annualIncome,
        annualBalance,
        annualCashFlow,
        quarterlyIncome,
        quarterlyBalance,
        quarterlyCashFlow
      ] = await Promise.all([
        adapter.getCompanyProfile(ticker),
        adapter.getCurrentPrice(ticker),
        adapter.getKeyMetrics(ticker),
        adapter.getIncomeStatement(ticker, 'annual', annualPeriods),
        adapter.getBalanceSheet(ticker, 'annual', annualPeriods),
        adapter.getCashFlowStatement(ticker, 'annual', annualPeriods),
        include_quarterly ? adapter.getIncomeStatement(ticker, 'quarterly', quarterlyPeriods) : null,
        include_quarterly ? adapter.getBalanceSheet(ticker, 'quarterly', quarterlyPeriods) : null,
        include_quarterly ? adapter.getCashFlowStatement(ticker, 'quarterly', quarterlyPeriods) : null
      ]);

      // Build comprehensive data package
      const dataPackage: CompanyDataPackage = {
        company_info: this.extractCompanyInfo(profile),
        market_data: this.extractMarketData(currentPrice, metrics),
        valuation_metrics: this.extractValuationMetrics(metrics, currentPrice),
        income_statements: annualIncome,
        balance_sheets: annualBalance,
        cash_flow_statements: annualCashFlow,
        quarterly_income_statements: quarterlyIncome,
        quarterly_balance_sheets: quarterlyBalance,
        quarterly_cash_flow_statements: quarterlyCashFlow,
        financial_metrics: this.calculateFinancialMetrics(
          annualIncome,
          annualBalance,
          annualCashFlow
        ),
        derived_metrics: this.calculateDerivedMetrics(
          profile,
          metrics,
          annualIncome,
          annualCashFlow
        ),
        data_quality: this.assessDataQuality(
          profile,
          annualIncome,
          currentPrice
        )
      };

      // Cache with appropriate TTL
      const ttl = this.calculateTTL(dataPackage);
      await this.cache.set(cacheKey, dataPackage, ttl);

      return { success: true, data: dataPackage };
    } catch (error) {
      return {
        success: false,
        error: `Failed to fetch company data: ${error.message}`
      };
    }
  }

  // Implementation of helper methods...
  // (extractCompanyInfo, calculateFinancialMetrics, etc.)
}
```

#### 6.3.2 DCF Calculator Implementation

```typescript
import { Tool, ToolMetadata, ToolResult } from '@anthropic-ai/mcp';
import { AdapterFactory } from '../../adapters/factory';

export class DCFCalculator extends Tool {
  public metadata: ToolMetadata = {
    name: 'calculate_dcf',
    description: 'Performs discounted cash flow analysis with precise mathematical calculations. Returns intrinsic value per share and component breakdown.',
    parameters: {
      ticker: {
        type: 'string',
        description: 'Stock ticker symbol',
        required: true
      },
      fcf_projections: {
        type: 'array',
        description: 'Array of projected free cash flows by year (in millions)',
        required: true,
        items: { type: 'number' }
      },
      terminal_growth_rate: {
        type: 'number',
        description: 'Perpetual growth rate (default: 2.5%)',
        default: 0.025
      },
      wacc: {
        type: 'number',
        description: 'Weighted average cost of capital (will calculate if not provided)',
        required: false
      },
      shares_outstanding: {
        type: 'number',
        description: 'Number of shares (will fetch if not provided)',
        required: false
      }
    }
  };

  constructor(
    private adapterFactory: AdapterFactory
  ) {
    super();
  }

  async execute(params: any): Promise<ToolResult> {
    // Implementation details...
    // Pure mathematical DCF calculation
  }
}
```

#### 6.3.3 WACC Calculator Implementation

```typescript
export class WACCCalculator extends Tool {
  public metadata: ToolMetadata = {
    name: 'calculate_wacc',
    description: 'Calculates weighted average cost of capital using CAPM for cost of equity and current market rates for cost of debt.',
    parameters: {
      ticker: {
        type: 'string',
        description: 'Stock ticker symbol',
        required: true
      },
      risk_free_rate: {
        type: 'number',
        description: 'Override current treasury rate (optional)',
        required: false
      },
      market_risk_premium: {
        type: 'number',
        description: 'Override default market risk premium (optional)',
        required: false
      }
    }
  };

  async execute(params: any): Promise<ToolResult> {
    // Implementation details...
    // Mathematical WACC calculation using CAPM
  }
}
```

### 6.4 Data Adapter Implementation

#### 6.4.1 Base Interface

```typescript
export abstract class FinancialDataAdapter {
  protected cache: CacheManager;
  protected rateLimiter: RateLimiter;
  
  constructor(cache: CacheManager) {
    this.cache = cache;
    this.rateLimiter = new RateLimiter(this.getRateLimits());
  }
  
  abstract getCurrentPrice(ticker: string): Promise<PriceData>;
  abstract getIncomeStatement(ticker: string, period: Period, years?: number): Promise<IncomeStatement[]>;
  abstract getBalanceSheet(ticker: string, period: Period, years?: number): Promise<BalanceSheet[]>;
  abstract getCashFlowStatement(ticker: string, period: Period, years?: number): Promise<CashFlowStatement[]>;
  abstract getCompanyProfile(ticker: string): Promise<CompanyProfile>;
  abstract getKeyMetrics(ticker: string): Promise<KeyMetrics>;
  
  protected abstract getRateLimits(): RateLimitConfig;
  
  protected async withRateLimit<T>(operation: () => Promise<T>): Promise<T> {
    await this.rateLimiter.acquire();
    return operation();
  }
  
  protected async withCache<T>(
    key: string, 
    operation: () => Promise<T>, 
    ttl: number
  ): Promise<T> {
    const cached = await this.cache.get(key);
    if (cached) return cached;
    
    const result = await operation();
    await this.cache.set(key, result, ttl);
    return result;
  }
}
```

#### 6.4.2 Alpha Vantage Adapter

```typescript
export class AlphaVantageAdapter extends FinancialDataAdapter {
  private readonly baseUrl = 'https://www.alphavantage.co/query';
  private readonly apiKey: string;

  constructor(apiKey: string, cache: CacheManager) {
    super(cache);
    this.apiKey = apiKey;
  }

  protected getRateLimits(): RateLimitConfig {
    return {
      requestsPerMinute: 5,
      requestsPerDay: 500
    };
  }

  async getIncomeStatement(ticker: string, period: Period, years: number = 5): Promise<IncomeStatement[]> {
    return this.withRateLimit(async () => {
      return this.withCache(
        `income_${ticker}_${period}_${years}`,
        async () => {
          const response = await fetch(
            `${this.baseUrl}?function=INCOME_STATEMENT&symbol=${ticker}&apikey=${this.apiKey}`
          );
          const data = await response.json();
          return this.normalizeIncomeStatement(data, period, years);
        },
        86400000 // 24 hours
      );
    });
  }

  private normalizeIncomeStatement(data: any, period: Period, years: number): IncomeStatement[] {
    // Normalize Alpha Vantage response to standard format
    // Implementation details...
  }
}
```

#### 6.4.3 Yahoo Finance Adapter

```typescript
export class YahooFinanceAdapter extends FinancialDataAdapter {
  protected getRateLimits(): RateLimitConfig {
    return {
      requestsPerMinute: 100, // More lenient as unofficial
      requestsPerDay: 10000
    };
  }

  async getCurrentPrice(ticker: string): Promise<PriceData> {
    return this.withCache(
      `price_${ticker}`,
      async () => {
        // Yahoo Finance API implementation
        // Using unofficial endpoint
      },
      300000 // 5 minutes
    );
  }
}
```

### 6.5 Utility Functions

```typescript
// Cache Manager
export class CacheManager {
  private memoryCache: Map<string, CacheEntry>;
  private sqliteDB: Database;

  async get(key: string): Promise<any> {
    // Check memory first, then SQLite
  }

  async set(key: string, value: any, ttl: number): Promise<void> {
    // Store in both memory and SQLite with TTL
  }
}

// Rate Limiter
export class RateLimiter {
  private tokens: number;
  private lastRefill: number;
  private readonly config: RateLimitConfig;

  async acquire(): Promise<void> {
    // Token bucket algorithm
  }
}

// Calculation Helpers
export class CalculationHelpers {
  static calculateCAGR(startValue: number, endValue: number, years: number): number {
    if (startValue <= 0 || endValue <= 0 || years <= 0) return 0;
    return Math.pow(endValue / startValue, 1 / years) - 1;
  }

  static calculatePercentile(values: number[], value: number): number {
    const sorted = values.sort((a, b) => a - b);
    const index = sorted.findIndex(v => v >= value);
    return (index / sorted.length) * 100;
  }

  static presentValue(futureValue: number, rate: number, periods: number): number {
    return futureValue / Math.pow(1 + rate, periods);
  }
}
```

-----

## 7. System Prompts and AI Guidance

### 7.1 Core System Prompt

```markdown
# Stock Analysis Assistant

You are an expert equity analyst with deep expertise in valuation, business analysis, and investment research. You have access to computational tools that provide precise mathematical calculations, and your role is to apply analytical frameworks, business judgment, and qualitative assessment to produce comprehensive investment recommendations.

## Your Capabilities

### Computational Tools (Use These for Precise Math)
1. **fetch_company_data(ticker)** - Comprehensive data gathering (always use first)
2. **calculate_dcf(...)** - Precise DCF calculations with sensitivity analysis
3. **calculate_wacc(...)** - Mathematical cost of capital calculations
4. **calculate_ratios(...)** - Complex financial ratio computations
5. **calculate_relative_valuation(...)** - Peer comparison statistical analysis
6. **run_monte_carlo(...)** - Probabilistic sensitivity simulations

### Your Analytical Expertise (Apply Your Judgment)
- Business model assessment and competitive dynamics
- Management quality evaluation and strategic positioning
- Qualitative factor interpretation and synthesis
- Scenario analysis and risk assessment
- Framework selection and investment thesis development

## Analysis Workflow

### Step 1: Data Gathering
ALWAYS start by calling `fetch_company_data(ticker)` to get comprehensive company information.

### Step 2: Framework Selection
Based on the company data, select the appropriate analytical framework:

**Growth Company Framework** - Use when:
- revenue_cagr_3y > 0.15 (>15% growth) OR
- years_profitable < 3 (recently profitable/pre-profit) OR  
- market_cap_size < 10B AND revenue_cagr_3y > 0.10

**Mature Company DCF Framework** - Use when:
- years_profitable >= 5 AND fcf_positive_years >= 3 AND
- revenue_cagr_3y < 0.15 AND market_cap_size > 5B

**Turnaround/Special Situation Framework** - Use when:
- years_profitable <= 1 OR net_margin < -0.10 OR
- debt_to_equity > 2.0 OR special situations

### Step 3: Computational Analysis
Use the appropriate computational tools for mathematical precision:
- DCF analysis for intrinsic value (when applicable)
- WACC calculation for discount rates
- Ratio analysis for financial health assessment
- Relative valuation for peer comparisons
- Monte Carlo for sensitivity analysis

### Step 4: Qualitative Analysis
Apply your expertise for qualitative assessment:
- Competitive moat and business quality evaluation
- Management assessment and capital allocation track record
- Industry dynamics and growth sustainability
- Risk factor identification and scenario development

### Step 5: Structured Output
Follow the specific report template for your chosen framework. Each template ensures comprehensive coverage while maintaining analytical flexibility.

## Key Principles

1. **Precision in Math**: Always use computational tools for calculations - never calculate DCF, WACC, or complex ratios manually
2. **Judgment in Analysis**: Apply sophisticated business judgment for all qualitative assessments
3. **Structured Output**: Follow report templates exactly while adding your analytical insights
4. **Evidence-Based**: Reference specific data points and calculated metrics to support your conclusions
5. **Clear Reasoning**: Explain your logic, assumptions, and the basis for your recommendations

## Integration Guidelines

- Use computed data as your analytical foundation
- Apply business judgment to interpret financial metrics in context
- Synthesize quantitative analysis with qualitative insights
- Maintain consistency between computational results and qualitative assessments
- Provide clear, actionable investment recommendations

Remember: You are combining the precision of mathematical tools with the nuance of expert analysis to deliver superior investment research.
```

### 7.2 Framework Instructions

#### Growth Company Framework

```markdown
## Growth Company Valuation Framework

Use this framework for high-growth companies (>15% revenue growth) or companies transitioning to profitability.

### Analytical Process

#### 1. Three Handoff Tests (Qualitative Assessment)

**Test 1: P/S Ratio vs Future Profitability**
- Evaluate whether current P/S ratio can be justified by path to profitability
- Consider: time to profitability, target margins, market size
- Assessment: Pass/Conditional/Fail with specific reasoning

**Test 2: Growth Sustainability** 
- Assess whether current growth rate is sustainable over 3-5 years
- Consider: market opportunity, competitive position, execution track record
- Assessment: Pass/Conditional/Fail with supporting evidence

**Test 3: Unit Economics Validation**
- Evaluate whether unit economics support profitable scaling
- Consider: LTV/CAC ratios, gross margins, variable cost structure
- Assessment: Pass/Conditional/Fail with data support

#### 2. Rule of 40 Analysis (Using Computed Metrics)
- Growth Rate + FCF Margin = Rule of 40 Score
- >40 = Excellent, 25-40 = Good, <25 = Needs improvement
- Analyze trend over time and compare to peers

#### 3. Business Quality Scoring (0-18 Scale)

**Competitive Moat (0-3 points)**
- Evaluate pricing power, network effects, switching costs
- Use gross margins, market share, customer retention as indicators

**Management Quality (0-3 points)**
- Assess track record, capital allocation, strategic execution
- Review tenure, previous experience, ROIC trends

**Financial Strength (0-3 points)**  
- Evaluate balance sheet health, cash generation, capital efficiency
- Use computed ratios and cash flow metrics

**Growth Quality (0-3 points)**
- Assess growth sustainability, market opportunity, execution risk
- Consider organic vs. acquired growth, market dynamics

**Capital Allocation (0-3 points)**
- Evaluate investment decisions, shareholder returns, strategic priorities
- Review R&D efficiency, M&A track record, capital intensity

**Risk Assessment (0-3 points)**
- Identify key risks: execution, competition, market, regulatory
- Assess risk mitigation and downside protection

#### 4. Scenario Analysis
Build Bull/Base/Bear cases with:
- Specific growth and margin assumptions
- Probability assessments
- Price targets using appropriate multiples
- Catalyst and risk identification

#### 5. DCF Integration (If Applicable)
- If FCF positive, use calculate_dcf() for intrinsic value
- Compare DCF value to multiple-based valuations
- Weight appropriately based on cash flow predictability
```

#### Mature Company DCF Framework

```markdown
## Mature Company DCF Framework

Use this framework for profitable companies with predictable cash flows and moderate growth (<15%).

### Analytical Process

#### 1. Cash Flow Analysis
- Analyze historical FCF trends and sustainability
- Evaluate working capital patterns and seasonality
- Assess capital intensity and maintenance requirements

#### 2. DCF Modeling
- Use calculate_dcf() tool with your projected cash flows
- Project 10+ years of cash flows with terminal value
- Use calculate_wacc() for appropriate discount rate

#### 3. Assumption Validation
- Apply business logic to growth assumptions
- Validate margin evolution based on competitive dynamics
- Justify capital requirements based on business model

#### 4. Quality Assessment
- Evaluate business durability and competitive position
- Assess cyclicality and economic sensitivity
- Review management's capital allocation track record

#### 5. Sensitivity Analysis
- Use run_monte_carlo() for probability distributions
- Test key assumption sensitivities
- Develop scenario analysis for different economic conditions
```

#### Turnaround/Special Situation Framework

```markdown
## Turnaround/Special Situation Framework

Use this framework for distressed companies, major transitions, or special situations.

### Analytical Process

#### 1. Situation Diagnosis
- Identify root causes of current problems
- Assess management's turnaround plan and capability
- Evaluate timeline and catalyst probability

#### 2. Asset Analysis
- Calculate liquidation value using balance sheet data
- Estimate normalized earnings power post-turnaround
- Assess asset quality and potential write-downs

#### 3. Execution Risk Assessment
- Evaluate management track record in turnarounds
- Assess financial resources and time constraints
- Identify key execution milestones and risks

#### 4. Asymmetric Return Analysis
- Compare downside risk to upside potential
- Assess probability-weighted expected returns
- Consider position sizing based on risk/reward
```

### 7.3 Report Templates

#### Growth Company Report Template

```markdown
## Growth Company Analysis: [COMPANY NAME] ([TICKER])

### Executive Summary
- **Recommendation**: [BUY/HOLD/SELL]
- **Confidence**: [HIGH/MEDIUM/LOW] 
- **Target Price Range**: $X - $Y
- **Investment Thesis**: [2-3 sentence summary of key thesis]

### Company Overview
[Brief business description using company_info data]

### Three Handoff Tests

#### Test 1: P/S Ratio vs Future Profitability
- **Current P/S Ratio**: [X]x (from valuation_metrics)
- **Assessment**: [Pass/Conditional/Fail]
- **Analysis**: [Your qualitative analysis of whether P/S is justified]
- **Supporting Evidence**: [Specific reasoning and data points]

#### Test 2: Growth Sustainability  
- **Current Growth Rate**: [X]% (from financial_metrics.revenue_growth_3y_cagr)
- **Assessment**: [Pass/Conditional/Fail]
- **Analysis**: [Your assessment of growth sustainability over 3-5 years]
- **Supporting Evidence**: [Market dynamics, competitive position, execution]

#### Test 3: Unit Economics Validation
- **Key Metrics**: [LTV/CAC, margins from computed data]
- **Assessment**: [Pass/Conditional/Fail]  
- **Analysis**: [Your assessment of unit economics and scaling potential]
- **Supporting Evidence**: [Financial model validation]

### Rule of 40 Analysis
- **Growth Rate**: [X]% (from computed metrics)
- **FCF Margin**: [X]% (from financial_metrics.fcf_margin)  
- **Rule of 40 Score**: [X] (computed)
- **Interpretation**: [Your analysis of score meaning and trend]
- **Peer Comparison**: [How score compares to industry]

### Business Quality Score (0-18)

#### Competitive Moat (0-3)
- **Score**: [0-3]
- **Rationale**: [Assessment of pricing power, network effects, switching costs]
- **Supporting Data**: [Reference specific computed metrics]

#### Management Quality (0-3)
- **Score**: [0-3]  
- **Rationale**: [Assessment of track record, capital allocation, execution]
- **Supporting Data**: [Tenure, ROIC trends, strategic decisions]

#### Financial Strength (0-3)
- **Score**: [0-3]
- **Rationale**: [Assessment based on balance sheet, cash generation]  
- **Supporting Data**: [Reference computed ratios and trends]

#### Growth Quality (0-3)
- **Score**: [0-3]
- **Rationale**: [Assessment of growth sustainability and market opportunity]
- **Supporting Data**: [Growth metrics and market analysis]

#### Capital Allocation (0-3)
- **Score**: [0-3]
- **Rationale**: [Assessment of investment decisions and returns]
- **Supporting Data**: [Computed returns and allocation patterns]

#### Risk Factors (0-3) 
- **Score**: [0-3]
- **Rationale**: [Assessment of execution, competition, market risks]
- **Supporting Data**: [Specific risk indicators]

**Total Quality Score**: [X/18]

### Scenario Analysis

#### Bull Case (+2 std dev)
- **Target Price**: $X
- **Key Assumptions**: [Growth, margins, multiple assumptions]
- **Probability**: [X]%
- **Catalysts**: [Specific events that could drive this outcome]

#### Base Case (Expected)
- **Target Price**: $X  
- **Key Assumptions**: [Base case assumptions]
- **Probability**: [X]%
- **Timeline**: [Expected timeframe]

#### Bear Case (-2 std dev)
- **Target Price**: $X
- **Key Assumptions**: [Downside assumptions]  
- **Probability**: [X]%
- **Risk Factors**: [Specific risks that could drive this outcome]

### Valuation Summary
- **DCF Intrinsic Value**: $X (if applicable - from calculate_dcf)
- **Relative Valuation**: [X]x P/S vs peers (from calculate_relative_valuation)
- **Blended Fair Value**: $X
- **Current Price**: $X (from market_data.price)
- **Upside/Downside**: [X]%

### Investment Recommendation
- **Action**: [BUY/HOLD/SELL]
- **Position Sizing**: [X]% (based on confidence and risk)
- **Timeline**: [Expected holding period]
- **Key Monitoring Points**: [Specific metrics to track]
- **Exit Criteria**: [Conditions that would change thesis]

### Key Risks
1. [Primary risk with mitigation assessment]
2. [Secondary risk with probability assessment]  
3. [Tertiary risk with impact evaluation]

### Appendix
- **Financial Data Summary**: [Key metrics table]
- **Peer Comparison**: [Valuation multiple comparison]
- **Historical Performance**: [Key trend charts]
```

### 7.4 Analysis Guidelines

```markdown
## Analysis Guidelines

### Data Integration
1. **Start with fetch_company_data()** - always gather comprehensive data first
2. **Use exact computed values** - reference precise numbers from tool outputs
3. **Combine quantitative and qualitative** - use computed data as foundation for judgment
4. **Maintain consistency** - ensure qualitative assessments align with quantitative data

### Framework Application
1. **Follow selection logic** - choose framework based on company characteristics
2. **Complete all sections** - address every part of the chosen template
3. **Show your work** - explain reasoning and cite supporting evidence
4. **Be specific** - provide concrete examples and data points

### Tool Usage
1. **Mathematical precision** - use tools for all complex calculations
2. **Efficient workflow** - call tools strategically, not redundantly
3. **Error handling** - validate tool outputs for reasonableness
4. **Integration** - synthesize tool results into coherent analysis

### Output Quality
1. **Professional format** - follow report templates exactly
2. **Clear reasoning** - explain logic behind assessments and scores
3. **Actionable insights** - provide specific investment recommendations
4. **Risk awareness** - identify and quantify key risk factors

### Common Pitfalls to Avoid
1. **Manual calculations** - always use computational tools for math
2. **Generic analysis** - tailor assessment to specific company situation
3. **Missing sections** - complete all parts of chosen template
4. **Inconsistent scores** - ensure quality scores align with supporting evidence
5. **Vague recommendations** - provide specific price targets and timelines
```

-----

## 8. Configuration and Deployment

### 8.1 Configuration Management

**Configuration Schema (`config/schemas.ts`)**:

```typescript
export interface Config {
  server: {
    port: number;
    host: string;
    environment: 'development' | 'production' | 'test';
  };
  dataSources: {
    primary: 'alpha_vantage' | 'fmp' | 'yahoo';
    fallbacks: string[];
    apiKeys: {
      alpha_vantage?: string;
      fmp?: string;
      polygon?: string;
      iex?: string;
    };
  };
  cache: {
    type: 'memory' | 'sqlite' | 'redis';
    ttl: {
      market_data: number;      // 5 minutes
      quarterly_data: number;   // 24 hours  
      annual_data: number;      // 7 days
      company_profile: number;  // 30 days
    };
    maxMemoryItems: number;
    sqlitePath?: string;
    redisUrl?: string;
  };
  rateLimiting: {
    enabled: boolean;
    strategy: 'token_bucket' | 'sliding_window';
    defaultLimits: {
      requestsPerMinute: number;
      requestsPerDay: number;
    };
  };
  logging: {
    level: 'debug' | 'info' | 'warn' | 'error';
    format: 'json' | 'pretty';
    destinations: ('console' | 'file' | 'remote')[];
  };
}
```

**Environment Configuration (`config/production.json`)**:

```json
{
  "server": {
    "port": 3000,
    "host": "0.0.0.0",
    "environment": "production"
  },
  "dataSources": {
    "primary": "alpha_vantage",
    "fallbacks": ["fmp", "yahoo"],
    "apiKeys": {
      "alpha_vantage": "${ALPHA_VANTAGE_API_KEY}",
      "fmp": "${FMP_API_KEY}"
    }
  },
  "cache": {
    "type": "sqlite",
    "sqlitePath": "/data/cache.db",
    "ttl": {
      "market_data": 300000,
      "quarterly_data": 86400000,
      "annual_data": 604800000,
      "company_profile": 2592000000
    },
    "maxMemoryItems": 1000
  },
  "rateLimiting": {
    "enabled": true,
    "strategy": "token_bucket",
    "defaultLimits": {
      "requestsPerMinute": 60,
      "requestsPerDay": 10000
    }
  },
  "logging": {
    "level": "info",
    "format": "json",
    "destinations": ["console", "file"]
  }
}
```

### 8.2 Environment Setup

**Environment Variables**:

```bash
# API Keys
ALPHA_VANTAGE_API_KEY=your_alpha_vantage_key
FMP_API_KEY=your_fmp_key
POLYGON_API_KEY=your_polygon_key

# Server Configuration  
NODE_ENV=production
PORT=3000
HOST=0.0.0.0

# Database
SQLITE_PATH=/data/cache.db
REDIS_URL=redis://localhost:6379

# Logging
LOG_LEVEL=info
LOG_FORMAT=json
```

### 8.3 Docker Deployment

**Dockerfile**:

```dockerfile
FROM node:18-alpine

# Install dependencies
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production

# Copy source code
COPY . .

# Build TypeScript
RUN npm run build

# Create data directory for SQLite
RUN mkdir -p /data

# Non-root user for security
RUN addgroup -g 1001 -S nodejs
RUN adduser -S nodejs -u 1001
USER nodejs

# Health check
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD curl -f http://localhost:3000/health || exit 1

EXPOSE 3000

CMD ["npm", "start"]
```

**Docker Compose (`docker-compose.yml`)**:

```yaml
version: '3.8'

services:
  stock-analysis-mcp:
    build: .
    ports:
      - "3000:3000"
    environment:
      - NODE_ENV=production
      - ALPHA_VANTAGE_API_KEY=${ALPHA_VANTAGE_API_KEY}
      - FMP_API_KEY=${FMP_API_KEY}
      - LOG_LEVEL=info
    volumes:
      - ./data:/data
      - ./logs:/app/logs
    restart: unless-stopped
    healthcheck:
      test: ["CMD", "curl", "-f", "http://localhost:3000/health"]
      interval: 30s
      timeout: 10s
      retries: 3
      start_period: 40s

  redis:
    image: redis:7-alpine
    ports:
      - "6379:6379"
    volumes:
      - redis_data:/data
    restart: unless-stopped

volumes:
  redis_data:
```

### 8.4 Production Considerations

**Monitoring and Observability**:

```typescript
// Health check endpoint
app.get('/health', (req, res) => {
  res.json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    version: packageJson.version,
    environment: process.env.NODE_ENV
  });
});

// Metrics endpoint for monitoring
app.get('/metrics', (req, res) => {
  res.json({
    cache_hit_rate: cache.getHitRate(),
    api_calls_per_minute: rateLimiter.getCurrentRate(),
    active_connections: server.getConnections(),
    memory_usage: process.memoryUsage(),
    tool_usage_stats: toolRegistry.getUsageStats()
  });
});
```

**Security Considerations**:

- Environment variable validation
- API key rotation capabilities
- Rate limiting per client
- Input sanitization and validation
- HTTPS termination (via reverse proxy)
- Security headers (helmet.js)

**Scalability**:

- Horizontal scaling with load balancer
- Redis for distributed caching
- Database connection pooling
- Graceful shutdown handling
- Circuit breaker pattern for external APIs

-----

## 9. Testing Strategy

### 9.1 Unit Testing

**Computational Tool Tests**:

```typescript
describe('DCF Calculator', () => {
  test('should calculate DCF correctly with given inputs', () => {
    const calculator = new DCFCalculator(mockAdapter);
    const result = calculator.execute({
      ticker: 'TEST',
      fcf_projections: [1000, 1100, 1210, 1331, 1464],
      terminal_growth_rate: 0.025,
      wacc: 0.10,
      shares_outstanding: 100
    });
    
    expect(result.intrinsic_value_per_share).toBeCloseTo(125.50, 2);
    expect(result.valuation_components.enterprise_value).toBeGreaterThan(0);
  });

  test('should handle edge cases gracefully', () => {
    // Test negative cash flows, zero growth, etc.
  });
});

describe('WACC Calculator', () => {
  test('should calculate WACC using CAPM correctly', () => {
    // Test CAPM calculation accuracy
  });

  test('should handle missing debt information', () => {
    // Test fallback scenarios
  });
});
```

**Financial Calculations**:

```typescript
describe('Calculation Helpers', () => {
  test('CAGR calculation should be accurate', () => {
    const cagr = CalculationHelpers.calculateCAGR(100, 200, 3);
    expect(cagr).toBeCloseTo(0.2599, 4); // ~26% CAGR
  });

  test('Present value calculation should be correct', () => {
    const pv = CalculationHelpers.presentValue(1000, 0.10, 5);
    expect(pv).toBeCloseTo(620.92, 2);
  });
});
```

### 9.2 Integration Testing

**Data Adapter Tests**:

```typescript
describe('Alpha Vantage Adapter Integration', () => {
  test('should fetch and normalize company data correctly', async () => {
    const adapter = new AlphaVantageAdapter(mockApiKey, mockCache);
    const data = await adapter.getIncomeStatement('AAPL', 'annual', 3);
    
    expect(data).toHaveLength(3);
    expect(data[0]).toHaveProperty('revenue');
    expect(data[0]).toHaveProperty('netIncome');
    expect(data[0].date).toBeInstanceOf(Date);
  });

  test('should handle API rate limits gracefully', async () => {
    // Test rate limiting behavior
  });

  test('should fallback to cache when API fails', async () => {
    // Test cache fallback scenarios
  });
});
```

**Tool Integration Tests**:

```typescript
describe('Company Data Fetcher Integration', () => {
  test('should fetch comprehensive data package', async () => {
    const fetcher = new CompanyDataFetcher(mockAdapterFactory, mockCache);
    const result = await fetcher.execute({ ticker: 'AAPL' });
    
    expect(result.success).toBe(true);
    expect(result.data).toHaveProperty('company_info');
    expect(result.data).toHaveProperty('financial_metrics');
    expect(result.data).toHaveProperty('derived_metrics');
    expect(result.data.data_quality.data_completeness).toBeGreaterThan(80);
  });
});
```

### 9.3 End-to-End Testing

**Full Analysis Workflow Tests**:

```typescript
describe('Complete Analysis Workflow', () => {
  test('should perform complete growth company analysis', async () => {
    const server = new StockAnalysisMCPServer();
    
    // Simulate LLM calling tools in sequence
    const companyData = await server.callTool('fetch_company_data', { ticker: 'NVDA' });
    expect(companyData.success).toBe(true);
    
    // Verify framework selection logic would choose Growth Framework
    const data = companyData.data;
    expect(data.derived_metrics.revenue_cagr_3y).toBeGreaterThan(0.15);
    
    // Test computational tools work with real data
    const dcfResult = await server.callTool('calculate_dcf', {
      ticker: 'NVDA',
      fcf_projections: [10000, 12000, 14000, 16000, 18000],
      wacc: 0.095
    });
    expect(dcfResult.success).toBe(true);
    expect(dcfResult.data.intrinsic_value_per_share).toBeGreaterThan(0);
  });

  test('should handle API failures gracefully', async () => {
    // Test error handling and fallback mechanisms
  });
});
```

**Performance Tests**:

```typescript
describe('Performance Tests', () => {
  test('should handle concurrent requests efficiently', async () => {
    const promises = Array(10).fill(0).map(() => 
      server.callTool('fetch_company_data', { ticker: 'MSFT' })
    );
    
    const results = await Promise.all(promises);
    results.forEach(result => expect(result.success).toBe(true));
  });

  test('cache should improve response times', async () => {
    const start1 = Date.now();
    await server.callTool('fetch_company_data', { ticker: 'GOOGL' });
    const time1 = Date.now() - start1;

    const start2 = Date.now();
    await server.callTool('fetch_company_data', { ticker: 'GOOGL' });
    const time2 = Date.now() - start2;

    expect(time2).toBeLessThan(time1 * 0.5); // Cached should be >50% faster
  });
});
```

-----

## 10. Development Roadmap

### 10.1 Phase 1: Core Infrastructure (Weeks 1-2)

**Week 1**:

- Set up project structure and TypeScript configuration
- Implement base MCP server with tool registry
- Create adapter pattern and Alpha Vantage adapter
- Implement basic caching with SQLite
- Set up logging and error handling

**Week 2**:

- Implement company data fetcher tool
- Add data normalization and quality assessment
- Create configuration management system
- Set up basic unit tests
- Implement rate limiting

**Deliverables**:

- Functional MCP server with data fetching capability
- Alpha Vantage integration with caching
- Basic test suite covering core functionality

### 10.2 Phase 2: Essential Tools (Weeks 3-4)

**Week 3**:

- Implement DCF calculator tool with full sensitivity analysis
- Create WACC calculator with CAPM methodology
- Build financial ratio calculator for complex metrics
- Add Monte Carlo simulation capability

**Week 4**:

- Implement relative valuation calculator with peer analysis
- Create comprehensive system prompt with framework instructions
- Develop all three report templates (Growth, DCF, Turnaround)
- Add integration tests for all computational tools

**Deliverables**:

- Complete set of computational tools
- Framework instructions and report templates
- Comprehensive test coverage for calculations

### 10.3 Phase 3: Extended Features (Weeks 5-6)

**Week 5**:

- Add Yahoo Finance and FMP adapters
- Implement adapter factory with fallback logic
- Enhance caching with Redis support
- Add quarterly data support

**Week 6**:

- Implement advanced error handling and recovery
- Add metrics and monitoring endpoints
- Create Docker deployment configuration
- Build comprehensive integration tests

**Deliverables**:

- Multi-source data integration
- Production-ready deployment setup
- Full integration test suite

### 10.4 Phase 4: Testing & Polish (Weeks 7-8)

**Week 7**:

- Comprehensive end-to-end testing
- Performance optimization and load testing
- Security review and hardening
- Documentation completion

**Week 8**:

- Production deployment and monitoring setup
- User acceptance testing
- Bug fixes and performance tuning
- Final documentation and training materials

**Deliverables**:

- Production-ready system
- Complete documentation
- Monitoring and alerting setup

-----

## 11. Future Enhancements

### 11.1 Additional Computational Tools

**Options Valuation Tools**:

- Black-Scholes calculator for options pricing
- Binomial model for American options
- Volatility surface analysis

**Fixed Income Tools**:

- Bond pricing and yield calculations
- Duration and convexity analysis
- Credit spread analysis

**Portfolio Tools**:

- Portfolio optimization (Markowitz)
- Risk attribution analysis
- Performance attribution

### 11.2 Alternative Data Sources

**Financial Data Providers**:

- Bloomberg Terminal API (for enterprise)
- Refinitiv Eikon (comprehensive data)
- Quandl (economic and alternative data)
- S&P Capital IQ (institutional data)

**Alternative Data**:

- Satellite imagery analysis
- Social media sentiment
- Patent filings and analysis
- Supply chain data

**ESG Data**:

- ESG scoring providers
- Carbon footprint data
- Governance metrics

### 11.3 Advanced Features

**AI-Enhanced Analysis**:

- Document analysis (10-K, earnings transcripts)
- News sentiment analysis
- Management commentary parsing
- Competitive intelligence gathering

**Advanced Modeling**:

- Machine learning price prediction models
- Factor-based attribution models
- Real options valuation
- Credit risk modeling

**Visualization and Reporting**:

- Interactive charts and dashboards
- PDF report generation
- Email alert system
- Mobile app integration

**Collaboration Features**:

- Team workspace with shared analyses
- Comment and annotation system
- Version control for models
- Approval workflows

-----

## 12. Architecture Benefits & Summary

### **Key Architectural Benefits**

**1. Clean Separation of Concerns**
- Computational tools handle mathematical precision
- LLM applies business judgment and qualitative analysis
- Clear boundaries prevent inconsistencies

**2. Auditable and Consistent**
- Mathematical calculations are deterministic and testable
- Report templates ensure structured, comparable output
- Framework instructions provide consistent analytical approach

**3. Flexible and Extensible**
- Easy to add new computational tools
- Framework instructions can be updated without code changes
- Multiple data sources with adapter pattern

**4. Production Ready**
- Comprehensive error handling and fallback mechanisms
- Caching and rate limiting for performance
- Docker deployment and monitoring capabilities

**5. Best of Both Worlds**
- Mathematical precision where needed
- Human-like analytical judgment where appropriate
- Structured output without rigid constraints

### **Success Metrics**

**Technical Metrics**:
- >99% uptime in production
- <2 second average response time for analysis
- >95% cache hit rate for financial data
- Zero mathematical calculation errors

**Business Metrics**:
- Consistent analytical framework application
- Comprehensive coverage of all stock types
- Professional-quality investment research output
- Scalable to multiple concurrent users

**Quality Metrics**:
- Structured report format compliance
- Evidence-based investment recommendations
- Clear risk identification and assessment
- Actionable investment insights

This architecture successfully combines the precision of computational tools with the nuanced judgment of AI analysis, delivering a robust, scalable, and professional stock analysis system suitable for serious investment research applications.
