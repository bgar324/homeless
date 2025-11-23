'use client'

import { MapPin } from 'lucide-react'

interface MapProps {
  lat?: number | null
  lng?: number | null
  address: string
  className?: string
}

export const Map = ({ lat, lng, address, className }: MapProps) => {
  if (!lat || !lng) {
    return (
      <div className={`bg-gray-100 rounded-lg p-6 ${className}`}>
        <div className="flex items-center justify-center text-gray-500">
          <MapPin className="w-6 h-6 mr-2" />
          <span>{address}</span>
        </div>
      </div>
    )
  }

  const mapUrl = `https://www.openstreetmap.org/export/embed.html?bbox=${lng - 0.01},${lat - 0.01},${lng + 0.01},${lat + 0.01}&layer=mapnik&marker=${lat},${lng}`

  return (
    <div className={`rounded-lg overflow-hidden ${className}`}>
      <iframe
        width="100%"
        height="300"
        frameBorder="0"
        scrolling="no"
        marginHeight={0}
        marginWidth={0}
        src={mapUrl}
        className="border-0"
      />
      <div className="bg-gray-50 p-3 border-t border-gray-200">
        <div className="flex items-center text-sm text-gray-600">
          <MapPin className="w-4 h-4 mr-2 flex-shrink-0" />
          <span>{address}</span>
        </div>
      </div>
    </div>
  )
}
