import type { SocialLinksProps, SocialLinksSize } from '@/types'
import { cn } from '@/utils/cn'
import { socialIcons } from './socialIcons'

const sizes: Record<SocialLinksSize, string> = {
  sm: 'size-9',
  md: 'size-10',
}

export const SocialLinks = ({ links, size = 'md', className }: SocialLinksProps) => (
  <ul className={cn('flex flex-wrap gap-2', className)}>
    {links.map(({ platform, url, label }) => {
      const SocialIcon = socialIcons[platform]
      return (
        <li key={platform}>
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${label} (opens in a new tab)`}
            title={label}
            className={cn(
              'grid place-items-center rounded-pill border border-current/25 transition-colors hover:border-current hover:bg-current/10',
              sizes[size],
            )}
          >
            <SocialIcon aria-hidden="true" className="size-4" />
          </a>
        </li>
      )
    })}
  </ul>
)
