import { createServerSupabaseClient } from '@/lib/supabase/server'
import { requireRole } from '@/app/actions/auth'
import { Card } from '@/app/components/ui/Card'
import { Badge } from '@/app/components/ui/Badge'
import { Map } from '@/app/components/Map'
import { ArrowLeft, Clock, MapPin, AlertTriangle, Info } from 'lucide-react'
import Link from 'next/link'
import { notFound } from 'next/navigation'

export default async function ServiceDetailPage({ params }: { params: Promise<{ id: string }> }) {
  await requireRole(['client'])

  const { id } = await params
  const supabase = await createServerSupabaseClient()

  const { data: service } = await supabase
    .from('services')
    .select(`
      *,
      organization:organizations(*)
    `)
    .eq('id', id)
    .single()

  if (!service) {
    notFound()
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 py-6">
          <Link
            href="/in-need"
            className="inline-flex items-center text-orange-600 hover:text-orange-700 mb-4"
          >
            <ArrowLeft className="w-4 h-4 mr-1" />
            Back to Services
          </Link>
          <h1 className="text-3xl font-bold text-gray-900">{service.organization?.name}</h1>
          <Badge variant="info" className="mt-2">{service.type}</Badge>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-8">
        <div className="space-y-6">
          <Card className="p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Hours</h2>
            <div className="flex items-start gap-3">
              <Clock className="w-5 h-5 text-gray-600 mt-0.5" />
              <p className="text-gray-700">{service.hours}</p>
            </div>
          </Card>

          {service.rules && (
            <Card className="p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                <AlertTriangle className="w-5 h-5" />
                Rules & Requirements
              </h2>
              <p className="text-gray-700 whitespace-pre-wrap">{service.rules}</p>
            </Card>
          )}

          {service.notes && (
            <Card className="p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                <Info className="w-5 h-5" />
                Additional Information
              </h2>
              <p className="text-gray-700 whitespace-pre-wrap">{service.notes}</p>
            </Card>
          )}

          {service.organization && (
            <Card className="p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                <MapPin className="w-5 h-5" />
                Location
              </h2>
              <Map
                lat={service.lat}
                lng={service.lng}
                address={service.organization.address}
              />
            </Card>
          )}
        </div>
      </main>
    </div>
  )
}
