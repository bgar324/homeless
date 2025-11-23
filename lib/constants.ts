export const URGENCY_LEVELS = {
  low: { label: 'Low', color: 'bg-blue-100 text-blue-800' },
  medium: { label: 'Medium', color: 'bg-yellow-100 text-yellow-800' },
  high: { label: 'High', color: 'bg-orange-100 text-orange-800' },
  critical: { label: 'Critical', color: 'bg-red-100 text-red-800' },
} as const

export const CATEGORIES = [
  'Food',
  'Clothing',
  'Shelter',
  'Medical',
  'Hygiene',
  'Transportation',
  'Education',
  'Employment',
  'Other',
] as const

export const SERVICE_TYPES = [
  'Food Bank',
  'Shelter',
  'Medical Clinic',
  'Job Training',
  'Legal Aid',
  'Mental Health',
  'Substance Abuse',
  'Family Services',
  'Youth Services',
  'Other',
] as const

export const CLAIM_STATUS = {
  pending: { label: 'Pending', color: 'bg-gray-100 text-gray-800' },
  confirmed: { label: 'Confirmed', color: 'bg-blue-100 text-blue-800' },
  delivered: { label: 'Delivered', color: 'bg-green-100 text-green-800' },
  cancelled: { label: 'Cancelled', color: 'bg-red-100 text-red-800' },
} as const

export const ROUTES = {
  auth: {
    login: '/auth/login',
    signup: '/auth/signup',
    role: '/auth/role',
  },
  client: {
    home: '/in-need',
    service: (id: string) => `/in-need/${id}`,
  },
  donor: {
    home: '/donate',
    need: (id: string) => `/donate/${id}`,
  },
  org: {
    dashboard: '/org/dashboard',
    needs: '/org/dashboard/needs',
    newNeed: '/org/dashboard/needs/new',
    services: '/org/dashboard/services',
    newService: '/org/dashboard/services/new',
    profile: '/org/dashboard/profile',
  },
} as const
