'use client'

import { formatDistanceToNow } from 'date-fns'
import { enUS } from 'date-fns/locale'
import { Database } from '@/lib/database.types'

type Post = Database['public']['Tables']['posts']['Row'] & {
  profiles: {
    username: string | null
  } | null
}

interface PostListProps {
  posts: Post[]
  onPostClick: (post: Post) => void
}

export default function PostList({ posts, onPostClick }: PostListProps) {
  if (posts.length === 0) {
    return (
      <div className="text-center py-8 text-gray-500">
        <p className="text-4xl mb-4">🤷‍♂️</p>
        <p>No posts yet</p>
        <p className="text-sm mt-2">Be the first to share!</p>
      </div>
    )
  }

  return (
    <div className="space-y-3">
      <h3 className="font-bold text-lg mb-3 text-gray-900">
        Recent Posts ({posts.length})
      </h3>
      {posts.map((post) => (
        <button
          key={post.id}
          onClick={() => onPostClick(post)}
          className="w-full bg-white rounded-lg p-4 shadow hover:shadow-md transition-shadow text-left border border-gray-100 hover:border-amber-200"
        >
          <div className="flex items-start justify-between mb-2">
            <div className="flex items-center space-x-2">
              <span className="text-2xl">💩</span>
              <span className="font-semibold text-gray-900">
                {post.profiles?.username || 'Anonymous'}
              </span>
            </div>
            {post.rating && (
              <span className="text-yellow-500 text-sm">
                {'⭐'.repeat(post.rating)}
              </span>
            )}
          </div>
          <p className="text-gray-700 text-sm mb-2 line-clamp-2">
            {post.comment}
          </p>
          <div className="flex items-center justify-between text-xs text-gray-500">
            <span>
              {formatDistanceToNow(new Date(post.created_at), {
                addSuffix: true,
                locale: enUS,
              })}
            </span>
            <span className="text-gray-400">
              📍 {post.latitude.toFixed(2)}, {post.longitude.toFixed(2)}
            </span>
          </div>
        </button>
      ))}
    </div>
  )
}
