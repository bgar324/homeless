import { createServerSupabaseClient } from '@/lib/supabase/server'
import { requireRole } from '@/app/actions/auth'
import { Card } from '@/app/components/ui/Card'
import { Badge } from '@/app/components/ui/Badge'
import { Breadcrumbs } from '@/app/components/ui/Breadcrumbs'
import { MapPin, Clock, AlertCircle } from 'lucide-react'
import Link from 'next/link'
import { URGENCY_LEVELS } from '@/lib/constants'
import type { Service } from '@/lib/types'

export default async function InNeedPage() {
  await requireRole(['client'])

  const supabase = await createServerSupabaseClient()

  const { data: services } = await supabase
    .from('services')
    .select(`
      *,
      organization:organizations(*)
    `)
    .order('created_at', { ascending: false })

  return (
    <div className="min-h-screen bg-gray-50 pt-16">
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <Breadcrumbs className="mb-4" />
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Find Services</h1>
              <p className="text-gray-600 mt-1">Community resources available near you</p>
            </div>
            <Badge className="bg-blue-100 text-blue-800 border-blue-300">
              Client Dashboard
            </Badge>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        {!services || services.length === 0 ? (
          <Card className="p-12 text-center">
            <AlertCircle className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">No Services Available</h3>
            <p className="text-gray-600">Check back soon for community resources.</p>
          </Card>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service: Service) => (
              <Link key={service.id} href={`/in-need/${service.id}`}>
                <Card className="h-full hover:shadow-lg transition-shadow">
                  <div className="p-6">
                    <div className="flex items-start justify-between mb-3">
                      <Badge variant="info">{service.type}</Badge>
                    </div>

                    <h3 className="text-lg font-bold text-gray-900 mb-2">
                      {service.organization?.name}
                    </h3>

                    <div className="space-y-2 text-sm text-gray-600">
                      <div className="flex items-start gap-2">
                        <Clock className="w-4 h-4 mt-0.5 flex-shrink-0" />
                        <span>{service.hours}</span>
                      </div>

                      {service.organization && (
                        <div className="flex items-start gap-2">
                          <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                          <span className="line-clamp-2">{service.organization.address}</span>
                        </div>
                      )}
                    </div>

                    {service.notes && (
                      <p className="mt-3 text-sm text-gray-600 line-clamp-2">{service.notes}</p>
                    )}
                  </div>
                </Card>
              </Link>
            ))}
          </div>
        )}
      </main>
    </div>
  )
}
