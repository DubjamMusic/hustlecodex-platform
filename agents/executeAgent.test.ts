import { describe, it, expect } from 'vitest';
import {
  callExecuteAgent,
  ExecuteAgentResponseSchema,
  canExecuteExpenditure,
  canExportPrintReady,
} from './executeAgent';

describe('Execute Agent', () => {
  it('returns validated structured response with humanApprovalRequired and isEstimate always true', async () => {
    const result = await callExecuteAgent(
      { title: 'Test Packet', classification: 'NOVELTY_MERCHANDISE' },
      null,
      { classification: 'NOVELTY_MERCHANDISE', humanVerified: true }
    );

    expect(result.agentType).toBe('execute');
    expect(result.humanApprovalRequired).toBe(true);
    expect(result.isEstimate).toBe(true);
    expect(result.confidenceScore).toBeGreaterThanOrEqual(0);
    expect(result.confidenceScore).toBeLessThanOrEqual(1);
    expect(ExecuteAgentResponseSchema.safeParse(result).success).toBe(true);
  });

  it('halts when compliance is not verified', async () => {
    const result = await callExecuteAgent(
      { title: 'Test Packet', classification: 'NOVELTY_MERCHANDISE' },
      null,
      { classification: 'NOVELTY_MERCHANDISE', humanVerified: false }
    );

    expect(result.recommendation).toContain('Halt');
    expect(result.humanApprovalRequired).toBe(true);
  });

  it('blocks unapproved expenditure', () => {
    expect(canExecuteExpenditure(false)).toBe(false);
    expect(canExecuteExpenditure(true)).toBe(false); // still blocked in scaffold
  });

  it('blocks unapproved print-ready export', () => {
    expect(canExportPrintReady(false, true)).toBe(false);
    expect(canExportPrintReady(true, true)).toBe(false); // still blocked in scaffold
  });
});
