'use client'

import { MapContainer, TileLayer, Marker, Popup, useMapEvents } from 'react-leaflet'
import { Icon, LatLng } from 'leaflet'
import { formatDistanceToNow } from 'date-fns'
import { tr } from 'date-fns/locale'
import { Database } from '@/lib/database.types'

type Post = Database['public']['Tables']['posts']['Row'] & {
  profiles: {
    username: string | null
  } | null
}

interface MapViewProps {
  posts: Post[]
  onLocationSelect?: (lat: number, lng: number) => void
  selectedLocation?: { lat: number; lng: number } | null
}

// Custom poop emoji icon
const poopIcon = new Icon({
  iconUrl: 'data:image/svg+xml;base64,' + Buffer.from(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
      <text y="80" font-size="80">💩</text>
    </svg>
  `).toString('base64'),
  iconSize: [40, 40],
  iconAnchor: [20, 40],
  popupAnchor: [0, -40],
})

// Selected location icon (different color)
const selectedIcon = new Icon({
  iconUrl: 'data:image/svg+xml;base64,' + Buffer.from(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
      <text y="80" font-size="80">📍</text>
    </svg>
  `).toString('base64'),
  iconSize: [40, 40],
  iconAnchor: [20, 40],
  popupAnchor: [0, -40],
})

function LocationMarker({
  onLocationSelect,
}: {
  onLocationSelect?: (lat: number, lng: number) => void
}) {
  useMapEvents({
    click(e) {
      if (onLocationSelect) {
        onLocationSelect(e.latlng.lat, e.latlng.lng)
      }
    },
  })

  return null
}

export default function MapView({
  posts,
  onLocationSelect,
  selectedLocation,
}: MapViewProps) {
  // Default to Istanbul coordinates
  const defaultCenter: [number, number] = [41.0082, 28.9784]
  const defaultZoom = 12

  return (
    <MapContainer
      center={defaultCenter}
      zoom={defaultZoom}
      style={{ height: '100%', width: '100%' }}
      className="z-0"
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      {onLocationSelect && <LocationMarker onLocationSelect={onLocationSelect} />}

      {/* Selected location marker */}
      {selectedLocation && (
        <Marker
          position={[selectedLocation.lat, selectedLocation.lng]}
          icon={selectedIcon}
        >
          <Popup>
            <div className="text-center">
              <p className="font-semibold">Seçilen Konum</p>
              <p className="text-sm text-gray-600">
                {selectedLocation.lat.toFixed(6)}, {selectedLocation.lng.toFixed(6)}
              </p>
            </div>
          </Popup>
        </Marker>
      )}

      {/* Post markers */}
      {posts.map((post) => (
        <Marker
          key={post.id}
          position={[post.latitude, post.longitude]}
          icon={poopIcon}
        >
          <Popup maxWidth={300}>
            <div className="py-2">
              <div className="flex items-center justify-between mb-2">
                <span className="font-semibold text-gray-900">
                  {post.profiles?.username || 'Anonim'}
                </span>
                {post.rating && (
                  <span className="text-yellow-500">
                    {'⭐'.repeat(post.rating)}
                  </span>
                )}
              </div>
              <p className="text-gray-700 mb-2">{post.comment}</p>
              <p className="text-xs text-gray-500">
                {formatDistanceToNow(new Date(post.created_at), {
                  addSuffix: true,
                  locale: tr,
                })}
              </p>
            </div>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  )
}
