/**
 * Execute Agent — DUSTCO / Brandforge Ω
 *
 * Converts approved product concepts into practical production tasks.
 * Mirrors the structured return shape of Affirm and Challenge agents.
 * Requires explicit human approval before any commercial or print-ready action.
 *
 * Temperature intentionally low for reproducibility on costing and compliance paths.
 */

import { z } from 'zod';

export const ExecuteAgentResponseSchema = z.object({
  agentType: z.literal('execute'),
  recommendation: z.string().min(1),
  reasoningSummary: z.string().min(1),
  confidenceScore: z.number().min(0).max(1),
  risks: z.array(z.string()),
  requiredActions: z.array(z.string()),
  expectedOutcome: z.string().min(1),
  humanApprovalRequired: z.literal(true),
  isEstimate: z.literal(true),
});

export type ExecuteAgentResponse = z.infer<typeof ExecuteAgentResponseSchema>;

export interface ProductConceptDraft {
  title: string;
  classification: 'NOVELTY_MERCHANDISE' | 'LAWFUL_HEMP' | 'CBD_REQUIRES_AUTH' | 'REGULATED_MEDICINAL';
  brandDirection?: string;
}

export interface CostingScenarioDraft {
  manufacturing?: number;
  packaging?: number;
  printing?: number;
  shipping?: number;
  platformFees?: number;
  marketing?: number;
  retailPrice?: number;
}

export interface ComplianceRecordDraft {
  classification: ProductConceptDraft['classification'];
  humanVerified: boolean;
}

/**
 * Call the Execute Agent.
 * Returns structured output validated by Zod.
 * humanApprovalRequired and isEstimate are always true.
 * Unapproved expenditure or print-ready export is never executed.
 */
export async function callExecuteAgent(
  concept: ProductConceptDraft,
  costing: CostingScenarioDraft | null,
  compliance: ComplianceRecordDraft | null,
  _memories: unknown[] = []
): Promise<ExecuteAgentResponse> {
  const isNovelty = concept.classification === 'NOVELTY_MERCHANDISE';
  const complianceOk = compliance?.humanVerified === true && isNovelty;

  const raw = {
    agentType: 'execute' as const,
    recommendation: complianceOk
      ? 'Proceed to human-approved production task list for novelty merchandise.'
      : 'Halt. Classification or compliance verification incomplete. No commercial workflow.',
    reasoningSummary: 'Execute Agent scaffolding. All monetary values remain estimates. Novelty default enforced. Human approval required before any expenditure or asset publication.',
    confidenceScore: complianceOk ? 0.72 : 0.35,
    risks: [
      'All costs are estimates only — supplier quotes required',
      'Regulatory path for non-novelty classifications is blocked',
      'No print-ready export without explicit human approval',
    ],
    requiredActions: [
      'Record human approval on ProductConcept',
      'Verify ComplianceRecord.humanVerified',
      'Label every costing figure as estimate',
    ],
    expectedOutcome: complianceOk
      ? 'Structured production task list ready for human review'
      : 'Workflow remains in draft; no commercial action',
    humanApprovalRequired: true as const,
    isEstimate: true as const,
  };

  // Runtime validation — throws if contract is violated
  return ExecuteAgentResponseSchema.parse(raw);
}

/**
 * Explicit gate: expenditure and print-ready export are blocked
 * unless an external human approval record exists (checked by caller).
 */
export function canExecuteExpenditure(humanApproved: boolean): boolean {
  return false; // Always blocked in scaffolding; requires separate approval record
}

export function canExportPrintReady(humanApproved: boolean, isPrintReady: boolean): boolean {
  return false; // Always blocked until human approval workflow is fully implemented and verified
}
