import { Route, Routes } from 'react-router'
import { AppLayout } from '@/components/layout'
import {
  BookDetailPage,
  BookListingPage,
  CartPage,
  CheckoutPage,
  ComingSoonPage,
  HomePage,
  LoginCallbackPage,
  LoginRedirectPage,
  NotFoundPage,
  OrderConfirmationPage,
} from './lazyPages'
import { paths } from './paths'

// TODO(feature): Replace each ComingSoonPage as the template pages are converted.
const pendingRoutes: { path: string; title: string }[] = [
  { path: paths.account, title: 'My Account' },
  { path: paths.orderTracking, title: 'Track Your Order' },
  { path: paths.blog, title: 'Blog' },
  { path: paths.blogPost, title: 'Blog Post' },
  { path: paths.author, title: 'Author' },
  { path: paths.about, title: 'About Us' },
  { path: paths.contact, title: 'Contact Us' },
]

export const AppRoutes = () => (
  <Routes>
    <Route element={<AppLayout />}>
      <Route index element={<HomePage />} />
      <Route path={paths.books} element={<BookListingPage />} />
      <Route path={paths.category} element={<BookListingPage />} />
      <Route path={paths.search} element={<BookListingPage />} />
      <Route path={paths.book} element={<BookDetailPage />} />
      <Route path={paths.cart} element={<CartPage />} />
      <Route path={paths.checkout} element={<CheckoutPage />} />
      <Route path={paths.order} element={<OrderConfirmationPage />} />
      <Route path={paths.login} element={<LoginRedirectPage key="login" title="Login" path={paths.login} />} />
      <Route
        path={paths.register}
        element={<LoginRedirectPage key="register" title="Create an Account" path={paths.register} register />}
      />
      <Route path={paths.loginCallback} element={<LoginCallbackPage />} />
      {pendingRoutes.map(({ path, title }) => (
        <Route key={path} path={path} element={<ComingSoonPage title={title} path={path} />} />
      ))}
      <Route path="*" element={<NotFoundPage />} />
    </Route>
  </Routes>
)
