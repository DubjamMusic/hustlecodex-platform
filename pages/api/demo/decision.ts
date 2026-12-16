import type { NextApiRequest, NextApiResponse } from 'next';
import { z } from 'zod';
import { callAffirmAgent } from '../../../agents/affirmAgent';
import { callChallengeAgent } from '../../../agents/challengeAgent';

const DemoRequestSchema = z.object({
  userId: z.literal('hustlecodex-public-demo'),
  decisionText: z.string().trim().min(10).max(2000),
  context: z.string().trim().min(10).max(5000),
  category: z.string().trim().max(80).optional(),
});

type AgentResult = {
  response: string;
  confidence: number;
  reasoning: string;
  actions: string[];
  latency: number;
  model: string;
};

type DemoResponse = {
  decision: { id: string; text: string; context: string; category: string | null; createdAt: string };
  agents: { affirm: AgentResult; challenge: AgentResult };
  memories: Array<{ id: string; content: string; relevanceScore: number; category: string | null; createdAt: string }>;
  meta: { processingTime: number; multiAgentEnabled: boolean; memoriesUsed: number; disagreement: boolean };
};

const demoMemories = [
  'Synthetic demo profile: values practical progress, learning, and sustainable execution.',
  'Synthetic demo profile: prefers decisions broken into small, verifiable steps.',
];

function toAgentResult(agent: {
  responseText: string; confidenceScore: number; reasoning: string;
  suggestedActions: string[]; latencyMs: number; model: string;
}): AgentResult {
  return {
    response: agent.responseText,
    confidence: agent.confidenceScore,
    reasoning: agent.reasoning,
    actions: agent.suggestedActions,
    latency: agent.latencyMs,
    model: agent.model,
  };
}

export default async function handler(req: NextApiRequest, res: NextApiResponse<DemoResponse | { error: string; details?: unknown }>) {
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('X-Robots-Tag', 'noindex');

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const parsed = DemoRequestSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: 'Invalid demo request', details: parsed.error.flatten().fieldErrors });
  }

  const startedAt = Date.now();
  const { decisionText, context, category } = parsed.data;

  try {
    // Public demo is intentionally stateless: no Prisma, feature-flag, telemetry,
    // user-account, or persistent-memory writes.
    const [affirm, challenge] = await Promise.all([
      callAffirmAgent(decisionText, context, []),
      callChallengeAgent(decisionText, context, []),
    ]);
    const createdAt = new Date().toISOString();
    const memories = demoMemories.map((content, index) => ({
      id: `demo-memory-${index + 1}`,
      content,
      relevanceScore: index === 0 ? 0.9 : 0.82,
      category: 'demo',
      createdAt,
    }));

    return res.status(200).json({
      decision: { id: `demo-${Date.now()}`, text: decisionText, context, category: category || null, createdAt },
      agents: { affirm: toAgentResult(affirm), challenge: toAgentResult(challenge) },
      memories,
      meta: {
        processingTime: Date.now() - startedAt,
        multiAgentEnabled: true,
        memoriesUsed: memories.length,
        disagreement: Math.abs(affirm.confidenceScore - challenge.confidenceScore) > 0.3,
      },
    });
  } catch (error) {
    console.error('Public demo Decision Loop failed:', error);
    return res.status(500).json({ error: 'The demo could not process that decision. Please try again.' });
  }
}
