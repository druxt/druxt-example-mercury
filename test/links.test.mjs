import { readFileSync } from 'node:fs'

import { afterAll, beforeAll, describe, expect, test } from '@jest/globals'

// Nuxt compiles these files as modules. Node reads a .js file here as CommonJS,
// so they are loaded from their text.
const load = (file) => {
  const source = readFileSync(new URL(file, import.meta.url), 'utf8')
  return import(`data:text/javascript,${encodeURIComponent(source)}`)
}
const { internal, linkable } = await load('../utils/mercury.js')
const { openElsewhere } = await load('../utils/elsewhere.js')

describe('linkable', () => {
  test.each([
    '/about',
    '#content',
    '?page=2',
    '//example.com',
    'https://example.com',
    'mailto:a@example.com',
    'tel:+61',
  ])('links to %s', (address) => {
    expect(linkable(address)).toBe(true)
  })

  test.each([
    '',
    undefined,
    'javascript:alert(1)',
    ' JavaScript:alert(1)',
    'java\nscript:alert(1)',
    'data:text/html,a',
  ])('does not link to %j', (address) => {
    expect(linkable(address)).toBe(false)
  })
})

describe('internal', () => {
  test('is a path of this site, and no other address', () => {
    expect(internal('/about')).toBe(true)
    expect(internal('//example.com')).toBe(false)
    expect(internal('#content')).toBe(false)
  })
})

describe('openElsewhere', () => {
  /** A click on a link, or on something that is not in one. */
  const click = (address) => {
    const link = address && new URL(address, 'http://localhost:3000/')
    const found = link ? { protocol: link.protocol, host: link.host } : null
    openElsewhere({ target: { closest: () => found } })
    return found
  }

  beforeAll(() => {
    globalThis.window = { location: { host: 'localhost:3000' } }
  })
  afterAll(() => {
    delete globalThis.window
  })

  test('opens another site in a new tab', () => {
    expect(click('https://example.com/a')).toMatchObject({ target: '_blank', rel: 'noopener' })
  })

  test.each(['/about', '#content', 'mailto:a@example.com', 'tel:+61'])('leaves %s', (address) => {
    expect(click(address)).not.toHaveProperty('target')
  })

  test('leaves a click that is not on a link', () => {
    expect(click('')).toBeNull()
  })
})
