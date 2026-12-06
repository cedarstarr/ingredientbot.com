import { describe, it, expect } from 'vitest'
import { normalizeReportPageUrl } from '@/lib/report-page-url'

describe('normalizeReportPageUrl', () => {
  it('returns null for empty input', () => {
    expect(normalizeReportPageUrl(undefined)).toBeNull()
    expect(normalizeReportPageUrl(null)).toBeNull()
    expect(normalizeReportPageUrl('   ')).toBeNull()
  })

  it('keeps a same-origin path as-is', () => {
    expect(normalizeReportPageUrl('/allergens/sesame')).toBe('/allergens/sesame')
    expect(normalizeReportPageUrl(' /r/abc?x=1 ')).toBe('/r/abc?x=1')
  })

  it('rejects protocol-relative and backslash paths', () => {
    expect(normalizeReportPageUrl('//evil.com/x')).toBeNull()
    expect(normalizeReportPageUrl('/\\evil.com')).toBeNull()
  })

  it('rejects an own-host URL whose path is protocol-relative, and control characters', () => {
    expect(normalizeReportPageUrl('https://ingredientbot.com//evil.com/x')).toBeNull()
    expect(normalizeReportPageUrl('/\t/evil.com')).toBeNull()
    expect(normalizeReportPageUrl('/a\\b')).toBeNull()
  })

  it('reduces a full URL on an own host to its path', () => {
    expect(normalizeReportPageUrl('https://ingredientbot.com/ingredients/tahini#a')).toBe('/ingredients/tahini#a')
    expect(normalizeReportPageUrl('https://www.ingredientbot.com/recipes?y=2')).toBe('/recipes?y=2')
  })

  it('accepts the request host (preview deployments)', () => {
    expect(normalizeReportPageUrl('https://ib-git-x.vercel.app/terms', 'ib-git-x.vercel.app')).toBe('/terms')
  })

  it('rejects foreign hosts, non-http schemes and garbage', () => {
    expect(normalizeReportPageUrl('https://evil.com/allergens')).toBeNull()
    expect(normalizeReportPageUrl('javascript:alert(1)')).toBeNull()
    expect(normalizeReportPageUrl('not a url')).toBeNull()
  })

  it('caps length at 2000 characters', () => {
    expect(normalizeReportPageUrl('/' + 'a'.repeat(3000))).toHaveLength(2000)
  })
})
