import { Suspense } from 'react'
import { Outlet } from 'react-router'
import { ScrollToTop } from '@/components/common/ScrollToTop'
import { Footer } from './Footer'
import { Header } from './Header'

export const AppLayout = () => (
  <div className="flex min-h-dvh flex-col">
    <a
      href="#main"
      className="sr-only rounded-control bg-primary px-4 py-2 text-primary-foreground focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50"
    >
      Skip to content
    </a>
    <ScrollToTop />
    <Header />
    <main id="main" tabIndex={-1} className="flex-1 outline-none">
      <Suspense fallback={<div aria-busy="true" className="min-h-[50vh]" />}>
        <Outlet />
      </Suspense>
    </main>
    <Footer />
  </div>
)
