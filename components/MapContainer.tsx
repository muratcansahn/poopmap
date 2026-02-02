'use client'

import { useEffect, useState } from 'react'
import dynamic from 'next/dynamic'
import { Database } from '@/lib/database.types'

// Leaflet CSS import
import 'leaflet/dist/leaflet.css'

// Dynamic import to avoid SSR issues with Leaflet
const MapComponentDynamic = dynamic(() => import('./MapView'), {
  ssr: false,
  loading: () => (
    <div className="h-full w-full flex items-center justify-center bg-gray-100">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-amber-600 mx-auto mb-4"></div>
        <p className="text-gray-600">Harita yükleniyor...</p>
      </div>
    </div>
  ),
})

type Post = Database['public']['Tables']['posts']['Row'] & {
  profiles: {
    username: string | null
  } | null
}

interface MapContainerProps {
  posts: Post[]
  onLocationSelect?: (lat: number, lng: number) => void
  selectedLocation?: { lat: number; lng: number } | null
}

export default function MapContainer({
  posts,
  onLocationSelect,
  selectedLocation,
}: MapContainerProps) {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return (
      <div className="h-full w-full flex items-center justify-center bg-gray-100">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-amber-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Harita hazırlanıyor...</p>
        </div>
      </div>
    )
  }

  return (
    <MapComponentDynamic
      posts={posts}
      onLocationSelect={onLocationSelect}
      selectedLocation={selectedLocation}
    />
  )
}
