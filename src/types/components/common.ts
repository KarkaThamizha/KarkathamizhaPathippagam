import type { UseQueryResult } from '@tanstack/react-query'
import type { ReactNode } from 'react'
import type { BreadcrumbItem } from './ui'

export interface ProviderProps {
  children: ReactNode
}

export interface SeoProps {
  /** Page title without the site name; omit on the home page. */
  title?: string
  description?: string
  /** Route path used for the canonical URL, e.g. paths.home. */
  path: string
  /** Ask search engines not to index this page (e.g. search results). */
  noIndex?: boolean
}

export interface QueryStateProps<T> {
  query: UseQueryResult<T>
  children: (data: T) => ReactNode
  /** Shown while loading. Use a skeleton that matches the final layout. */
  loading?: ReactNode
  /** Treat this data as empty and show `empty` instead of children. */
  isEmpty?: (data: T) => boolean
  empty?: ReactNode
  errorTitle?: string
}

export interface PageHeaderProps {
  /** Rendered as the page's single <h1>. */
  title: string
  description?: ReactNode
  breadcrumbs?: BreadcrumbItem[]
}

export interface LoginRedirectProps {
  title: string
  path: string
  /** Open the page for a new account. */
  register?: boolean
}

export interface ComingSoonPageProps {
  title: string
  path: string
}
