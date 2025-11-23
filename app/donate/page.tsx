import { createServerSupabaseClient } from '@/lib/supabase/server'
import { requireRole } from '@/app/actions/auth'
import { Card } from '@/app/components/ui/Card'
import { Badge } from '@/app/components/ui/Badge'
import { Breadcrumbs } from '@/app/components/ui/Breadcrumbs'
import { Progress } from '@/app/components/ui/Progress'
import { AlertCircle, Sparkles } from 'lucide-react'
import Link from 'next/link'
import { URGENCY_LEVELS } from '@/lib/constants'
import { getCategoryIcon } from '@/lib/utils'
import type { DonationNeed } from '@/lib/types'
import { prioritizeNeeds } from '@/lib/ai/prioritizer'

export default async function DonatePage() {
  await requireRole(['donor'])

  const supabase = await createServerSupabaseClient()

  const { data: needs } = await supabase
    .from('donation_needs')
    .select(`
      *,
      organization:organizations(*)
    `)
    .order('created_at', { ascending: false })

  const priorityNeeds = needs && needs.length > 0 ? await prioritizeNeeds(needs) : []

  return (
    <div className="min-h-screen bg-gray-50 pt-16">
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <Breadcrumbs className="mb-4" />
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Make a Donation</h1>
              <p className="text-gray-600 mt-1">Help your community by fulfilling these needs</p>
            </div>
            <Badge className="bg-red-100 text-red-800 border-red-300">
              Donor Dashboard
            </Badge>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        {priorityNeeds.length > 0 && (
          <div className="mb-8">
            <div className="flex items-center gap-2 mb-4">
              <Sparkles className="w-5 h-5 text-purple-600" />
              <h2 className="text-2xl font-bold text-gray-900">Today's Priority Needs</h2>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {priorityNeeds.map((need) => (
                <Link key={need.id} href={`/donate/${need.id}`}>
                  <Card className="h-full hover:shadow-lg transition-shadow border-2 border-purple-200">
                    <div className="p-6">
                      <div className="flex items-start justify-between mb-3">
                        <span className="text-2xl">{getCategoryIcon(need.category)}</span>
                        <Badge className={URGENCY_LEVELS[need.urgency].color}>
                          {URGENCY_LEVELS[need.urgency].label}
                        </Badge>
                      </div>

                      <h3 className="text-lg font-bold text-gray-900 mb-2">{need.item}</h3>

                      <p className="text-sm text-gray-600 mb-3">{need.organization?.name}</p>

                      <Progress
                        value={need.quantity_fulfilled}
                        max={need.quantity_needed}
                        className="mb-2"
                      />

                      {need.priority_reason && (
                        <p className="text-xs text-purple-700 mt-3 italic">{need.priority_reason}</p>
                      )}
                    </div>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        )}

        {!needs || needs.length === 0 ? (
          <Card className="p-12 text-center">
            <AlertCircle className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">No Needs Currently</h3>
            <p className="text-gray-600">Check back soon for donation opportunities.</p>
          </Card>
        ) : (
          <>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">All Needs</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {needs.map((need: DonationNeed) => (
                <Link key={need.id} href={`/donate/${need.id}`}>
                  <Card className="h-full hover:shadow-lg transition-shadow">
                    <div className="p-6">
                      <div className="flex items-start justify-between mb-3">
                        <span className="text-2xl">{getCategoryIcon(need.category)}</span>
                        <Badge className={URGENCY_LEVELS[need.urgency].color}>
                          {URGENCY_LEVELS[need.urgency].label}
                        </Badge>
                      </div>

                      <h3 className="text-lg font-bold text-gray-900 mb-2">{need.item}</h3>

                      <p className="text-sm text-gray-600 mb-3">{need.organization?.name}</p>

                      <Progress
                        value={need.quantity_fulfilled}
                        max={need.quantity_needed}
                        className="mb-2"
                      />

                      {need.ai_summary && (
                        <p className="text-xs text-gray-600 mt-3 line-clamp-2">{need.ai_summary}</p>
                      )}
                    </div>
                  </Card>
                </Link>
              ))}
            </div>
          </>
        )}
      </main>
    </div>
  )
}
