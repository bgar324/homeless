'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Card } from '@/app/components/ui/Card'
import { Button } from '@/app/components/ui/Button'
import { Input } from '@/app/components/ui/Input'
import { Textarea } from '@/app/components/ui/Textarea'
import { Select } from '@/app/components/ui/Select'
import { Alert } from '@/app/components/ui/Alert'
import { Breadcrumbs } from '@/app/components/ui/Breadcrumbs'
import { ArrowLeft } from 'lucide-react'
import Link from 'next/link'
import { createService } from '@/app/actions/services'
import { ROUTES, SERVICE_TYPES } from '@/lib/constants'

export default function NewServicePage() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setError('')
    setLoading(true)

    const formData = new FormData(e.currentTarget)

    try {
      const result = await createService(formData)
      if (result?.error) {
        setError(result.error)
        setLoading(false)
      }
    } catch (err) {
      setError('Failed to create service')
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 pt-16">
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 py-6">
          <Breadcrumbs className="mb-4" />
          <Link
            href={ROUTES.org.services}
            className="inline-flex items-center text-orange-600 hover:text-orange-700 mb-4"
          >
            <ArrowLeft className="w-4 h-4 mr-1" />
            Back to Services
          </Link>
          <h1 className="text-3xl font-bold text-gray-900">Add New Service</h1>
          <p className="text-gray-600 mt-1">Share what you offer with the community</p>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-8">
        {error && (
          <Alert variant="error" className="mb-6">
            {error}
          </Alert>
        )}

        <Card className="p-6">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="type" className="block text-sm font-medium text-gray-700 mb-1">
                Service Type *
              </label>
              <Select
                id="type"
                name="type"
                required
                disabled={loading}
              >
                <option value="">Select service type</option>
                {SERVICE_TYPES.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </Select>
            </div>

            <div>
              <label htmlFor="hours" className="block text-sm font-medium text-gray-700 mb-1">
                Hours of Operation *
              </label>
              <Input
                id="hours"
                name="hours"
                placeholder="e.g., Monday-Friday 9AM-5PM, Saturday 10AM-2PM"
                required
                disabled={loading}
              />
            </div>

            <div>
              <label htmlFor="rules" className="block text-sm font-medium text-gray-700 mb-1">
                Rules & Requirements
              </label>
              <Textarea
                id="rules"
                name="rules"
                rows={3}
                placeholder="e.g., Valid ID required, Must be 18+, First-come first-served"
                disabled={loading}
              />
            </div>

            <div>
              <label htmlFor="notes" className="block text-sm font-medium text-gray-700 mb-1">
                Additional Notes
              </label>
              <Textarea
                id="notes"
                name="notes"
                rows={4}
                placeholder="Any other information clients should know..."
                disabled={loading}
              />
            </div>

            <div className="flex gap-3">
              <Button
                type="button"
                variant="outline"
                onClick={() => router.push(ROUTES.org.services)}
                disabled={loading}
              >
                Cancel
              </Button>
              <Button type="submit" disabled={loading}>
                {loading ? 'Creating...' : 'Add Service'}
              </Button>
            </div>
          </form>
        </Card>
      </main>
    </div>
  )
}
