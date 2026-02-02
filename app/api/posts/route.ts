import { createClient } from '@/lib/supabase/server'
import { NextResponse } from 'next/server'

export async function POST(request: Request) {
  try {
    const supabase = await createClient()
    const {
      data: { user },
    } = await supabase.auth.getUser()

    const body = await request.json()
    const { latitude, longitude, comment, rating } = body

    // Validation
    if (!latitude || !longitude || !comment) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    if (typeof latitude !== 'number' || typeof longitude !== 'number') {
      return NextResponse.json(
        { error: 'Invalid coordinates' },
        { status: 400 }
      )
    }

    if (rating && (rating < 1 || rating > 5)) {
      return NextResponse.json(
        { error: 'Rating must be between 1 and 5' },
        { status: 400 }
      )
    }

    // Insert post
    const { data, error } = await supabase
      .from('posts')
      .insert({
        user_id: user?.id || null,
        latitude,
        longitude,
        comment: comment.trim(),
        rating: rating || null,
      })
      .select()
      .single()

    if (error) {
      console.error('Supabase error:', error)
      return NextResponse.json(
        { error: 'Failed to create post', details: error.message, code: error.code },
        { status: 500 }
      )
    }

    return NextResponse.json({ data }, { status: 201 })
  } catch (error) {
    console.error('Error creating post:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

export async function GET(request: Request) {
  try {
    const supabase = await createClient()

    // Get all posts (profile bilgisi olmadan, çünkü foreign key yok)
    const { data: posts, error } = await supabase
      .from('posts')
      .select('*')
      .order('created_at', { ascending: false })

    if (error) {
      console.error('Supabase error:', error)
      return NextResponse.json(
        { error: 'Failed to fetch posts' },
        { status: 500 }
      )
    }

    // Her post için username'i manuel olarak çek
    const postsWithProfiles = await Promise.all(
      posts.map(async (post) => {
        if (post.user_id) {
          const { data: profile } = await supabase
            .from('profiles')
            .select('username')
            .eq('id', post.user_id)
            .single()
          
          return {
            ...post,
            profiles: profile || { username: 'Anonim' }
          }
        }
        return {
          ...post,
          profiles: { username: 'Anonim' }
        }
      })
    )

    return NextResponse.json({ data: postsWithProfiles })
  } catch (error) {
    console.error('Error fetching posts:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
