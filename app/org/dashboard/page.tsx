import { createServerSupabaseClient } from '@/lib/supabase/server'
import { requireRole } from '@/app/actions/auth'
import { Card } from '@/app/components/ui/Card'
import { Button } from '@/app/components/ui/Button'
import { Badge } from '@/app/components/ui/Badge'
import { Breadcrumbs } from '@/app/components/ui/Breadcrumbs'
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
    <div className="min-h-screen bg-gray-50 pt-16">
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <Breadcrumbs className="mb-4" />
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Organization Dashboard</h1>
              <p className="text-gray-600 mt-1">Welcome back, {org?.name || 'Organization'}</p>
            </div>
            <div className="flex items-center gap-3">
              {org && org.verified && (
                <Badge className="bg-green-100 text-green-800 border-green-300">
                  ✓ Verified
                </Badge>
              )}
              <Badge className="bg-purple-100 text-purple-800 border-purple-300">
                Organization Dashboard
              </Badge>
            </div>
          </div>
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
