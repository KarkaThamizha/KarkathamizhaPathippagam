import { useCallback, useEffect, useMemo, useReducer, useRef } from 'react'
import type { Book, CartContextValue, ProviderProps, RemovedCartLine } from '@/types'
import { emptyCart, maxQuantityFor, parseStoredCart } from '@/utils/cart'
import { storage, storageKeys } from '@/utils/storage'
import { CartContext } from './CartContext'
import { cartReducer } from './cartReducer'

const readStoredCart = () => parseStoredCart(storage.getJSON(storageKeys.cart) ?? emptyCart)

/**
 * Client-side cart, saved in the browser and kept in sync across tabs.
 * TODO(api): Sync with a server cart once accounts exist.
 */
export const CartProvider = ({ children }: ProviderProps) => {
  const [state, dispatch] = useReducer(cartReducer, undefined, readStoredCart)
  // Latest state for callbacks that need to compute a result synchronously (e.g. addItem).
  const stateRef = useRef(state)

  useEffect(() => {
    stateRef.current = state
    storage.setJSON(storageKeys.cart, state)
  }, [state])

  // Another tab changed the cart: take its version.
  useEffect(() => {
    const handleStorage = (event: StorageEvent) => {
      if (event.key !== storageKeys.cart) return
      try {
        dispatch({ type: 'replace', state: parseStoredCart(event.newValue ? JSON.parse(event.newValue) : null) })
      } catch {
        dispatch({ type: 'replace', state: emptyCart })
      }
    }
    window.addEventListener('storage', handleStorage)
    return () => window.removeEventListener('storage', handleStorage)
  }, [])

  const addItem = useCallback((book: Book, quantity = 1) => {
    const current = stateRef.current.lines.find((line) => line.bookId === book.id)?.quantity ?? 0
    const max = maxQuantityFor(book)
    const next = Math.min(current + quantity, max)
    const added = Math.max(0, next - current)
    if (added > 0) {
      dispatch({ type: 'set-quantity', bookId: book.id, quantity: next })
      stateRef.current = {
        ...stateRef.current,
        lines: current
          ? stateRef.current.lines.map((line) => (line.bookId === book.id ? { ...line, quantity: next } : line))
          : [...stateRef.current.lines, { bookId: book.id, quantity: next }],
      }
    }
    return { added, quantity: Math.max(current, next), limited: added < quantity }
  }, [])

  const setQuantity = useCallback((bookId: string, quantity: number) => {
    dispatch({ type: 'set-quantity', bookId, quantity })
  }, [])

  const removeItem = useCallback((bookId: string): RemovedCartLine | null => {
    const index = stateRef.current.lines.findIndex((line) => line.bookId === bookId)
    if (index === -1) return null
    const removed = { line: stateRef.current.lines[index], index }
    dispatch({ type: 'remove', bookId })
    return removed
  }, [])

  const restoreLine = useCallback((removed: RemovedCartLine) => dispatch({ type: 'restore', ...removed }), [])
  const clear = useCallback(() => dispatch({ type: 'clear' }), [])
  const retainBooks = useCallback((bookIds: string[]) => dispatch({ type: 'retain', bookIds }), [])
  const applyCoupon = useCallback((code: string) => dispatch({ type: 'apply-coupon', code }), [])
  const removeCoupon = useCallback(() => dispatch({ type: 'remove-coupon' }), [])
  const setPincode = useCallback((pincode: string | null) => dispatch({ type: 'set-pincode', pincode }), [])

  const value = useMemo<CartContextValue>(
    () => ({
      lines: state.lines,
      itemCount: state.lines.reduce((sum, line) => sum + line.quantity, 0),
      couponCode: state.couponCode,
      pincode: state.pincode,
      addItem,
      setQuantity,
      removeItem,
      restoreLine,
      clear,
      retainBooks,
      applyCoupon,
      removeCoupon,
      setPincode,
    }),
    [state, addItem, setQuantity, removeItem, restoreLine, clear, retainBooks, applyCoupon, removeCoupon, setPincode],
  )

  return <CartContext value={value}>{children}</CartContext>
}
