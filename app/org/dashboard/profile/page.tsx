'use client'

import { useState, useEffect } from 'react'
import { Card } from '@/app/components/ui/Card'
import { Button } from '@/app/components/ui/Button'
import { Input } from '@/app/components/ui/Input'
import { Alert } from '@/app/components/ui/Alert'
import { Badge } from '@/app/components/ui/Badge'
import { Breadcrumbs } from '@/app/components/ui/Breadcrumbs'
import { Building2, Check } from 'lucide-react'
import { createClient } from '@/lib/supabase/client'
import { createOrganization, updateOrganization } from '@/app/actions/organization'

export default function OrgProfilePage() {
  const [org, setOrg] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)

  useEffect(() => {
    async function loadOrg() {
      const supabase = createClient()
      const { data: { user } } = await supabase.auth.getUser()
      
      if (user) {
        const { data } = await supabase
          .from('organizations')
          .select('*')
          .eq('user_id', user.id)
          .single()
        
        setOrg(data)
      }
      setLoading(false)
    }
    loadOrg()
  }, [])

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setError('')
    setSuccess(false)
    setSaving(true)

    const formData = new FormData(e.currentTarget)

    try {
      const result = org
        ? await updateOrganization(org.id, formData)
        : await createOrganization(formData)

      if (result?.error) {
        setError(result.error)
      } else {
        setSuccess(true)
        if ('data' in result && result.data) {
          setOrg(result.data)
        }
      }
    } catch (err) {
      setError('Failed to save organization')
    } finally {
      setSaving(false)
    }
  }

  if (loading) {
    return <div className="min-h-screen bg-gray-50 flex items-center justify-center">Loading...</div>
  }

  return (
    <div className="min-h-screen bg-gray-50 pt-16">
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 py-6">
          <Breadcrumbs className="mb-4" />
          <h1 className="text-3xl font-bold text-gray-900">Organization Profile</h1>
          <p className="text-gray-600 mt-1">Manage your organization information</p>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-8">
        {success && (
          <Alert variant="success" className="mb-6">
            <Check className="w-4 h-4 mr-2" />
            Profile saved successfully!
          </Alert>
        )}

        {error && (
          <Alert variant="error" className="mb-6">
            {error}
          </Alert>
        )}

        <Card className="p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center">
              <Building2 className="w-6 h-6 text-orange-600" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-gray-900">{org?.name || 'Setup Your Profile'}</h2>
              {org?.verified && (
                <Badge variant="success" className="mt-1">Verified Organization</Badge>
              )}
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                Organization Name *
              </label>
              <Input
                id="name"
                name="name"
                defaultValue={org?.name || ''}
                placeholder="Community Care Center"
                required
                disabled={saving}
              />
            </div>

            <div>
              <label htmlFor="address" className="block text-sm font-medium text-gray-700 mb-1">
                Address *
              </label>
              <Input
                id="address"
                name="address"
                defaultValue={org?.address || ''}
                placeholder="123 Main St, San Francisco, CA 94102"
                required
                disabled={saving}
              />
              <p className="mt-1 text-xs text-gray-500">
                Full address including street, city, state, and ZIP code
              </p>
            </div>

            {org?.verification_status && (
              <Card className="p-4 bg-purple-50 border-purple-200">
                <h3 className="font-medium text-gray-900 mb-2">AI Verification Status</h3>
                <div className="text-sm space-y-2">
                  <div>
                    <span className="text-gray-600">Status: </span>
                    <Badge 
                      variant={
                        org.verification_status === 'verified' ? 'success' :
                        org.verification_status === 'suspect' ? 'warning' : 
                        'error'
                      }
                    >
                      {org.verification_status}
                    </Badge>
                  </div>
                  {org.verification_notes && (
                    <p className="text-gray-700">{org.verification_notes}</p>
                  )}
                  {org.verification_confidence && (
                    <p className="text-gray-600">
                      Confidence: {Math.round(org.verification_confidence)}%
                    </p>
                  )}
                </div>
              </Card>
            )}

            <Button type="submit" disabled={saving}>
              {saving ? 'Saving...' : org ? 'Update Profile' : 'Create Profile'}
            </Button>
          </form>
        </Card>
      </main>
    </div>
  )
}
