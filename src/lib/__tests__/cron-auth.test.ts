import { describe, it, expect } from 'vitest'
import { isCronAuthorized } from '@/lib/cron-auth'

describe('isCronAuthorized', () => {
  it('accepts only the Bearer form of the exact secret', () => {
    expect(isCronAuthorized('Bearer s3cret', 's3cret')).toBe(true)
    expect(isCronAuthorized('s3cret', 's3cret')).toBe(false)
    expect(isCronAuthorized('Bearer s3cre', 's3cret')).toBe(false)
    expect(isCronAuthorized('Bearer s3cret-longer', 's3cret')).toBe(false)
  })
  it('fails closed without a header or a configured secret', () => {
    expect(isCronAuthorized(null, 's3cret')).toBe(false)
    expect(isCronAuthorized('Bearer ', undefined)).toBe(false)
    expect(isCronAuthorized('Bearer ', '')).toBe(false)
  })
})
