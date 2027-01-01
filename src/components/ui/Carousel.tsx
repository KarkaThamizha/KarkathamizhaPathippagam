import { Children, useCallback, useEffect, useRef, useState } from 'react'
import { LuChevronLeft, LuChevronRight } from 'react-icons/lu'
import type { CarouselProps } from '@/types'
import { cn } from '@/utils/cn'
import { IconButton } from './IconButton'

const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

/**
 * Scroll-snap carousel: swipe on touch, prev/next buttons for mouse and keyboard.
 * No autoplay, so nothing moves without the user asking.
 */
export const Carousel = ({ label, children, heading, itemClassName = 'basis-full', className }: CarouselProps) => {
  const trackRef = useRef<HTMLUListElement>(null)
  const [canPrev, setCanPrev] = useState(false)
  const [canNext, setCanNext] = useState(false)
  const slides = Children.toArray(children)

  const updateControls = useCallback(() => {
    const track = trackRef.current
    if (!track) return
    setCanPrev(track.scrollLeft > 4)
    setCanNext(track.scrollLeft + track.clientWidth < track.scrollWidth - 4)
  }, [])

  // ResizeObserver fires once on observe, which also sets the initial button state.
  useEffect(() => {
    const track = trackRef.current
    if (!track) return
    const observer = new ResizeObserver(updateControls)
    observer.observe(track)
    return () => observer.disconnect()
  }, [updateControls])

  const scroll = (direction: 1 | -1) => {
    const track = trackRef.current
    if (!track) return
    track.scrollBy({
      left: direction * track.clientWidth * 0.9,
      behavior: prefersReducedMotion() ? 'auto' : 'smooth',
    })
  }

  const showControls = canPrev || canNext

  return (
    <div role="region" aria-roledescription="carousel" aria-label={label} className={cn('min-w-0', className)}>
      {(heading || showControls) && (
        <div className="mb-4 flex items-center gap-3">
          <div className="min-w-0 flex-1">{heading}</div>
          {showControls && (
            <div className="flex shrink-0 gap-1">
              <IconButton
                icon={LuChevronLeft}
                label="Previous"
                variant="outline"
                size="sm"
                disabled={!canPrev}
                onClick={() => scroll(-1)}
              />
              <IconButton
                icon={LuChevronRight}
                label="Next"
                variant="outline"
                size="sm"
                disabled={!canNext}
                onClick={() => scroll(1)}
              />
            </div>
          )}
        </div>
      )}
      <ul
        ref={trackRef}
        onScroll={updateControls}
        className="scrollbar-none -mx-2 flex snap-x snap-mandatory overflow-x-auto overscroll-x-contain"
      >
        {slides.map((slide, index) => (
          <li
            key={index}
            aria-roledescription="slide"
            aria-label={`${index + 1} of ${slides.length}`}
            // `relative` keeps absolutely positioned descendants (e.g. sr-only text) clipped by the track.
            className={cn('relative min-w-0 shrink-0 snap-start px-2', itemClassName)}
          >
            {slide}
          </li>
        ))}
      </ul>
    </div>
  )
}
