import { expect, test } from '@playwright/test'

// The smoke spec: what a visitor to the site sees and does, and nothing about
// how the site is built. It names pages by their headings and links by their
// words, so it reads the same site whether Nuxt 2 or a later Nuxt renders it,
// and whether Drupal or its mock answers. A port of the site to another Druxt
// line is done when this file, unchanged, passes on it.
//
// Every page here is a Drupal Canvas page, and a Canvas component the site
// has no wrapper for is not an error: it renders nothing, and the build stays
// green. So each test asks for words that only a rendered component writes.

// One width for every run: the menu is a row of links at this width.
test.use({ viewport: { width: 1280, height: 900 } })

let errors

test.beforeEach(({ page }) => {
  errors = []
  page.on('pageerror', (error) => errors.push(String(error)))
})

// A page that throws still paints what the server sent, and then does nothing.
test.afterEach(() => {
  expect(errors).toEqual([])
})

/** The site's own menu, among the page's other navigation. */
const menu = (page) => page.getByRole('navigation', { name: 'Main' })

/** The page itself, without the header and footer around it. */
const content = (page) => page.getByRole('main')

// The port answers with the loading page, then with Nuxt's build progress, long
// before it answers with the site.
test.beforeAll('the site is up', async ({ request }) => {
  test.setTimeout(300000)
  await expect
    .poll(async () => (await request.get('/')).text(), { timeout: 290000 })
    .toMatch(/<title[^>]*>Home \| Mercury Demo/)
})

test.describe('smoke', () => {
  test('the front page is the Canvas page Drupal names as its home', async ({ page }) => {
    await page.goto('/')
    await expect(page).toHaveTitle(/Home \| Mercury Demo/)
    await expect(page.locator('html')).toHaveAttribute('lang', 'en')
    for (const name of ['Base', 'Card', 'Hero', 'Layout']) {
      await expect(menu(page).getByRole('link', { name, exact: true })).toBeVisible()
    }
    // The hero: a heading, a badge, a paragraph and two buttons, each one a
    // Canvas component placed in the hero's slot.
    await expect(
      content(page).getByRole('heading', {
        level: 1,
        name: 'Designed for flexibility, built for speed',
      })
    ).toBeVisible()
    await expect(content(page).getByText('Mercury 1.0', { exact: true })).toBeVisible()
    await expect(content(page).getByText(/Tailwind-based component library/)).toBeVisible()
    await expect(content(page).getByRole('link', { name: 'View documentation' })).toBeVisible()
    await expect(content(page).getByRole('link', { name: 'Component library' })).toBeVisible()
    await expect(content(page).getByRole('img', { name: 'Mercury hero image' })).toBeVisible()
    // Cards in a section's grid, with the text an editor wrote in each.
    await expect(
      content(page).getByRole('heading', {
        level: 2,
        name: 'Everything you need to ship a Drupal site',
      })
    ).toBeVisible()
    await expect(content(page).getByRole('heading', { name: 'Open source, always' })).toBeVisible()
    await expect(content(page).getByText(/you will always own your data/)).toBeVisible()
    // Text beside a picture.
    await expect(
      content(page).getByRole('heading', { name: 'Visual page building, out of the box' })
    ).toBeVisible()
    await expect(
      content(page).getByRole('img', { name: /Drupal Canvas drag-and-drop visual page builder/ })
    ).toBeVisible()
  })

  test("the front page's buttons lead somewhere", async ({ page, context }) => {
    // Another site is not this test's to reach.
    await context.route(/^https:/, (route) => route.fulfill({ body: 'Elsewhere' }))
    await page.goto('/')
    // The demo's card covers the second button at this width.
    await page.getByRole('button', { name: 'Hide', exact: true }).click()
    for (const [name, address] of [
      ['View documentation', 'https://git.drupalcode.org/project/mercury'],
      ['Get started', 'https://www.drupal.org/project/mercury_demo'],
    ]) {
      const opened = context.waitForEvent('page')
      await content(page).getByRole('link', { name, exact: true }).click()
      await expect(await opened).toHaveURL(address)
    }
  })

  test("a link to another site in Drupal's text opens a new tab", async ({ page, context }) => {
    await context.route(/^https:/, (route) => route.fulfill({ body: 'Elsewhere' }))
    await page.goto('/')
    await content(page).getByText('How do I customize Mercury?', { exact: true }).click()
    const opened = context.waitForEvent('page')
    await content(page).locator('a[href*="CUSTOMIZING.md"]').first().click()
    await expect(await opened).toHaveURL(/CUSTOMIZING\.md/)
    await expect(page).toHaveURL(/\/$/)
  })

  test('the server sends the front page with its components in it', async ({ page }) => {
    // The markup as the server sent it: what a crawler and a reader with
    // scripts off both get.
    const response = await page.request.get('/')
    expect(response.status()).toBe(200)
    const html = await response.text()
    expect(html).toMatch(/<html[^>]*\slang="en"/)
    expect(html).toMatch(/<h1[^>]*>\s*Designed for flexibility, built for speed\s*</)
    expect(html).toMatch(/<h3[^>]*>\s*Open source, always\s*</)
  })

  test('an answer on the front page opens when its question is pressed', async ({ page }) => {
    await page.goto('/')
    await expect(
      content(page).getByRole('heading', { name: 'Frequently asked questions' })
    ).toBeVisible()
    const answer = content(page).getByText(/Don't subtheme Mercury!/)
    await expect(answer).toBeHidden()
    await content(page).getByText('How do I customize Mercury?', { exact: true }).click()
    await expect(answer).toBeVisible()
  })

  test('the menu leads to the base components, each one drawn', async ({ page }) => {
    await page.goto('/')
    await menu(page).getByRole('link', { name: 'Base', exact: true }).click()
    await expect(page).toHaveURL(/\/base-components$/)
    await expect(page).toHaveTitle(/Base components \| Mercury Demo/)
    await expect(
      content(page).getByRole('heading', { level: 1, name: 'Base components' })
    ).toBeVisible()
    // One thing from each kind of component on the page.
    await expect(content(page).getByText('Badge text', { exact: true }).first()).toBeVisible()
    await expect(
      content(page).getByText(/To confine our attention to terrestrial matters/)
    ).toBeVisible()
    await expect(content(page).getByText('Isiah Julio', { exact: true })).toBeVisible()
    await expect(content(page).getByRole('button', { name: 'Button label' }).first()).toBeVisible()
    await expect(
      content(page).getByRole('heading', { name: 'Primary inverted style' })
    ).toBeVisible()
    await expect(content(page).getByText('Image caption here').first()).toBeVisible()
    await expect(content(page).getByText('Bold text', { exact: true })).toBeVisible()
    await expect(
      content(page).getByText('Aerial view of waves hitting a small cliff', { exact: true })
    ).toBeVisible()
  })

  test('a card on the front page leads to the card components', async ({ page }) => {
    await page.goto('/')
    await content(page)
      .getByRole('link', { name: /Card components/ })
      .click()
    await expect(page).toHaveURL(/\/card-components$/)
    await expect(
      content(page).getByRole('heading', { level: 1, name: 'Card components' })
    ).toBeVisible()
    await expect(content(page).getByRole('heading', { name: 'Pricing card' })).toBeVisible()
    for (const plan of ['Free', 'Pro', 'Premium', 'Enterprise']) {
      await expect(content(page).getByRole('heading', { name: plan, exact: true })).toBeVisible()
    }
    await expect(content(page).getByText('$29')).toBeVisible()
    await expect(
      content(page)
        .getByText(/My career’s guidance was crucial/)
        .first()
    ).toBeVisible()
  })

  test('a path Drupal does not know is a page that says so', async ({ page }) => {
    const response = await page.goto('/no-such-page')
    expect(response.status()).toBe(404)
    await expect(
      content(page).getByRole('heading', { level: 1, name: 'Page not found' })
    ).toBeVisible()
    await content(page).getByRole('link', { name: 'Go to the front page' }).click()
    await expect(
      content(page).getByRole('heading', {
        level: 1,
        name: 'Designed for flexibility, built for speed',
      })
    ).toBeVisible()
  })
})
