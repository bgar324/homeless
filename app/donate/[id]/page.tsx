'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Card } from '@/app/components/ui/Card'
import { Badge } from '@/app/components/ui/Badge'
import { Button } from '@/app/components/ui/Button'
import { Input } from '@/app/components/ui/Input'
import { Progress } from '@/app/components/ui/Progress'
import { Alert } from '@/app/components/ui/Alert'
import { ArrowLeft, Building2, MapPin } from 'lucide-react'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/client'
import { claimNeed } from '@/app/actions/needs'
import { URGENCY_LEVELS } from '@/lib/constants'
import { getCategoryIcon } from '@/lib/utils'
import type { DonationNeed } from '@/lib/types'

export default function NeedDetailPage({ params }: { params: { id: string } }) {
  const router = useRouter()
  const [need, setNeed] = useState<DonationNeed | null>(null)
  const [quantity, setQuantity] = useState(1)
  const [loading, setLoading] = useState(true)
  const [claiming, setClaiming] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)

  useEffect(() => {
    async function loadNeed() {
      const supabase = createClient()
      const { data } = await supabase
        .from('donation_needs')
        .select('*, organization:organizations(*)')
        .eq('id', params.id)
        .single()

      setNeed(data)
      setLoading(false)
    }
    loadNeed()
  }, [params.id])

  async function handleClaim(e: React.FormEvent) {
    e.preventDefault()
    setError('')
    setClaiming(true)

    try {
      const result = await claimNeed(params.id, quantity)
      if (result?.error) {
        setError(result.error)
      } else {
        setSuccess(true)
        setTimeout(() => router.push('/donate'), 2000)
      }
    } catch (err) {
      setError('Failed to claim need')
    } finally {
      setClaiming(false)
    }
  }

  if (loading) {
    return <div className="min-h-screen bg-gray-50 flex items-center justify-center">Loading...</div>
  }

  if (!need) {
    return <div className="min-h-screen bg-gray-50 flex items-center justify-center">Need not found</div>
  }

  const remaining = need.quantity_needed - need.quantity_fulfilled

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 py-6">
          <Link href="/donate" className="inline-flex items-center text-orange-600 hover:text-orange-700 mb-4">
            <ArrowLeft className="w-4 h-4 mr-1" />
            Back to Needs
          </Link>
          <div className="flex items-start gap-4">
            <span className="text-4xl">{getCategoryIcon(need.category)}</span>
            <div className="flex-1">
              <h1 className="text-3xl font-bold text-gray-900">{need.item}</h1>
              <Badge className={URGENCY_LEVELS[need.urgency].color + ' mt-2'}>
                {URGENCY_LEVELS[need.urgency].label}
              </Badge>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-8">
        <div className="grid md:grid-cols-3 gap-6">
          <div className="md:col-span-2 space-y-6">
            {success && (
              <Alert variant="success">
                Thank you for your donation! Redirecting...
              </Alert>
            )}

            {error && (
              <Alert variant="error">{error}</Alert>
            )}

            <Card className="p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Description</h2>
              <p className="text-gray-700">{need.description || 'No description provided.'}</p>
            </Card>

            {need.ai_summary && (
              <Card className="p-6 bg-purple-50 border-purple-200">
                <h2 className="text-xl font-bold text-gray-900 mb-4">AI Summary</h2>
                <p className="text-gray-700">{need.ai_summary}</p>
              </Card>
            )}

            <Card className="p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Organization</h2>
              <div className="flex items-start gap-3">
                <Building2 className="w-5 h-5 text-gray-600 mt-0.5" />
                <div>
                  <p className="font-medium text-gray-900">{need.organization?.name}</p>
                  <div className="flex items-start gap-2 mt-1">
                    <MapPin className="w-4 h-4 text-gray-500 mt-0.5" />
                    <p className="text-sm text-gray-600">{need.organization?.address}</p>
                  </div>
                </div>
              </div>
            </Card>
          </div>

          <div>
            <Card className="p-6 sticky top-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Donate Now</h2>

              <div className="mb-6">
                <div className="flex items-center justify-between text-sm mb-2">
                  <span className="text-gray-600">Progress</span>
                  <span className="font-medium text-gray-900">
                    {need.quantity_fulfilled} / {need.quantity_needed}
                  </span>
                </div>
                <Progress value={need.quantity_fulfilled} max={need.quantity_needed} showLabel={false} />
                <p className="text-sm text-gray-600 mt-2">{remaining} remaining</p>
              </div>

              {remaining > 0 ? (
                <form onSubmit={handleClaim} className="space-y-4">
                  <div>
                    <label htmlFor="quantity" className="block text-sm font-medium text-gray-700 mb-1">
                      Quantity to donate
                    </label>
                    <Input
                      id="quantity"
                      type="number"
                      min={1}
                      max={remaining}
                      value={quantity}
                      onChange={(e) => setQuantity(parseInt(e.target.value))}
                      disabled={claiming}
                    />
                  </div>

                  <Button type="submit" className="w-full" disabled={claiming || quantity < 1 || quantity > remaining}>
                    {claiming ? 'Claiming...' : 'Claim This Donation'}
                  </Button>

                  <p className="text-xs text-gray-500 text-center">
                    You will be notified with next steps after claiming
                  </p>
                </form>
              ) : (
                <Alert variant="success">
                  This need has been fully met! Thank you to all donors.
                </Alert>
              )}
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}
