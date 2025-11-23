import { callClaude } from './claude'
import type { AITaggingResult, UrgencyLevel } from '@/lib/types'

export async function autoTagNeed(
  item: string,
  description?: string
): Promise<AITaggingResult> {
  const prompt = `
You are helping categorize donation needs for a community support platform.

Item: ${item}
Description: ${description || 'None provided'}

Please analyze this donation need and provide:
1. A category (must be one of: Food, Clothing, Shelter, Medical, Hygiene, Transportation, Education, Employment, Other)
2. An urgency level (must be one of: low, medium, high, critical)
3. A brief summary (1-2 sentences) explaining why this item is needed and its impact

Respond in JSON format:
{
  "category": "...",
  "urgency": "...",
  "ai_summary": "..."
}
`

  const systemPrompt = `You are an AI assistant helping categorize community donation needs.
Always respond with valid JSON only. Be concise and empathetic in your summaries.`

  try {
    const response = await callClaude(prompt, systemPrompt)
    const parsed = JSON.parse(response)

    return {
      category: parsed.category || 'Other',
      urgency: (parsed.urgency || 'medium') as UrgencyLevel,
      ai_summary: parsed.ai_summary || 'Community need identified through AI analysis.',
    }
  } catch (error) {
    console.error('Error auto-tagging need:', error)
    return {
      category: 'Other',
      urgency: 'medium',
      ai_summary: 'This item has been requested by a community organization.',
    }
  }
}
