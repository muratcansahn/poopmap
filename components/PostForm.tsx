'use client'

import { useState } from 'react'
import { useAuth } from '@/lib/auth-context'

interface PostFormProps {
  selectedLocation: { lat: number; lng: number } | null
  onPostCreated: () => void
  onCancel: () => void
}

export default function PostForm({
  selectedLocation,
  onPostCreated,
  onCancel,
}: PostFormProps) {
  const { user } = useAuth()
  const [comment, setComment] = useState('')
  const [rating, setRating] = useState<number>(3)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!selectedLocation) {
      setError('Please select a location on the map')
      return
    }

    setLoading(true)
    setError('')

    try {
      const response = await fetch('/api/posts', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          latitude: selectedLocation.lat,
          longitude: selectedLocation.lng,
          comment: comment.trim(),
          rating,
        }),
      })

      if (!response.ok) {
        throw new Error('Failed to create post')
      }

      setComment('')
      setRating(3)
      onPostCreated()
    } catch (err: any) {
      setError(err.message || 'An error occurred')
    } finally {
      setLoading(false)
    }
  }

  if (!selectedLocation) {
    return (
      <div className="bg-white rounded-lg shadow-lg p-6">
        <div className="text-center text-gray-500">
          <p className="text-4xl mb-4">📍</p>
          <p>Select a location on the map</p>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <h3 className="text-xl font-bold mb-4 text-gray-900">💩 Create New Post</h3>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Location
          </label>
          <div className="bg-gray-50 px-3 py-2 rounded-lg text-sm text-gray-600">
            {selectedLocation.lat.toFixed(6)}, {selectedLocation.lng.toFixed(6)}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Experience Rating
          </label>
          <div className="flex items-center space-x-2">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                type="button"
                onClick={() => setRating(star)}
                className={`text-3xl ${
                  star <= rating ? 'text-yellow-500' : 'text-gray-300'
                } hover:scale-110 transition-transform`}
              >
                ⭐
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Comment
          </label>
          <textarea
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 resize-none text-gray-900 placeholder:text-gray-500"
            placeholder="Share your experience..."
            rows={4}
            required
            maxLength={500}
          />
          <div className="text-xs text-gray-500 text-right mt-1">
            {comment.length}/500
          </div>
        </div>

        {error && (
          <div className="bg-red-50 text-red-600 px-3 py-2 rounded-lg text-sm">
            {error}
          </div>
        )}

        <div className="flex space-x-2">
          <button
            type="submit"
            disabled={loading}
            className="flex-1 bg-amber-600 hover:bg-amber-700 text-white font-semibold py-2 px-4 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? 'Posting...' : '💩 Share'}
          </button>
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  )
}
