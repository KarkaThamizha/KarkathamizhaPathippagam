import type { Author } from '@/types'

// TODO(api): Mock data. Remove once authorService reads from the API.
export const authors: Author[] = [
  {
    id: 'a1',
    slug: 'meena-raman',
    name: 'Meena Raman',
    bio: 'Novelist and essayist writing about family, memory and the changing face of small towns.',
    socialLinks: [
      { platform: 'facebook', url: 'https://facebook.com/', label: 'Meena Raman on Facebook' },
      { platform: 'twitter', url: 'https://x.com/', label: 'Meena Raman on X (Twitter)' },
      { platform: 'linkedin', url: 'https://linkedin.com/', label: 'Meena Raman on LinkedIn' },
    ],
  },
  { id: 'a2', slug: 'arun-kumar', name: 'Arun Kumar', socialLinks: [] },
  { id: 'a3', slug: 'kavitha-selvan', name: 'Kavitha Selvan', socialLinks: [] },
  { id: 'a4', slug: 's-ramesh', name: 'S. Ramesh', socialLinks: [] },
  { id: 'a5', slug: 'divya-krishnan', name: 'Divya Krishnan', socialLinks: [] },
  { id: 'a6', slug: 'prakash-murugan', name: 'Prakash Murugan', socialLinks: [] },
]
