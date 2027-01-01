/**
 * Safe wrapper around localStorage. Use this instead of touching `localStorage` directly:
 * it is SSR-safe and never throws (private mode, blocked storage, quota errors).
 */

const getStore = (): Storage | null => {
  try {
    return typeof window === 'undefined' ? null : window.localStorage
  } catch {
    return null
  }
}

export const storage = {
  get: (key: string): string | null => {
    try {
      return getStore()?.getItem(key) ?? null
    } catch {
      return null
    }
  },

  set: (key: string, value: string): void => {
    try {
      getStore()?.setItem(key, value)
    } catch {
      // Ignore: storage is a convenience, never a requirement.
    }
  },

  remove: (key: string): void => {
    try {
      getStore()?.removeItem(key)
    } catch {
      // Ignore.
    }
  },

  getJSON: <T>(key: string): T | null => {
    const raw = storage.get(key)
    if (raw === null) return null
    try {
      return JSON.parse(raw) as T
    } catch {
      return null
    }
  },

  setJSON: <T>(key: string, value: T): void => {
    storage.set(key, JSON.stringify(value))
  },
}

/** Kept only for this browser tab, until it is closed. Never throws. */
export const tabStorage = {
  get: (key: string): string | null => {
    try {
      return window.sessionStorage.getItem(key)
    } catch {
      return null
    }
  },

  set: (key: string, value: string): void => {
    try {
      window.sessionStorage.setItem(key, value)
    } catch {
      // Ignore: storage is a convenience, never a requirement.
    }
  },
}

/** Storage keys used across the app. Keep them here so they never collide. */
export const storageKeys = {
  theme: 'kp-theme',
  cart: 'kp-cart',
  checkoutDetails: 'kp-checkout-details',
  orders: 'kp-orders',
  accessToken: 'kp-access-token',
  refreshToken: 'kp-refresh-token',
  idToken: 'kp-id-token',
  loginRequest: 'kp-login-request',
  searchVisitor: 'kp-search-visitor',
  cookieConsent: 'kp-cookie-consent',
} as const
