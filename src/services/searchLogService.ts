import { storage, storageKeys } from '@/utils/storage'
import { currentToken } from './centralLogin'

const apiUrl = (import.meta.env.VITE_API_URL ?? '').trim()

/**
 * A visitor without a login gets a random, signed number from the API with the first search. Sent back with the next
 * search, it tells the search history that both come from the same browser. It says nothing about the person.
 */
const VISITOR_HEADER = 'x-visitor'

/**
 * Reports a search to the search history. This website still searches its own sample books, so the API can't see it.
 * TODO(api): remove this when `bookService` searches through the API, which records by itself.
 * A problem here is never shown: the search itself has worked.
 */
export const recordSearch = async (keyword: string, resultCount: number): Promise<void> => {
  if (!apiUrl) return
  try {
    const token = await currentToken()
    const visitor = storage.get(storageKeys.searchVisitor)
    const response = await fetch(`${apiUrl}SearchLog/Record`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(token && { Authorization: `Bearer ${token}` }),
        ...(visitor && { [VISITOR_HEADER]: visitor }),
      },
      body: JSON.stringify({ keyword, type: 'Books', resultCount }),
    })
    const key = response.headers.get(VISITOR_HEADER)
    if (key) storage.set(storageKeys.searchVisitor, key)
  } catch {
    // Not reachable: this search is missing in the history.
  }
}
