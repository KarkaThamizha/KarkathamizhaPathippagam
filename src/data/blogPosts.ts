import type { BlogPost } from '@/types'

// TODO(api): Mock data. Remove once blogService reads from the API.
export const blogPosts: BlogPost[] = [
  {
    id: 'p1',
    slug: 'chennai-book-fair-highlights',
    title: 'Highlights from this year’s book fair',
    excerpt:
      'New releases, packed author sessions and the titles readers could not stop talking about. Here is our round-up.',
    publishedAt: '2026-01-18',
    commentCount: 6,
  },
  {
    id: 'p2',
    slug: 'reading-with-children',
    title: 'Five ways to build a reading habit with children',
    excerpt:
      'Small, daily rituals make the biggest difference. Our editors share what worked in their own homes.',
    publishedAt: '2025-11-02',
    commentCount: 48,
  },
  {
    id: 'p3',
    slug: 'meet-meena-raman',
    title: 'In conversation with Meena Raman',
    excerpt: 'The author of The Quiet River talks about memory, family and writing in two languages.',
    publishedAt: '2025-08-10',
    commentCount: 24,
  },
]
