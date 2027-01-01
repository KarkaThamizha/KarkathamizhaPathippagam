// TODO(content): Placeholder business rules. Confirm the real values before launch.

/** Orders at or above this subtotal (after discount) ship free. */
export const FREE_SHIPPING_THRESHOLD = 499

/** Shipping charge below the free-shipping threshold, per region. */
export const SHIPPING_RATES = {
  'tamil-nadu': { baseCharge: 40, minDays: 2, maxDays: 3 },
  'rest-of-india': { baseCharge: 70, minDays: 4, maxDays: 7 },
} as const

/** Express delivery: extra charge on top of standard shipping (charged even when standard is free). */
export const EXPRESS_SURCHARGE = 60

/** Express arrives this many business days sooner than standard (never less than 1 day). */
export const EXPRESS_DAYS_FASTER = { min: 1, max: 2 } as const

/** Indian PIN codes are 6 digits and never start with 0. */
export const PINCODE_PATTERN = /^[1-9]\d{5}$/

/** Indian mobile numbers: 10 digits starting with 6–9 (without +91). */
export const MOBILE_PATTERN = /^[6-9]\d{9}$/

/** How many mock orders to keep in browser storage. */
export const MAX_STORED_ORDERS = 20

/** How long toasts stay on screen. */
export const TOAST_DURATION_MS = 5000
