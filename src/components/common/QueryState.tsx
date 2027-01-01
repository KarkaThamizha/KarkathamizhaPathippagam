import { Alert, Button } from '@/components/ui'
import { content } from '@/config/content'
import type { QueryStateProps } from '@/types'

/** Renders loading, error and empty states for a TanStack Query result, then `children(data)`. */
export const QueryState = <T,>({
  query,
  children,
  loading = null,
  isEmpty,
  empty = null,
  errorTitle = content.states.errorTitle,
}: QueryStateProps<T>) => {
  if (query.isPending) {
    return <div aria-busy="true">{loading}</div>
  }

  if (query.isError) {
    return (
      <Alert
        variant="error"
        title={errorTitle}
        action={
          <Button variant="outline" size="sm" onClick={() => void query.refetch()}>
            {content.states.retry}
          </Button>
        }
      />
    )
  }

  if (isEmpty?.(query.data)) {
    return <>{empty}</>
  }

  return <>{children(query.data)}</>
}
