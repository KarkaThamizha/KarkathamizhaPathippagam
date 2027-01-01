import { Input } from '@/components/ui'
import { content } from '@/config/content'
import type { ContactFieldsProps } from '@/types'

const text = content.checkout.contact

export const ContactFields = ({ field }: ContactFieldsProps) => (
  <div className="grid gap-4 sm:grid-cols-2">
    <Input
      {...field('contact.email')}
      label={`${text.email} *`}
      type="email"
      autoComplete="email"
      inputMode="email"
      required
      hint={text.emailHint}
    />
    <Input
      {...field('contact.phone')}
      label={`${text.phone} *`}
      type="tel"
      autoComplete="tel-national"
      inputMode="numeric"
      required
      prefix="+91"
      hint={text.phoneHint}
    />
  </div>
)
