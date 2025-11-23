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
import { ArrowLeft, Sparkles } from 'lucide-react'
import Link from 'next/link'
import { createNeed } from '@/app/actions/needs'
import { ROUTES, CATEGORIES } from '@/lib/constants'

export default function NewNeedPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [useAI, setUseAI] = useState(true)

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setError('')
    setLoading(true)

    const formData = new FormData(e.currentTarget)
    formData.append('useAI', useAI.toString())

    try {
      const result = await createNeed(formData)
      if (result?.error) {
        setError(result.error)
        setLoading(false)
      }
    } catch (err) {
      setError('Failed to create need')
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 pt-16">
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 py-6">
          <Breadcrumbs className="mb-4" />
          <Link
            href={ROUTES.org.needs}
            className="inline-flex items-center text-orange-600 hover:text-orange-700 mb-4"
          >
            <ArrowLeft className="w-4 h-4 mr-1" />
            Back to Needs
          </Link>
          <h1 className="text-3xl font-bold text-gray-900">Post New Donation Need</h1>
          <p className="text-gray-600 mt-1">Let the community know what you need</p>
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
              <label htmlFor="item" className="block text-sm font-medium text-gray-700 mb-1">
                Item Name *
              </label>
              <Input
                id="item"
                name="item"
                placeholder="e.g., Winter Coats, Canned Food, Blankets"
                required
                disabled={loading}
              />
            </div>

            <div>
              <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-1">
                Description *
              </label>
              <Textarea
                id="description"
                name="description"
                rows={4}
                placeholder="Describe what you need and why it's important..."
                required
                disabled={loading}
              />
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="quantity_needed" className="block text-sm font-medium text-gray-700 mb-1">
                  Quantity Needed *
                </label>
                <Input
                  id="quantity_needed"
                  name="quantity_needed"
                  type="number"
                  min="1"
                  placeholder="50"
                  required
                  disabled={loading}
                />
              </div>

              {!useAI && (
                <>
                  <div>
                    <label htmlFor="category" className="block text-sm font-medium text-gray-700 mb-1">
                      Category *
                    </label>
                    <Select
                      id="category"
                      name="category"
                      required={!useAI}
                      disabled={loading}
                    >
                      <option value="">Select category</option>
                      {CATEGORIES.map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                    </Select>
                  </div>

                  <div>
                    <label htmlFor="urgency" className="block text-sm font-medium text-gray-700 mb-1">
                      Urgency *
                    </label>
                    <Select
                      id="urgency"
                      name="urgency"
                      required={!useAI}
                      disabled={loading}
                    >
                      <option value="">Select urgency</option>
                      <option value="low">Low</option>
                      <option value="medium">Medium</option>
                      <option value="high">High</option>
                      <option value="critical">Critical</option>
                    </Select>
                  </div>
                </>
              )}
            </div>

            <Card className="p-4 bg-purple-50 border-purple-200">
              <div className="flex items-start gap-3">
                <input
                  type="checkbox"
                  id="useAI"
                  checked={useAI}
                  onChange={(e) => setUseAI(e.target.checked)}
                  className="mt-1"
                  disabled={loading}
                />
                <div className="flex-1">
                  <label htmlFor="useAI" className="flex items-center gap-2 font-medium text-gray-900 cursor-pointer">
                    <Sparkles className="w-4 h-4 text-purple-600" />
                    Use AI to auto-categorize and generate summary
                  </label>
                  <p className="text-sm text-gray-600 mt-1">
                    Our AI will automatically determine the category, urgency level, and create a compelling summary for donors.
                  </p>
                </div>
              </div>
            </Card>

            <div className="flex gap-3">
              <Button
                type="button"
                variant="outline"
                onClick={() => router.push(ROUTES.org.needs)}
                disabled={loading}
              >
                Cancel
              </Button>
              <Button type="submit" disabled={loading}>
                {loading ? 'Creating...' : 'Post Donation Need'}
              </Button>
            </div>
          </form>
        </Card>
      </main>
    </div>
  )
}
