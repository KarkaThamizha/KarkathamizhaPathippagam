/**
 * Resolve mock data asynchronously so components handle loading states exactly as they will
 * with a real API. TODO(api): Delete when services call the backend.
 */
export const mockResponse = <T>(data: T, delayMs = 150): Promise<T> =>
  new Promise((resolve) => {
    setTimeout(() => resolve(structuredClone(data)), delayMs)
  })
