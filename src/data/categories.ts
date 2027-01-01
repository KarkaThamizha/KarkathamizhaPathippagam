import type { Category } from '@/types'

// TODO(content): Placeholder catalogue. Replace with the real categories (or load them from the API).
export const categories: Category[] = [
  {
    slug: 'fiction',
    name: 'Fiction',
    description: 'Novels and short stories, from family sagas to page-turning mysteries.',
  },
  {
    slug: 'non-fiction',
    name: 'Non-fiction',
    description: 'Essays, memoirs, history and practical guides.',
  },
  {
    slug: 'poetry',
    name: 'Poetry',
    description: 'Collections from new and celebrated poets.',
  },
  {
    slug: 'children',
    name: 'Children',
    description: 'Picture books, bedtime stories and first chapter books.',
  },
  {
    slug: 'textbooks',
    name: 'Textbooks',
    description: 'Study guides and textbooks for school and college.',
  },
]
