export type UserRole = 'client' | 'donor' | 'org'

export type VerificationStatus = 'pending' | 'verified' | 'suspect' | 'rejected'

export type UrgencyLevel = 'low' | 'medium' | 'high' | 'critical'

export type ClaimStatus = 'pending' | 'confirmed' | 'delivered' | 'cancelled'

export interface User {
  id: string
  email: string
  role: UserRole
  created_at: string
}

export interface Organization {
  id: string
  user_id: string
  name: string
  address: string
  lat: number | null
  lng: number | null
  verified: boolean
  verification_status: VerificationStatus | null
  verification_notes: string | null
  verification_confidence: number | null
  created_at: string
}

export interface Service {
  id: string
  org_id: string
  type: string
  hours: string
  rules: string | null
  notes: string | null
  lat: number | null
  lng: number | null
  created_at: string
  organization?: Organization
}

export interface DonationNeed {
  id: string
  org_id: string
  item: string
  quantity_needed: number
  quantity_fulfilled: number
  urgency: UrgencyLevel
  category: string
  ai_summary: string | null
  description: string | null
  created_at: string
  organization?: Organization
}

export interface DonorClaim {
  id: string
  donor_id: string
  need_id: string
  quantity: number
  status: ClaimStatus
  created_at: string
  donation_need?: DonationNeed
}

export interface AITaggingResult {
  category: string
  urgency: UrgencyLevel
  ai_summary: string
}

export interface AIVerificationResult {
  status: VerificationStatus
  notes: string
  confidence: number
}

export interface AIPriorityNeed extends DonationNeed {
  priority_score: number
  priority_reason: string
}
