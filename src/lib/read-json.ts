/**
 * Parse a request body as a JSON object, or return null.
 *
 * A bare `await req.json()` throws on an empty or malformed body, and when it sits
 * outside a try/catch the caller gets an opaque 500 (and a Sentry event) for what is
 * a client error. Routes call this and answer 400 on null.
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export async function readJson<T extends object = Record<string, any>>(
  req: Request,
): Promise<T | null> {
  try {
    const body: unknown = await req.json()
    return body !== null && typeof body === 'object' && !Array.isArray(body) ? (body as T) : null
  } catch {
    return null
  }
}

export const BAD_JSON = { error: 'Invalid JSON body' }
