# Remaining Files to Complete NeighborNet

## FILE 1: `/app/donate/[id]/page.tsx`

Replace the existing file with:

```typescript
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
        .select(`
          *,
          organization:organizations(*)
        `)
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
              <Badge className={`${URGENCY_LEVELS[need.urgency].color} mt-2`}>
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
                    You'll be notified with next steps after claiming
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
```

## FILE 2: `/app/org/dashboard/page.tsx`

```typescript
import { createServerSupabaseClient } from '@/lib/supabase/server'
import { requireRole } from '@/app/actions/auth'
import { Card } from '@/app/components/ui/Card'
import { Button } from '@/app/components/ui/Button'
import { Package, Heart, Building2, TrendingUp } from 'lucide-react'
import Link from 'next/link'
import { ROUTES } from '@/lib/constants'

export default async function OrgDashboardPage() {
  const { user } = await requireRole(['org'])

  const supabase = await createServerSupabaseClient()

  const { data: org } = await supabase
    .from('organizations')
    .select('*')
    .eq('user_id', user.id)
    .single()

  const { data: needs, count: needsCount } = await supabase
    .from('donation_needs')
    .select('*', { count: 'exact' })
    .eq('org_id', org?.id || '')

  const { data: services, count: servicesCount } = await supabase
    .from('services')
    .select('*', { count: 'exact' })
    .eq('org_id', org?.id || '')

  const totalFulfilled = needs?.reduce((sum, need) => sum + need.quantity_fulfilled, 0) || 0

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <h1 className="text-3xl font-bold text-gray-900">Organization Dashboard</h1>
          <p className="text-gray-600 mt-1">Welcome back, {org?.name || 'Organization'}</p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        {!org ? (
          <Card className="p-8 text-center">
            <Building2 className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Complete Your Profile</h3>
            <p className="text-gray-600 mb-4">Set up your organization profile to get started</p>
            <Link href={ROUTES.org.profile}>
              <Button>Create Profile</Button>
            </Link>
          </Card>
        ) : (
          <>
            <div className="grid md:grid-cols-3 gap-6 mb-8">
              <Card className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <Package className="w-8 h-8 text-blue-600" />
                  <span className="text-3xl font-bold text-gray-900">{needsCount || 0}</span>
                </div>
                <h3 className="text-sm font-medium text-gray-600">Donation Needs</h3>
              </Card>

              <Card className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <Heart className="w-8 h-8 text-orange-600" />
                  <span className="text-3xl font-bold text-gray-900">{servicesCount || 0}</span>
                </div>
                <h3 className="text-sm font-medium text-gray-600">Services Offered</h3>
              </Card>

              <Card className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <TrendingUp className="w-8 h-8 text-green-600" />
                  <span className="text-3xl font-bold text-gray-900">{totalFulfilled}</span>
                </div>
                <h3 className="text-sm font-medium text-gray-600">Items Fulfilled</h3>
              </Card>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <Card className="p-6">
                <h2 className="text-xl font-bold text-gray-900 mb-4">Donation Needs</h2>
                <p className="text-gray-600 mb-4">Manage items you need from donors</p>
                <div className="flex gap-3">
                  <Link href={ROUTES.org.needs}>
                    <Button variant="outline">View All</Button>
                  </Link>
                  <Link href={ROUTES.org.newNeed}>
                    <Button>Post New Need</Button>
                  </Link>
                </div>
              </Card>

              <Card className="p-6">
                <h2 className="text-xl font-bold text-gray-900 mb-4">Services</h2>
                <p className="text-gray-600 mb-4">Manage services you offer to the community</p>
                <div className="flex gap-3">
                  <Link href={ROUTES.org.services}>
                    <Button variant="outline">View All</Button>
                  </Link>
                  <Link href={ROUTES.org.newService}>
                    <Button>Add Service</Button>
                  </Link>
                </div>
              </Card>
            </div>
          </>
        )}
      </main>
    </div>
  )
}
```

## FILE 3: `/app/org/dashboard/needs/page.tsx`

```typescript
import { createServerSupabaseClient } from '@/lib/supabase/server'
import { requireRole } from '@/app/actions/auth'
import { Card } from '@/app/components/ui/Card'
import { Button } from '@/app/components/ui/Button'
import { Badge } from '@/app/components/ui/Badge'
import { Progress } from '@/app/components/ui/Progress'
import { Plus, Package } from 'lucide-react'
import Link from 'next/link'
import { ROUTES, URGENCY_LEVELS } from '@/lib/constants'
import { getCategoryIcon } from '@/lib/utils'

export default async function OrgNeedsPage() {
  const { user } = await requireRole(['org'])

  const supabase = await createServerSupabaseClient()

  const { data: org } = await supabase
    .from('organizations')
    .select('id')
    .eq('user_id', user.id)
    .single()

  const { data: needs } = await supabase
    .from('donation_needs')
    .select('*')
    .eq('org_id', org?.id || '')
    .order('created_at', { ascending: false })

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-6 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Donation Needs</h1>
            <p className="text-gray-600 mt-1">Manage items you need from donors</p>
          </div>
          <Link href={ROUTES.org.newNeed}>
            <Button>
              <Plus className="w-4 h-4 mr-2" />
              Post New Need
            </Button>
          </Link>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        {!needs || needs.length === 0 ? (
          <Card className="p-12 text-center">
            <Package className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">No Needs Posted</h3>
            <p className="text-gray-600 mb-4">Start by posting your first donation need</p>
            <Link href={ROUTES.org.newNeed}>
              <Button>Post First Need</Button>
            </Link>
          </Card>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {needs.map((need) => (
              <Card key={need.id} className="p-6">
                <div className="flex items-start justify-between mb-3">
                  <span className="text-2xl">{getCategoryIcon(need.category)}</span>
                  <Badge className={URGENCY_LEVELS[need.urgency].color}>
                    {URGENCY_LEVELS[need.urgency].label}
                  </Badge>
                </div>

                <h3 className="text-lg font-bold text-gray-900 mb-2">{need.item}</h3>

                <Progress
                  value={need.quantity_fulfilled}
                  max={need.quantity_needed}
                  className="mb-3"
                />

                {need.ai_summary && (
                  <p className="text-xs text-gray-600 mt-2 line-clamp-2">{need.ai_summary}</p>
                )}
              </Card>
            ))}
          </div>
        )}
      </main>
    </div>
  )
}
```

## Continue in next message...

The file is getting long. Key remaining files needed:
- `/app/org/dashboard/needs/new/page.tsx` - Create need form
- `/app/org/dashboard/services/page.tsx` - List services
- `/app/org/dashboard/services/new/page.tsx` - Create service form
- `/app/org/dashboard/profile/page.tsx` - Organization profile
- `/middleware.ts` - Route protection
- `/app/layout.tsx` - Root layout
- `/app/page.tsx` - Landing page
- `package.json` - Add dependencies

Would you like me to continue with these remaining files?
