/** Adds business days (Mon–Fri) to a date. Public holidays are not considered. */
export const addBusinessDays = (start: Date, days: number) => {
  const date = new Date(start)
  let remaining = days
  while (remaining > 0) {
    date.setDate(date.getDate() + 1)
    const weekday = date.getDay()
    if (weekday !== 0 && weekday !== 6) remaining -= 1
  }
  return date
}

/** YYYY-MM-DD in local time (for storing dates without a time zone shift). */
export const toIsoDate = (date: Date) =>
  `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`
