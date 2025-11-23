'use client'

import { useState } from 'react'
import { setUserRole } from '@/app/actions/auth'
import { Button } from '@/app/components/ui/Button'
import { Alert } from '@/app/components/ui/Alert'
import type { UserRole } from '@/lib/types'
import { Users, Heart, Building2 } from 'lucide-react'

const roles = [
  {
    value: 'client' as UserRole,
    label: 'I Need Help',
    description: 'Find resources and services in your community',
    icon: Users,
    color: 'from-blue-500 to-blue-600',
  },
  {
    value: 'donor' as UserRole,
    label: 'I Want to Help',
    description: 'Donate items and support those in need',
    icon: Heart,
    color: 'from-orange-500 to-orange-600',
  },
  {
    value: 'org' as UserRole,
    label: 'I Represent an Organization',
    description: 'Manage services and donation needs',
    icon: Building2,
    color: 'from-purple-500 to-purple-600',
  },
]

export default function RoleSelectionPage() {
  const [selectedRole, setSelectedRole] = useState<UserRole | null>(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit() {
    if (!selectedRole) {
      setError('Please select a role')
      return
    }

    setError('')
    setLoading(true)

    try {
      const result = await setUserRole(selectedRole)
      if (result?.error) {
        setError(result.error)
        setLoading(false)
      }
    } catch (err) {
      setError('An unexpected error occurred')
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-blue-50 flex items-center justify-center p-4">
      <div className="w-full max-w-4xl">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Welcome to NeighborNet</h1>
          <p className="text-gray-600">How would you like to participate in your community?</p>
        </div>

        {error && (
          <Alert variant="error" className="mb-6">
            {error}
          </Alert>
        )}

        <div className="grid md:grid-cols-3 gap-6 mb-8">
          {roles.map((role) => {
            const Icon = role.icon
            const isSelected = selectedRole === role.value

            return (
              <button
                key={role.value}
                onClick={() => setSelectedRole(role.value)}
                disabled={loading}
                className={`
                  relative p-6 rounded-2xl border-2 transition-all text-left
                  ${
                    isSelected
                      ? 'border-orange-500 bg-orange-50 shadow-lg scale-105'
                      : 'border-gray-200 bg-white hover:border-gray-300 hover:shadow-md'
                  }
                  ${loading ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
                `}
              >
                {isSelected && (
                  <div className="absolute top-4 right-4">
                    <div className="w-6 h-6 bg-orange-500 rounded-full flex items-center justify-center">
                      <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path
                          fillRule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </div>
                  </div>
                )}

                <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${role.color} flex items-center justify-center mb-4`}>
                  <Icon className="w-8 h-8 text-white" />
                </div>

                <h3 className="text-xl font-bold text-gray-900 mb-2">{role.label}</h3>
                <p className="text-gray-600 text-sm">{role.description}</p>
              </button>
            )
          })}
        </div>

        <div className="text-center">
          <Button onClick={handleSubmit} disabled={!selectedRole || loading} size="lg" className="px-12">
            {loading ? 'Setting up...' : 'Continue'}
          </Button>
        </div>

        <div className="mt-8 text-center text-xs text-gray-500">
          <p>You can change your role later in your account settings</p>
        </div>
      </div>
    </div>
  )
}
