# Changelog

Changes to this example are recorded here. The format is
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## [Unreleased]

### Added

- The example: Drupal CMS's Mercury Demo site on Druxt 0.26.0 and Nuxt 2,
  from decoupled-drupal-mock's Mercury preset, 1.0.0-alpha.6, with no Drupal
  site. It starts from
  [druxt-drupal-mock-umami](https://github.com/druxt/druxt-drupal-mock-umami),
  whose scripts, guide, tools and pipeline it keeps.
- A wrapper component for each of the 25 Canvas components the recorded pages
  use, rendered through `@druxt-contrib/canvas` 0.1.0: Mercury's 22 and the
  three code components on the "Frontend components" page.
- UnoCSS for the styles, as a webpack plugin, with the Wind preset. The site
  uses system fonts and loads none.
- A layout with the main menu, through Druxt Menu, and a "Page not found"
  page.
- `DRUXT_BASE_URL`, which names a real Drupal for `npm run dev` and
  `npm run build` to read. No mock starts when it is set. `DRUXT_MOCK_PORT`
  moves the mock.
- `example.json`, the manifest the list of Druxt examples reads.
- A smoke spec, `test/smoke.spec.mjs`, run by Playwright from a package of its
  own in `test/`: the front page, two more Canvas pages, the accordion, the
  main menu and the "Page not found" page, by headings, links and visible
  text.
- A guide with four things to try, in `DEMO.md` and on the card in the site.
- Addresses for the front page's "View documentation" and "Get started"
  buttons, which have none in Drupal CMS's template.
- A link to another site opens in a new tab, so it works in a preview frame.

### Removed

- The Umami theme, its packed UI package, the language routing overlay and
  the language switch. The Mercury preset has one language.
