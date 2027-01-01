import type { CartAction, CartState } from '@/types'
import { emptyCart } from '@/utils/cart'

export const cartReducer = (state: CartState, action: CartAction): CartState => {
  switch (action.type) {
    case 'set-quantity': {
      if (action.quantity <= 0) {
        return { ...state, lines: state.lines.filter((line) => line.bookId !== action.bookId) }
      }
      const exists = state.lines.some((line) => line.bookId === action.bookId)
      return {
        ...state,
        lines: exists
          ? state.lines.map((line) => (line.bookId === action.bookId ? { ...line, quantity: action.quantity } : line))
          : [...state.lines, { bookId: action.bookId, quantity: action.quantity }],
      }
    }
    case 'remove':
      return { ...state, lines: state.lines.filter((line) => line.bookId !== action.bookId) }
    case 'restore': {
      if (state.lines.some((line) => line.bookId === action.line.bookId)) return state
      const lines = [...state.lines]
      lines.splice(Math.min(action.index, lines.length), 0, action.line)
      return { ...state, lines }
    }
    case 'clear':
      return emptyCart
    case 'retain': {
      const lines = state.lines.filter((line) => action.bookIds.includes(line.bookId))
      return lines.length === state.lines.length ? state : { ...state, lines }
    }
    case 'apply-coupon':
      return { ...state, couponCode: action.code }
    case 'remove-coupon':
      return { ...state, couponCode: null }
    case 'set-pincode':
      return { ...state, pincode: action.pincode }
    case 'replace':
      return action.state
  }
}
