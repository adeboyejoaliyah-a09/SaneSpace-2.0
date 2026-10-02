import { beforeEach, describe, expect, it, vi } from 'vitest'
import { getAppBaseUrl } from './route'

describe('getAppBaseUrl', () => {
  beforeEach(() => {
    vi.unstubAllEnvs()
    delete process.env.APP_URL
    delete process.env.NEXT_PUBLIC_APP_URL
    delete process.env.NEXTAUTH_URL
    delete process.env.AUTH_URL
    delete process.env.RENDER_EXTERNAL_URL
    delete process.env.VERCEL_URL
    vi.stubEnv('NODE_ENV', 'test')
  })

  it('prefers Render production URL over localhost and ignores localhost:10000', () => {
    vi.stubEnv('APP_URL', 'http://localhost:10000')
    vi.stubEnv('NEXT_PUBLIC_APP_URL', 'http://localhost:10000')
    vi.stubEnv('RENDER_EXTERNAL_URL', 'https://sanespace-2-0.onrender.com')

    expect(getAppBaseUrl()).toBe('https://sanespace-2-0.onrender.com')
    expect(new URL('/onboarding', getAppBaseUrl('https://localhost:10000/api/auth/google/callback')).toString()).toBe('https://sanespace-2-0.onrender.com/onboarding')
  })

  it('falls back to localhost for local development', () => {
    vi.stubEnv('NODE_ENV', 'development')

    expect(getAppBaseUrl()).toBe('http://localhost:3000')
  })
})
