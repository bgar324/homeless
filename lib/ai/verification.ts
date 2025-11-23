import { callClaude } from './claude'
import type { AIVerificationResult, VerificationStatus } from '@/lib/types'

export async function verifyOrganization(
  orgName: string,
  address: string,
  documentText?: string
): Promise<AIVerificationResult> {
  const prompt = `
You are helping verify the legitimacy of organizations registering on a community support platform.

Organization Name: ${orgName}
Address: ${address}
${documentText ? `Document Content: ${documentText}` : 'No documentation provided'}

Please analyze this organization registration and provide:
1. A status (must be one of: verified, suspect, rejected, pending)
2. Verification notes explaining your assessment
3. A confidence score (0-100)

Guidelines:
- "verified": Clear evidence of legitimate nonprofit/community organization
- "suspect": Some concerns but not definitively fraudulent
- "rejected": Clear signs of fraud or misrepresentation
- "pending": Need more information to make determination

Respond in JSON format:
{
  "status": "...",
  "notes": "...",
  "confidence": 85
}
`

  const systemPrompt = `You are an AI assistant helping verify community organizations.
Always respond with valid JSON only. Be thorough but not overly suspicious.
Look for red flags like vague descriptions, suspicious addresses, or inconsistent information.`

  try {
    const response = await callClaude(prompt, systemPrompt)
    const parsed = JSON.parse(response)

    return {
      status: (parsed.status || 'pending') as VerificationStatus,
      notes: parsed.notes || 'Verification pending manual review.',
      confidence: parsed.confidence || 50,
    }
  } catch (error) {
    console.error('Error verifying organization:', error)
    return {
      status: 'pending',
      notes: 'Automatic verification unavailable. Manual review required.',
      confidence: 0,
    }
  }
}
