import { lazy } from 'react'

// Route-level code splitting. Pages use named exports, so map them to `default` here.
export const HomePage = lazy(() => import('@/pages/home/HomePage').then((m) => ({ default: m.HomePage })))
export const BookListingPage = lazy(() =>
  import('@/pages/books/BookListingPage').then((m) => ({ default: m.BookListingPage })),
)
export const BookDetailPage = lazy(() =>
  import('@/pages/books/BookDetailPage').then((m) => ({ default: m.BookDetailPage })),
)
export const CartPage = lazy(() => import('@/pages/cart/CartPage').then((m) => ({ default: m.CartPage })))
export const CheckoutPage = lazy(() =>
  import('@/pages/checkout/CheckoutPage').then((m) => ({ default: m.CheckoutPage })),
)
export const OrderConfirmationPage = lazy(() =>
  import('@/pages/checkout/OrderConfirmationPage').then((m) => ({ default: m.OrderConfirmationPage })),
)
export const LoginRedirectPage = lazy(() =>
  import('@/pages/auth/LoginRedirectPage').then((m) => ({ default: m.LoginRedirectPage })),
)
export const LoginCallbackPage = lazy(() =>
  import('@/pages/auth/LoginCallbackPage').then((m) => ({ default: m.LoginCallbackPage })),
)
export const ComingSoonPage = lazy(() =>
  import('@/pages/common/ComingSoonPage').then((m) => ({ default: m.ComingSoonPage })),
)
export const NotFoundPage = lazy(() =>
  import('@/pages/common/NotFoundPage').then((m) => ({ default: m.NotFoundPage })),
)
