# Changelog

Changes to this example are recorded here. The format is
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## [Unreleased]

### Added

- The example: Drupal CMS's Mercury Demo site on Druxt 0.26.0 and Nuxt 2,
  from decoupled-drupal-mock's Mercury preset, 1.0.0-alpha.7, with no Drupal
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
- Four things to try, in `DEMO.md` and in the site.
- The bar that the Druxt examples share, from `@druxt/example-tools`. "Try it"
  has the four changes. "Components" names each part of a page, and shows the
  code of the file that drew it. The notes explain a Canvas page, a menu
  inside one and an address Drupal does not know, and show what Drupal answered.
  The name in the bar goes to the other Druxt examples. The package also has
  the scripts that start the site.
- Addresses for the front page's "View documentation" and "Get started"
  buttons, which have none in Drupal CMS's template.
- A link to another site opens in a new tab, so it works in a preview frame.

### Fixed

- A button, card or heading that links to a file in Drupal opens the file. It
  went to "Page not found" before.

### Removed

- The Umami theme, its packed UI package, the language routing overlay and
  the language switch. The Mercury preset has one language.
