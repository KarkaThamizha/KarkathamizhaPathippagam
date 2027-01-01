import { useState } from 'react'
import type { ImageWithFallbackProps } from '@/types'

/** An <img> that renders `fallback` when the source is missing or fails to load. */
export const ImageWithFallback = ({ src, fallback, onError, loading = 'lazy', ...props }: ImageWithFallbackProps) => {
  const [failedSrc, setFailedSrc] = useState<string | null>(null)

  // Comparing with the failed URL (instead of a boolean) resets automatically when `src` changes.
  if (!src || failedSrc === src) {
    return <>{fallback}</>
  }

  return (
    <img
      src={src}
      loading={loading}
      decoding="async"
      onError={(event) => {
        setFailedSrc(src)
        onError?.(event)
      }}
      {...props}
    />
  )
}
