import { blogPosts } from '@/data/blogPosts'
import type { BlogPost } from '@/types'
import { mockResponse } from './mockDelay'

// TODO(api): Replace with an HTTP call, e.g. GET /posts?limit=n.
export const blogService = {
  getLatest: (limit: number): Promise<BlogPost[]> =>
    mockResponse(
      [...blogPosts].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt)).slice(0, limit),
    ),
}
