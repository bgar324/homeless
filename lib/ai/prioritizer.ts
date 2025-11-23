import { callClaude } from './claude'
import type { DonationNeed, AIPriorityNeed } from '@/lib/types'

export async function prioritizeNeeds(needs: DonationNeed[]): Promise<AIPriorityNeed[]> {
  if (needs.length === 0) {
    return []
  }

  const needsSummary = needs.map((need, index) => ({
    index,
    item: need.item,
    quantity_needed: need.quantity_needed,
    quantity_fulfilled: need.quantity_fulfilled,
    urgency: need.urgency,
    category: need.category,
    description: need.description,
  }))

  const prompt = `
You are helping prioritize donation needs for a community support platform.

Here are the current needs:
${JSON.stringify(needsSummary, null, 2)}

Please analyze these needs and select the top 5 most urgent/important ones based on:
1. Urgency level (critical > high > medium > low)
2. Fulfillment gap (quantity_needed - quantity_fulfilled)
3. Category importance (Medical, Shelter, Food are typically high priority)
4. Overall community impact

Respond with a JSON array of the top 5 needs with their index, priority_score (1-100), and priority_reason:
[
  {
    "index": 0,
    "priority_score": 95,
    "priority_reason": "Brief explanation of why this is a priority"
  }
]

Limit your response to 5 items maximum.
`

  const systemPrompt = `You are an AI assistant helping prioritize community donation needs.
Always respond with valid JSON only. Be concise and focus on genuine need and impact.`

  try {
    const response = await callClaude(prompt, systemPrompt)
    const parsed = JSON.parse(response)

    const prioritized: AIPriorityNeed[] = parsed
      .slice(0, 5)
      .map((p: any) => ({
        ...needs[p.index],
        priority_score: p.priority_score,
        priority_reason: p.priority_reason,
      }))

    return prioritized
  } catch (error) {
    console.error('Error prioritizing needs:', error)
    return needs.slice(0, 5).map((need) => ({
      ...need,
      priority_score: 50,
      priority_reason: 'Priority determined by system defaults.',
    }))
  }
}
