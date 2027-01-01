import { LuMessageCircle } from 'react-icons/lu'
import { Link } from 'react-router'
import { ImageWithFallback } from '@/components/ui'
import { toBlogPost } from '@/routes/paths'
import type { BlogPostCardProps } from '@/types'
import { cn } from '@/utils/cn'
import { formatDate } from '@/utils/format'

export const BlogPostCard = ({ post, className }: BlogPostCardProps) => {
  const date = new Date(post.publishedAt)

  return (
    <article
      className={cn(
        'group relative flex h-full flex-col overflow-hidden rounded-card border border-border bg-surface sm:flex-row',
        className,
      )}
    >
      <div className="relative aspect-video shrink-0 bg-secondary sm:aspect-square sm:w-40">
        <ImageWithFallback
          src={post.imageUrl}
          alt=""
          className="size-full object-cover"
          fallback={<div className="size-full bg-gradient-to-br from-secondary to-primary/30" />}
        />
        <time
          dateTime={post.publishedAt}
          className="absolute top-3 left-3 flex flex-col items-center rounded-control bg-surface px-2.5 py-1 leading-none shadow-card"
        >
          <span className="text-lg font-bold">{date.getDate().toString().padStart(2, '0')}</span>
          <span className="text-xs text-muted-foreground uppercase">{formatDate(post.publishedAt, { month: 'short' })}</span>
        </time>
      </div>
      <div className="flex min-w-0 flex-col gap-2 p-4">
        <h3 className="line-clamp-2 font-heading text-base leading-snug font-semibold">
          <Link to={toBlogPost(post.slug)} className="after:absolute after:inset-0 hover:text-link">
            {post.title}
          </Link>
        </h3>
        <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
          <LuMessageCircle aria-hidden="true" className="size-3.5" />
          {post.commentCount} comments
        </p>
        <p className="line-clamp-3 text-sm text-muted-foreground">{post.excerpt}</p>
      </div>
    </article>
  )
}
