import { createServerSupabaseClient } from '@/lib/supabase/server'
import { requireRole } from '@/app/actions/auth'
import { Card } from '@/app/components/ui/Card'
import { Button } from '@/app/components/ui/Button'
import { Badge } from '@/app/components/ui/Badge'
import { Breadcrumbs } from '@/app/components/ui/Breadcrumbs'
import { Progress } from '@/app/components/ui/Progress'
import { Package, Plus, AlertCircle } from 'lucide-react'
import Link from 'next/link'
import { ROUTES, URGENCY_LEVELS } from '@/lib/constants'
import { getCategoryIcon } from '@/lib/utils'
import type { DonationNeed } from '@/lib/types'

export default async function OrgNeedsPage() {
  const { user } = await requireRole(['org'])

  const supabase = await createServerSupabaseClient()

  const { data: org } = await supabase
    .from('organizations')
    .select('*')
    .eq('user_id', user.id)
    .single()

  if (!org) {
    return (
      <div className="min-h-screen bg-gray-50 pt-16">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <Card className="p-8 text-center">
            <AlertCircle className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Complete Your Profile First</h3>
            <p className="text-gray-600 mb-4">Create your organization profile to post donation needs</p>
            <Link href={ROUTES.org.profile}>
              <Button>Create Profile</Button>
            </Link>
          </Card>
        </div>
      </div>
    )
  }

  const { data: needs } = await supabase
    .from('donation_needs')
    .select('*')
    .eq('org_id', org.id)
    .order('created_at', { ascending: false })

  return (
    <div className="min-h-screen bg-gray-50 pt-16">
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <Breadcrumbs className="mb-4" />
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Donation Needs</h1>
              <p className="text-gray-600 mt-1">Manage items you need from donors</p>
            </div>
            <Link href={ROUTES.org.newNeed}>
              <Button className="flex items-center gap-2">
                <Plus className="w-4 h-4" />
                Post New Need
              </Button>
            </Link>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        {!needs || needs.length === 0 ? (
          <Card className="p-12 text-center">
            <Package className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">No Donation Needs Yet</h3>
            <p className="text-gray-600 mb-4">Start by posting what items you need from donors</p>
            <Link href={ROUTES.org.newNeed}>
              <Button>Post Your First Need</Button>
            </Link>
          </Card>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {needs.map((need: DonationNeed) => {
              const percentFulfilled = (need.quantity_fulfilled / need.quantity_needed) * 100
              const isFullyFulfilled = need.quantity_fulfilled >= need.quantity_needed

              return (
                <Card key={need.id} className={isFullyFulfilled ? 'opacity-75' : ''}>
                  <div className="p-6">
                    <div className="flex items-start justify-between mb-3">
                      <span className="text-2xl">{getCategoryIcon(need.category)}</span>
                      <Badge className={URGENCY_LEVELS[need.urgency].color}>
                        {URGENCY_LEVELS[need.urgency].label}
                      </Badge>
                    </div>

                    <h3 className="text-lg font-bold text-gray-900 mb-2">{need.item}</h3>

                    <div className="space-y-3">
                      <div>
                        <div className="flex items-center justify-between text-sm mb-1">
                          <span className="text-gray-600">Progress</span>
                          <span className="font-semibold text-gray-900">
                            {need.quantity_fulfilled} / {need.quantity_needed}
                          </span>
                        </div>
                        <Progress
                          value={need.quantity_fulfilled}
                          max={need.quantity_needed}
                        />
                      </div>

                      {isFullyFulfilled && (
                        <Badge variant="success" className="w-full justify-center">
                          ✓ Fully Fulfilled
                        </Badge>
                      )}

                      <div className="pt-2 border-t border-gray-100">
                        <p className="text-xs text-gray-500 mb-1">Category: {need.category}</p>
                        {need.description && (
                          <p className="text-sm text-gray-600 line-clamp-2">{need.description}</p>
                        )}
                      </div>

                      {need.ai_summary && (
                        <div className="bg-purple-50 border border-purple-200 rounded-lg p-3">
                          <p className="text-xs text-purple-900">
                            <span className="font-semibold">AI Summary:</span> {need.ai_summary}
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                </Card>
              )
            })}
          </div>
        )}
      </main>
    </div>
  )
}
