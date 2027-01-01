import { useState } from 'react'
import { LuShare2 } from 'react-icons/lu'
import { Button } from '@/components/ui'
import { content } from '@/config/content'
import type { ShareButtonProps } from '@/types'

const text = content.bookDetail

/** Uses the device share sheet when available, otherwise copies the link to the clipboard. */
export const ShareButton = ({ title, url }: ShareButtonProps) => {
  const [status, setStatus] = useState('')

  const share = async () => {
    const shareUrl = url ?? window.location.href
    try {
      if (navigator.share) {
        await navigator.share({ title, url: shareUrl })
        return
      }
      await navigator.clipboard.writeText(shareUrl)
      setStatus(text.linkCopied)
    } catch (error) {
      // The user closing the share sheet is not an error.
      if (error instanceof DOMException && error.name === 'AbortError') return
      setStatus(text.shareFailed)
    }
  }

  return (
    <div className="flex flex-col gap-1">
      <Button variant="ghost" onClick={() => void share()}>
        <LuShare2 aria-hidden="true" className="size-4" />
        {text.share}
      </Button>
      <p role="status" className="text-xs text-muted-foreground empty:hidden">
        {status}
      </p>
    </div>
  )
}
