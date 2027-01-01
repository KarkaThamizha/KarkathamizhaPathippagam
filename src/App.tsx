import { QueryClientProvider } from '@tanstack/react-query'
import { BrowserRouter } from 'react-router'
import { CookieConsent } from '@/components/common/CookieConsent'
import { PageTracking } from '@/components/common/PageTracking'
import { queryClient } from '@/lib/queryClient'
import { AuthProvider } from '@/providers/AuthProvider'
import { CartProvider } from '@/providers/CartProvider'
import { ThemeProvider } from '@/providers/ThemeProvider'
import { ToastProvider } from '@/providers/ToastProvider'
import { AppRoutes } from '@/routes/AppRoutes'

export const App = () => (
  <QueryClientProvider client={queryClient}>
    <ThemeProvider>
      <AuthProvider>
        <CartProvider>
          <BrowserRouter>
            <PageTracking />
            {/* Inside the router because toasts can contain links (e.g. "View cart"). */}
            <ToastProvider>
              <AppRoutes />
              <CookieConsent />
            </ToastProvider>
          </BrowserRouter>
        </CartProvider>
      </AuthProvider>
    </ThemeProvider>
  </QueryClientProvider>
)
