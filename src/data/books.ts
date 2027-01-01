import type { Book, BookBadgeKind, BookFormat } from '@/types'
import { authors } from './authors'

// TODO(api): Mock data based on the old template. Remove once bookService reads from the API.

type BookSeed = Omit<Book, 'authorSlug' | 'authorName' | 'stock' | 'details'> & Partial<Pick<Book, 'stock'>>

const formats: BookFormat[] = ['paperback', 'paperback', 'hardcover', 'ebook']
const languages = ['Tamil', 'English', 'Tamil', 'Tamil']

/**
 * Completes a seed: author name/slug from the author id, plus deterministic stock and
 * bibliographic details so every book has a realistic detail page.
 */
const completeBook = (seed: BookSeed, index: number): Book => {
  const author = authors.find((a) => a.id === seed.authorId)
  if (!author) throw new Error(`Unknown author ${seed.authorId} for book ${seed.id}`)
  const format = formats[index % formats.length]
  const pages = 96 + ((index * 53) % 380)
  return {
    ...seed,
    authorSlug: author.slug,
    authorName: author.name,
    // Every 9th book is out of stock and every 5th is low on stock, so all states can be seen.
    stock: seed.stock ?? (index % 9 === 8 ? 0 : index % 5 === 4 ? 3 : 25 + index),
    details: {
      isbn: `978-93-${String(80000 + index * 137).padStart(5, '0')}-${(index * 7) % 10}`,
      pages,
      language: languages[index % languages.length],
      publisher: 'Karka Thamizha Pathippagam',
      format,
      dimensions: format === 'ebook' ? 'Digital' : format === 'hardcover' ? '23.4 × 15.6 × 2.4 cm' : '21.6 × 14 × 1.6 cm',
      weightGrams: format === 'ebook' ? 0 : Math.round(pages * (format === 'hardcover' ? 1.6 : 1.1)),
    },
  }
}

const blurb =
  'A warm, absorbing story about the people and places that shape us, told with humour and quiet wisdom.'

const featuredSeeds: BookSeed[] = [
  {
    id: 'b1',
    slug: 'parenting-early-years',
    title: 'Parenting: The Early Years',
    authorId: 'a3',
    description:
      'Practical, gentle guidance for the first five years: sleep, play, language and the small moments that matter most.',
    price: 449,
    originalPrice: 599,
    rating: 4.5,
    category: 'non-fiction',
    publishedAt: '2025-06-12',
    badges: ['bestseller'],
    collections: ['hero'],
  },
  {
    id: 'b2',
    slug: 'the-quiet-river',
    title: 'The Quiet River',
    authorId: 'a1',
    description:
      'Three generations of one family return to their village by the river and discover how much has changed, and how little.',
    price: 399,
    rating: 5,
    category: 'fiction',
    publishedAt: '2026-02-01',
    badges: ['new'],
    collections: ['hero', 'featured', 'bestsellers'],
    summary: [
      'After their grandmother’s death, three cousins return to the house by the river where they spent their childhood holidays. The house must be sold, but none of them is ready to let it go.',
      'Over one long monsoon week, old quarrels resurface, a family secret comes to light, and the river that once carried their paper boats rises higher every day.',
    ],
    stock: 4,
  },
  {
    id: 'b3',
    slug: 'songs-of-the-monsoon',
    title: 'Songs of the Monsoon',
    authorId: 'a2',
    description: 'A collection of poems that follow one year of seasons in a coastal town.',
    price: 249,
    rating: 4,
    category: 'poetry',
    publishedAt: '2025-09-20',
    collections: ['hero', 'featured'],
  },
  {
    id: 'b4',
    slug: 'a-walk-across-the-sun',
    title: 'A Walk Across the Sun',
    authorId: 'a4',
    description: blurb,
    price: 329,
    originalPrice: 399,
    rating: 4,
    category: 'fiction',
    publishedAt: '2024-11-05',
    badges: ['sale'],
    collections: ['spotlight', 'featured'],
  },
  {
    id: 'b5',
    slug: 'stories-for-little-hands',
    title: 'Stories for Little Hands',
    authorId: 'a3',
    description: 'Twelve short bedtime stories with bright illustrations for readers aged three to six.',
    price: 199,
    originalPrice: 249,
    rating: 4.5,
    category: 'children',
    publishedAt: '2025-03-15',
    badges: ['sale'],
    collections: ['spotlight', 'featured'],
  },
  {
    id: 'b6',
    slug: 'the-sleeping-city',
    title: 'The Sleeping City',
    authorId: 'a2',
    description: blurb,
    price: 379,
    originalPrice: 449,
    rating: 3.5,
    category: 'fiction',
    publishedAt: '2024-08-30',
    badges: ['sale'],
    collections: ['spotlight', 'featured'],
  },
  {
    id: 'b7',
    slug: 'a-thousand-splendid-miles',
    title: 'A Thousand Splendid Miles',
    authorId: 'a1',
    description: 'A journey across the country by train, and the strangers who become friends along the way.',
    price: 459,
    rating: 4.5,
    category: 'fiction',
    publishedAt: '2025-12-10',
    badges: ['bestseller'],
    collections: ['featured', 'bestsellers'],
  },
  {
    id: 'b8',
    slug: 'everyday-science',
    title: 'Everyday Science',
    authorId: 'a4',
    description: 'Clear explanations of the science behind cooking, weather, electricity and the human body.',
    price: 299,
    rating: 4,
    category: 'textbooks',
    publishedAt: '2025-01-22',
    collections: ['featured', 'bestsellers'],
  },
  {
    id: 'b9',
    slug: 'letters-from-madurai',
    title: 'Letters from Madurai',
    authorId: 'a1',
    description: blurb,
    price: 349,
    rating: 4,
    category: 'non-fiction',
    publishedAt: '2024-05-18',
    collections: ['featured'],
  },
  {
    id: 'b10',
    slug: 'the-kite-flyer',
    title: 'The Kite Flyer',
    authorId: 'a1',
    description:
      'Two boys, one kite and a friendship tested by a single summer. Meena Raman’s most loved novel.',
    price: 389,
    rating: 5,
    category: 'fiction',
    publishedAt: '2023-07-01',
    badges: ['bestseller'],
    collections: ['bestsellers'],
    summary: [
      'Two boys grow up side by side in a small town on the edge of the delta: one the son of a landowner, the other the son of the family’s cook. Every summer they build and fly kites together, and every summer the town gathers to watch the great kite contest.',
      'When one afternoon changes everything between them, the friendship they took for granted is tested by silence, distance and the weight of a single choice. Years later, a letter calls one of them home.',
      'Meena Raman’s most loved novel is a story about loyalty, guilt and the long road back to the people we have failed.',
    ],
  },
]

/* Extra catalogue entries so listing, filtering and pagination have enough to work with. */

const extraTitles: [title: string, category: string][] = [
  ['The Lighthouse Keeper’s Daughter', 'fiction'],
  ['Rain on Tin Roofs', 'poetry'],
  ['Mathematics Made Simple', 'textbooks'],
  ['The Elephant Who Could Not Sleep', 'children'],
  ['Kitchen Stories', 'non-fiction'],
  ['Midnight at the Market', 'fiction'],
  ['A Field Guide to Birds', 'non-fiction'],
  ['First Words, First Worlds', 'children'],
  ['Grammar Workbook: Level 2', 'textbooks'],
  ['The Salt Road', 'fiction'],
  ['Small Joys', 'poetry'],
  ['History of the Southern Kingdoms', 'non-fiction'],
  ['The Clever Crow', 'children'],
  ['Physics for Beginners', 'textbooks'],
  ['The Last Train Home', 'fiction'],
  ['Notes from a Garden', 'non-fiction'],
  ['Twelve Moons', 'poetry'],
  ['The Paper Boat', 'children'],
  ['Chemistry Essentials', 'textbooks'],
  ['House of Many Doors', 'fiction'],
  ['Walking the Western Ghats', 'non-fiction'],
  ['Under the Banyan Tree', 'fiction'],
  ['Counting with Kittens', 'children'],
  ['Selected Verses', 'poetry'],
  ['English Composition Guide', 'textbooks'],
  ['The Weaver’s Song', 'fiction'],
]

const extraAuthors = ['a1', 'a2', 'a3', 'a4', 'a5', 'a6']
const ratings = [3, 3.5, 4, 4.5, 5]

const toSlug = (title: string) =>
  title
    .toLowerCase()
    .replace(/[’']/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')

const extraSeeds: BookSeed[] = extraTitles.map(([title, category], index) => {
  const price = 149 + ((index * 37) % 450)
  const onSale = index % 4 === 0
  const badges: BookBadgeKind[] = onSale ? ['sale'] : index % 7 === 0 ? ['new'] : []
  const month = String((index % 12) + 1).padStart(2, '0')
  return {
    id: `b${index + 11}`,
    slug: toSlug(title),
    title,
    authorId: extraAuthors[index % extraAuthors.length],
    description: blurb,
    price,
    originalPrice: onSale ? price + 100 : undefined,
    rating: ratings[index % ratings.length],
    category,
    publishedAt: `${2022 + (index % 4)}-${month}-15`,
    badges,
  }
})

export const books: Book[] = [...featuredSeeds, ...extraSeeds].map(completeBook)
