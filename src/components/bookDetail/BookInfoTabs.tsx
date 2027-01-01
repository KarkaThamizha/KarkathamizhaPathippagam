import { Tabs } from '@/components/ui'
import { content } from '@/config/content'
import type { BookInfoTabsProps } from '@/types'
import { BookDetailsList } from './BookDetailsList'

const text = content.bookDetail

/** "Summary" and "Additional information" tabs. */
export const BookInfoTabs = ({ book }: BookInfoTabsProps) => {
  const paragraphs = book.summary?.length ? book.summary : [book.description]

  return (
    <Tabs
      label={text.tabsLabel}
      tabs={[
        {
          id: 'summary',
          label: text.summaryTab,
          content: (
            <div className="flex max-w-prose flex-col gap-4 leading-relaxed">
              {paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          ),
        },
        { id: 'details', label: text.detailsTab, content: <BookDetailsList book={book} /> },
      ]}
    />
  )
}
