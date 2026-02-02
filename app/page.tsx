'use client'

import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { useAuth } from '@/lib/auth-context'
import MapContainer from '@/components/MapContainer'
import PostForm from '@/components/PostForm'
import AuthModal from '@/components/AuthModal'
import { Database } from '@/lib/database.types'

type Post = Database['public']['Tables']['posts']['Row'] & {
  profiles: {
    username: string | null
  } | null
}

export default function Home() {
  const { user, signOut, loading: authLoading } = useAuth()
  const [posts, setPosts] = useState<Post[]>([])
  const [selectedLocation, setSelectedLocation] = useState<{
    lat: number
    lng: number
  } | null>(null)
  const [showAuthModal, setShowAuthModal] = useState(false)
  const [showPostForm, setShowPostForm] = useState(false)
  const [loading, setLoading] = useState(true)
  const supabase = createClient()

  // Fetch posts
  const fetchPosts = async () => {
    try {
      const response = await fetch('/api/posts')
      const { data } = await response.json()
      setPosts(data || [])
    } catch (error) {
      console.error('Error fetching posts:', error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchPosts()

    // Subscribe to realtime changes
    const channel = supabase
      .channel('posts-channel')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'posts',
        },
        (payload) => {
          console.log('Realtime change:', payload)
          fetchPosts() // Refetch posts when there's a change
        }
      )
      .subscribe()

    return () => {
      supabase.removeChannel(channel)
    }
  }, [])

  const handleLocationSelect = (lat: number, lng: number) => {
    setSelectedLocation({ lat, lng })
    setShowPostForm(true)
  }

  const handlePostCreated = () => {
    setShowPostForm(false)
    setSelectedLocation(null)
    fetchPosts()
  }

  const handleCancelPost = () => {
    setShowPostForm(false)
    setSelectedLocation(null)
  }

  if (authLoading || loading) {
    return (
      <div className="h-screen w-screen flex items-center justify-center bg-gradient-to-br from-amber-50 to-orange-100">
        <div className="text-center">
          <div className="text-6xl mb-4 animate-bounce">💩</div>
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-amber-600 mx-auto mb-4"></div>
          <p className="text-gray-600 text-lg">Loading...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="h-screen w-screen flex flex-col">
      {/* Header */}
      <header className="bg-gradient-to-r from-amber-500 to-orange-500 text-white shadow-lg z-10">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <span className="text-4xl">💩</span>
              <div>
                <h1 className="text-2xl font-bold">Poop Map</h1>
                <p className="text-xs text-amber-100">
                  World Bathroom Experiences Map
                </p>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <div className="text-sm text-amber-100">
                <span className="font-semibold">{posts.length}</span> experiences shared
              </div>
              {user ? (
                <div className="flex items-center space-x-3">
                  <span className="text-sm">👤 Welcome!</span>
                  <button
                    onClick={() => signOut()}
                    className="bg-white text-amber-600 px-4 py-2 rounded-lg font-semibold hover:bg-amber-50 transition-colors"
                  >
                    Logout
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => setShowAuthModal(true)}
                  className="bg-white text-amber-600 px-4 py-2 rounded-lg font-semibold hover:bg-amber-50 transition-colors"
                >
                  Sign In / Sign Up
                </button>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Main content */}
      <div className="flex-1 flex relative">
        {/* Map */}
        <div className="flex-1 relative">
          <MapContainer
            posts={posts}
            onLocationSelect={handleLocationSelect}
            selectedLocation={selectedLocation}
          />

          {/* Info overlay */}
          {!user && (
            <div className="absolute bottom-6 left-6 right-6 bg-white rounded-lg shadow-xl p-4 z-[1000] max-w-md">
              <h3 className="font-bold text-lg mb-2 text-gray-900">🗺️ How to Use?</h3>
              <ol className="text-sm text-gray-800 space-y-1">
                <li>1. Click on the map to select a location</li>
                <li>2. Share your experience and rating</li>
                <li>3. View others' posts on the map</li>
                <li>4. Optional: Sign in to edit your posts</li>
              </ol>
            </div>
          )}
        </div>

        {/* Sidebar */}
        {showPostForm && (
          <div className="w-96 bg-gray-50 shadow-xl z-[1000] overflow-y-auto">
            <div className="p-4">
              <PostForm
                selectedLocation={selectedLocation}
                onPostCreated={handlePostCreated}
                onCancel={handleCancelPost}
              />
            </div>
          </div>
        )}
      </div>

      {/* Auth Modal */}
      {showAuthModal && <AuthModal onClose={() => setShowAuthModal(false)} />}
    </div>
  )
}
