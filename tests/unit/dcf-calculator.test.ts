import { DCFCalculator } from '../../src/tools/dcf-calculator';

describe('DCFCalculator', () => {
  let dcfCalculator: DCFCalculator;

  beforeEach(() => {
    dcfCalculator = new DCFCalculator();
  });

  describe('Basic DCF Calculation', () => {
    it('should calculate DCF valuation correctly', () => {
      const inputs = {
        projectedFreeCashFlows: [1000, 1100, 1210, 1331, 1464], // $1B growing at 10%
        terminalGrowthRate: 0.025, // 2.5%
        discountRate: 0.10, // 10%
        netDebt: 5000, // $5B net debt
        sharesOutstanding: 1000 // 1B shares
      };

      const results = dcfCalculator.calculateDCF(inputs);

      // Verify basic calculations
      expect(results.sharePrice).toBeGreaterThan(0);
      expect(results.enterpriseValue).toBeGreaterThan(0);
      expect(results.equityValue).toBe(results.enterpriseValue - inputs.netDebt);
      expect(results.sharePrice).toBe(results.equityValue / inputs.sharesOutstanding);

      // Verify present value calculations
      expect(results.presentValueOfCashFlows).toHaveLength(5);
      expect(results.sumPVOfCashFlows).toBeGreaterThan(0);

      // Verify terminal value calculation
      expect(results.terminalValue).toBeGreaterThan(0);
      expect(results.presentValueOfTerminalValue).toBeGreaterThan(0);
      expect(results.presentValueOfTerminalValue).toBeLessThan(results.terminalValue);

      // Verify sensitivity analysis
      expect(results.sensitivityAnalysis.discountRateRange).toHaveLength(5);
      expect(results.sensitivityAnalysis.terminalGrowthRange).toHaveLength(5);
      expect(results.sensitivityAnalysis.valuationMatrix).toHaveLength(5);
      expect(results.sensitivityAnalysis.valuationMatrix[0]).toHaveLength(5);
    });

    it('should format results correctly', () => {
      const inputs = {
        projectedFreeCashFlows: [10000, 11000, 12100], // $10B, $11B, $12.1B
        terminalGrowthRate: 0.03,
        discountRate: 0.08,
        netDebt: 20000, // $20B
        sharesOutstanding: 2000, // 2B shares
        projectedRevenues: [100000, 110000, 121000],
        assumptions: {
          projectionYears: 3,
          baseYear: '2024'
        }
      };

      const results = dcfCalculator.calculateDCF(inputs);
      const formattedResults = dcfCalculator.formatResults(results);

      expect(formattedResults).toContain('DCF Valuation Results');
      expect(formattedResults).toContain('Enterprise Value');
      expect(formattedResults).toContain('Equity Value');
      expect(formattedResults).toContain('Fair Value Per Share');
      expect(formattedResults).toContain('Sensitivity Analysis');
    });
  });

  describe('Input Validation', () => {
    it('should throw error for missing projected free cash flows', () => {
      expect(() => {
        dcfCalculator.calculateDCF({
          projectedFreeCashFlows: [],
          terminalGrowthRate: 0.025,
          discountRate: 0.10,
          netDebt: 1000,
          sharesOutstanding: 1000
        });
      }).toThrow('Projected free cash flows are required');
    });

    it('should throw error for invalid discount rate', () => {
      expect(() => {
        dcfCalculator.calculateDCF({
          projectedFreeCashFlows: [1000, 1100, 1210],
          terminalGrowthRate: 0.025,
          discountRate: 0, // Invalid
          netDebt: 1000,
          sharesOutstanding: 1000
        });
      }).toThrow('Discount rate must be a positive number');
    });

    it('should throw error when terminal growth >= discount rate', () => {
      expect(() => {
        dcfCalculator.calculateDCF({
          projectedFreeCashFlows: [1000, 1100, 1210],
          terminalGrowthRate: 0.12, // 12% > 10%
          discountRate: 0.10,
          netDebt: 1000,
          sharesOutstanding: 1000
        });
      }).toThrow('Terminal growth rate must be less than discount rate');
    });

    it('should throw error for invalid shares outstanding', () => {
      expect(() => {
        dcfCalculator.calculateDCF({
          projectedFreeCashFlows: [1000, 1100, 1210],
          terminalGrowthRate: 0.025,
          discountRate: 0.10,
          netDebt: 1000,
          sharesOutstanding: 0 // Invalid
        });
      }).toThrow('Shares outstanding must be a positive number');
    });

    it('should throw error for non-numeric cash flows', () => {
      expect(() => {
        dcfCalculator.calculateDCF({
          projectedFreeCashFlows: [1000, NaN, 1210] as number[],
          terminalGrowthRate: 0.025,
          discountRate: 0.10,
          netDebt: 1000,
          sharesOutstanding: 1000
        });
      }).toThrow('All projected free cash flows must be valid numbers');
    });
  });

  describe('Mathematical Accuracy', () => {
    it('should calculate present values correctly', () => {
      const inputs = {
        projectedFreeCashFlows: [1000], // Single year for easy verification
        terminalGrowthRate: 0.02,
        discountRate: 0.10,
        netDebt: 0,
        sharesOutstanding: 100
      };

      const results = dcfCalculator.calculateDCF(inputs);

      // Manual calculation: PV = 1000 / (1.10)^1 = 909.09
      const expectedPV = 1000 / Math.pow(1.10, 1);
      expect(Math.abs(results.presentValueOfCashFlows[0] - expectedPV)).toBeLessThan(0.01);

      // Terminal value: (1000 * 1.02) / (0.10 - 0.02) = 1020 / 0.08 = 12,750
      const expectedTerminalValue = (1000 * 1.02) / (0.10 - 0.02);
      expect(Math.abs(results.terminalValue - expectedTerminalValue)).toBeLessThan(0.01);
    });

    it('should handle negative net debt correctly', () => {
      const inputs = {
        projectedFreeCashFlows: [1000, 1100],
        terminalGrowthRate: 0.025,
        discountRate: 0.10,
        netDebt: -2000, // Net cash position
        sharesOutstanding: 1000
      };

      const results = dcfCalculator.calculateDCF(inputs);

      // With negative net debt (net cash), equity value should be higher than enterprise value
      expect(results.equityValue).toBe(results.enterpriseValue + 2000);
    });
  });
});