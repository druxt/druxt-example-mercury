# Druxt example: Mercury

[![CI](https://github.com/druxt/druxt-example-mercury/actions/workflows/ci.yml/badge.svg?branch=1.0.x)](https://github.com/druxt/druxt-example-mercury/actions/workflows/ci.yml)
[![Open in StackBlitz](https://developer.stackblitz.com/img/open_in_stackblitz_small.svg)](https://stackblitz.com/github/druxt/druxt-example-mercury/tree/1.0.x?file=DEMO.md)
[![Open in GitHub Codespaces](https://img.shields.io/badge/Open_in_GitHub_Codespaces-24292f?logo=github&logoColor=white)](https://codespaces.new/druxt/druxt-example-mercury?quickstart=1)
[![License: MIT and GPL-2.0-or-later](https://img.shields.io/badge/license-MIT%20and%20GPL--2.0--or--later-blue.svg)](#licence)

A [Druxt](https://druxtjs.org) site that renders [Drupal CMS](https://www.drupal.org/drupal-cms)'s Mercury Demo site, with no Drupal site. The backend is the Mercury preset of [decoupled-drupal-mock](https://github.com/Decipher/decoupled-drupal-mock): Drupal 11's JSON:API, Decoupled Router and menu responses, recorded from a Drupal CMS 2 install and served by the mock.

Every page of that site is a [Drupal Canvas](https://www.drupal.org/project/canvas) page. [`@druxt-contrib/canvas`](https://github.com/druxt-contrib/druxt-canvas) reads each page's components from JSON:API, and a wrapper component in this site draws each one. The styles are [UnoCSS](https://unocss.dev) utilities.

## Try it in StackBlitz

[Open it in StackBlitz](https://stackblitz.com/github/druxt/druxt-example-mercury/tree/1.0.x?file=DEMO.md). The first start takes a couple of minutes: StackBlitz installs the packages, starts the mock and builds the site in your browser. It opens on [DEMO.md](DEMO.md), a short guide with four things to try, and the site shows the same steps on a "Try this demo" card in its corner.

## Try it in GitHub Codespaces

[Open it in GitHub Codespaces](https://codespaces.new/druxt/druxt-example-mercury?quickstart=1) for the same site in VS Code in your browser, with a full terminal. The codespace sets everything up and opens DEMO.md beside the running site. It runs on your own GitHub account's monthly Codespaces allowance. Following the link again reopens the same codespace.

## Run it locally

```sh
npm install
npm run dev
```

Open <http://localhost:3000>. The main menu has a page for each group of Mercury's components.

`npm run dev` starts the mock on port 3005, then Nuxt. Port 3000 shows a loading page until Nuxt is ready. The browser never calls the mock directly: Druxt proxies every Drupal request through the site's own origin, so the same setup works in StackBlitz, where the preview can't reach another port.

`DRUXT_MOCK_PORT` moves the mock to another port, and `npm run dev -- dev --port 4000` moves the site.

## Read a real Drupal

Set `DRUXT_BASE_URL` to a Drupal site's address and no mock starts:

```sh
DRUXT_BASE_URL=https://drupal.example.com npm run dev
```

`npm run build` reads the same variable. The Drupal site needs Canvas, the [Druxt module](https://www.drupal.org/project/druxt) and Mercury's components, which Drupal CMS with its Mercury Demo site template has. [Drupal setup](https://github.com/druxt-contrib/druxt-canvas/blob/0.x/docs/drupal-setup.md) in `@druxt-contrib/canvas` has the versions, the permissions and a patch Canvas needs before a build.

## How a Canvas page renders

Druxt Router resolves a path to a Canvas page. `@druxt-contrib/canvas` builds the page's components into a tree and renders each through a component named after its Canvas id. Mercury's heading is `sdc.mercury.heading`, so it renders through `DruxtCanvasSdcMercuryHeading`, which Nuxt makes from the file's path: `components/druxt/canvas/sdc/mercury/Heading.vue`. The values an editor gave the component arrive as props, and its Canvas slots as Vue slots.

A component with no wrapper is not an error. In development Druxt shows a "Missing default slot" box in its place, which lists the wrapper names it would accept. In a built site the component renders its slots, or an empty element when it has none. So a build that passes does not say a page has anything on it, and the smoke spec looks for the words the wrappers render.

This site has a wrapper for every component the Mercury Demo's pages use:

| Canvas component                                         | Wrapper, under `components/`                                                          |
| -------------------------------------------------------- | ------------------------------------------------------------------------------------- |
| `sdc.mercury.section`, `group`, `grid`                   | `druxt/canvas/sdc/mercury/Section.vue`, `Group.vue`, `Grid.vue`                       |
| `sdc.mercury.heading`, `text`, `blockquote`              | `Heading.vue`, `Text.vue`, `Blockquote.vue`                                           |
| `sdc.mercury.button`, `anchor`, `badge`, `icon`          | `Button.vue`, `Anchor.vue`, `Badge.vue`, `Icon.vue`                                   |
| `sdc.mercury.image`, `video`                             | `Image.vue`, `Video.vue`                                                              |
| `sdc.mercury.accordion`, `accordion-container`           | `Accordion.vue`, `AccordionContainer.vue`                                             |
| `sdc.mercury.card`, `card-icon`, `card-logo`             | `Card.vue`, `CardIcon.vue`, `CardLogo.vue`                                            |
| `sdc.mercury.card-pricing`, `card-testimonial`           | `CardPricing.vue`, `CardTestimonial.vue`                                              |
| `sdc.mercury.hero-billboard`, `hero-side-by-side`, `cta` | `HeroBillboard.vue`, `HeroSideBySide.vue`, `Cta.vue`                                  |
| `js.druxt_card`, `js.druxt_menu`, `js.druxt_view`        | `DruxtCanvasJsDruxtCard.vue`, `DruxtCanvasJsDruxtMenu.vue`, and the same for the view |

The three `js.*` wrappers are named in full at the top of `components/`. Nuxt 2 drops a folder's name from a component's name when the file's name already starts with a word of it, so `druxt/canvas/js/DruxtCard.vue` would not be `DruxtCanvasJsDruxtCard`.

## Styles

UnoCSS runs as a webpack plugin, added in `nuxt.config.js`, with the Wind preset, which reads Tailwind's class names. `uno.config.mjs` has the colours, the fonts and the shortcuts. The site uses the reader's own system fonts.

Canvas sends some class names as values. Mercury's text component sends a Tailwind size such as `text-lg`, and its heading sends one of Mercury's own names, such as `heading-responsive-4xl`, which is a shortcut here. UnoCSS writes a class only when it reads the name in a file, so each wrapper lists the names it can be sent. A change to `uno.config.mjs` needs `npm run dev` started again.

The icons are [Phosphor](https://phosphoricons.com)'s, which Mercury uses. `utils/icons.js` holds the ones the recorded pages name.

## What the mock does not have

- Mercury's own images. The cards and heroes on the component pages use the theme's default pictures, which are files in Drupal's theme folder and are not in the recording. Each shows its alternative text in a tinted box. Images an editor uploaded, such as the front page's, are served.
- The frame Mercury draws around a page. In Drupal the header and footer are a Canvas page region, which `@druxt-contrib/canvas` does not render. `layouts/default.vue` draws them, with the main menu through Druxt Menu.
- The rows of the "Recent pages" view on `/canvas-external`. The mock answers the view with no rows, so Druxt Views shows the view's own empty text.
- Image styles. Canvas names a width for each size of an image, and the mock serves the original only, so the wrappers use the original.

The site is read-only. The mock's control routes, for signing in and resetting writes in tests, are not turned on.

## What's in it

| Path                  | Purpose                                                                                                                                                                           |
| --------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `example.json`        | What this example is, for the list of Druxt examples: its renderer, its preset, the features it shows and the ones that need a real Drupal.                                       |
| `nuxt.config.js`      | Druxt pointed at the mock or at `DRUXT_BASE_URL`, the Canvas module and UnoCSS.                                                                                                   |
| `components/druxt/`   | The wrappers: one for each Canvas component, and one that gives a Druxt menu its list.                                                                                            |
| `components/mercury/` | Three parts the wrappers share: an icon, a link, and a picture that shows its alternative text when the file is missing.                                                          |
| `layouts/`            | The header with the main menu, the footer and the "Page not found" page.                                                                                                          |
| `uno.config.mjs`      | The UnoCSS preset, colours and shortcuts.                                                                                                                                         |
| `utils/`              | The class names for Mercury's options, and the icons.                                                                                                                             |
| `DEMO.md` and `demo/` | The guide for a first visit. `demo/` is demo mode, a small Nuxt module that adds the "Try this demo" card, with its steps in `demo/steps.json`. Set `demo: false` to turn it off. |
| `scripts/dev.mjs`     | Starts the mock and Nuxt together, and stops both when either stops.                                                                                                              |
| `test/smoke.spec.mjs` | The smoke spec: the site in a browser, by headings, links and visible text.                                                                                                       |

## Tests

The smoke spec is a package of its own in `test/`, so the site's install has no browser tools in it:

```sh
npm run test:smoke:install
npx --prefix test playwright install chromium
npm run test:smoke
```

It starts the site on the mock, or tests one already running when `SMOKE_BASE_URL` names it. `npm test` runs the unit tests for the scripts, which need the tools below.

## Versions

This branch, `1.0.x`, follows the Druxt 1.0.x line on Nuxt 2. On Node 17 and later, Nuxt 2's webpack 4 needs Node's legacy OpenSSL provider, which `scripts/start.mjs` turns on. UnoCSS is held at 0.64, the last line whose webpack plugin builds with webpack 4.

## Contributing

The lint and test tools are a separate package in `tools/`, so StackBlitz doesn't install them and the site starts faster. Run `npm run tools:install` to get them and the git hooks, then `npm test` and `npm run lint`. [CONTRIBUTING.md](CONTRIBUTING.md) has the rest.

## Licence

The example is MIT licensed, as [LICENSE](LICENSE) says, with the exceptions below.

The Canvas wrappers in [`components/druxt/canvas/sdc/mercury/`](components/druxt/canvas/sdc/mercury/) and the class tables they share in `utils/mercury.js` follow the Mercury theme's own templates for what each option means and which classes it becomes. Mercury is a Drupal theme under the GPL, so those files are GPL-2.0-or-later, and the [LICENSE](components/druxt/canvas/sdc/mercury/LICENSE) in that directory is theirs.

The screenshots `docs/poster.webp` and `docs/poster-wide.webp` show the hero art of Drupal CMS's [Mercury Demo template](https://www.drupal.org/project/mercury_demo), which is published under GPL-2.0-or-later. They are not covered by the MIT licence.

The icons in `utils/icons.js` are from [Phosphor Icons](https://phosphoricons.com), under the MIT licence at the top of that file.

The mock and its presets, which `npm run dev` starts, are GPL-2.0-or-later packages of their own.

## Links

- [Druxt documentation](https://druxtjs.org)
- [Druxt Discord](https://discord.druxtjs.org)
- [`@druxt-contrib/canvas`](https://github.com/druxt-contrib/druxt-canvas)
- [decoupled-drupal-mock](https://github.com/Decipher/decoupled-drupal-mock)
