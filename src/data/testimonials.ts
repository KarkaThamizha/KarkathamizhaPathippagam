import type { Testimonial } from '@/types'

// TODO(api): Mock data. Remove once testimonialService reads from the API.
export const testimonials: Testimonial[] = [
  {
    id: 't1',
    name: 'Priya S.',
    role: 'Teacher',
    quote: 'Beautifully printed books and quick delivery. My students love the children’s collection.',
  },
  {
    id: 't2',
    name: 'Karthik R.',
    role: 'Reader',
    quote: 'I discovered three new favourite authors here. The recommendations are always thoughtful.',
  },
  {
    id: 't3',
    name: 'Lakshmi V.',
    role: 'Librarian',
    quote: 'A reliable publisher with a catalogue that keeps getting better every year.',
  },
]
