import { createServerSupabaseClient } from '@/lib/supabase/server'
import { requireRole } from '@/app/actions/auth'
import { Card } from '@/app/components/ui/Card'
import { Button } from '@/app/components/ui/Button'
import { Breadcrumbs } from '@/app/components/ui/Breadcrumbs'
import { Plus, Heart, Clock, MapPin } from 'lucide-react'
import Link from 'next/link'
import { ROUTES } from '@/lib/constants'

export default async function OrgServicesPage() {
  const { user } = await requireRole(['org'])

  const supabase = await createServerSupabaseClient()

  const { data: org } = await supabase
    .from('organizations')
    .select('id')
    .eq('user_id', user.id)
    .single()

  const { data: services } = await supabase
    .from('services')
    .select('*')
    .eq('org_id', org?.id || '')
    .order('created_at', { ascending: false })

  return (
    <div className="min-h-screen bg-gray-50 pt-16">
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <Breadcrumbs className="mb-4" />
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Services</h1>
              <p className="text-gray-600 mt-1">Manage services you offer to the community</p>
            </div>
            <Link href={ROUTES.org.newService}>
            <Button>
              <Plus className="w-4 h-4 mr-2" />
              Add Service
            </Button>
          </Link>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        {!services || services.length === 0 ? (
          <Card className="p-12 text-center">
            <Heart className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">No Services Posted</h3>
            <p className="text-gray-600 mb-4">Start by adding your first service</p>
            <Link href={ROUTES.org.newService}>
              <Button>Add First Service</Button>
            </Link>
          </Card>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service) => (
              <Card key={service.id} className="p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-3">{service.type}</h3>

                <div className="space-y-2 text-sm text-gray-600">
                  <div className="flex items-start gap-2">
                    <Clock className="w-4 h-4 mt-0.5 flex-shrink-0" />
                    <span>{service.hours}</span>
                  </div>

                  {service.rules && (
                    <div className="text-xs bg-gray-50 p-2 rounded">
                      {service.rules}
                    </div>
                  )}
                </div>
              </Card>
            ))}
          </div>
        )}
      </main>
    </div>
  )
}
