# Druxt example: Mercury

[![CI](https://github.com/druxt/druxt-example-mercury/actions/workflows/ci.yml/badge.svg?branch=1.0.x)](https://github.com/druxt/druxt-example-mercury/actions/workflows/ci.yml)
[![License: MIT and GPL-2.0-or-later](https://img.shields.io/badge/license-MIT%20and%20GPL--2.0--or--later-blue.svg)](#licence)

[Drupal CMS](https://www.drupal.org/drupal-cms)'s Mercury component library, built with [Druxt](https://druxtjs.org) and [UnoCSS](https://unocss.dev). It runs on [recorded responses](https://github.com/Decipher/decoupled-drupal-mock), so you don't need a Drupal site.

[![The Mercury front page: the headline "Designed for flexibility, built for speed" on a blue background](docs/poster-wide.webp)](https://stackblitz.com/github/druxt/druxt-example-mercury/tree/1.0.x?file=DEMO.md)

## Try it

[![Open in StackBlitz](https://developer.stackblitz.com/img/open_in_stackblitz_small.svg)](https://stackblitz.com/github/druxt/druxt-example-mercury/tree/1.0.x?file=DEMO.md)
[![Open in GitHub Codespaces](https://img.shields.io/badge/Open_in_GitHub_Codespaces-24292f?logo=github&logoColor=white)](https://codespaces.new/druxt/druxt-example-mercury?quickstart=1)

Or on your own machine:

```sh
npm install
npm run dev
```

Open <http://localhost:3000>. Press **Try it** in the bar for four small changes to make, which [DEMO.md](DEMO.md) has too. **Notes** shows and hides the explanations in the pages, and **Components** shows which file draws each part, and its code.

| Base                                                                 | Cards                                                                            | Layout                                                           |
| -------------------------------------------------------------------- | -------------------------------------------------------------------------------- | ---------------------------------------------------------------- |
| ![The base components page, with anchors and badges](docs/base.webp) | ![The card components page, with icon cards in several colours](docs/cards.webp) | ![The layout components page, with accordions](docs/layout.webp) |

## What it shows

- A whole site built in [Drupal Canvas](https://www.drupal.org/project/canvas), through [`@druxt-contrib/canvas`](https://github.com/druxt-contrib/druxt-canvas)
- 22 of Mercury's components, on four pages that show their options
- Drupal's main menu, through Druxt Menu
- UnoCSS reading the Tailwind class names that Drupal sends

## How it works

Druxt draws each part of a page with the Vue component that matches its name in Drupal:

| In Drupal                                   | In `components/druxt/`            |
| ------------------------------------------- | --------------------------------- |
| `sdc.mercury.heading`, a Canvas component   | `canvas/sdc/mercury/Heading.vue`  |
| `sdc.mercury.card-icon`, a Canvas component | `canvas/sdc/mercury/CardIcon.vue` |
| `js.druxt_card`, a Canvas code component    | `canvas/js/druxt/Card.vue`        |
| A menu                                      | `menu/Default.vue`                |

What an editor typed arrives as props. Change the file and every use of it changes.

## Use your own Drupal

```sh
DRUXT_BASE_URL=https://drupal.example.com npm run dev
```

The site needs Drupal CMS with its Mercury Demo template. See [Drupal setup](https://github.com/druxt-contrib/druxt-canvas/blob/0.x/docs/drupal-setup.md) for the modules and permissions.

## Good to know

- A Canvas component with no matching file renders empty. It is not an error.
- The recording leaves out the theme's default pictures, so some cards and heroes show their alternative text in a tinted box.
- The header and footer are this site's own, in `layouts/default.vue`.
- The site is read-only.

## Contributing

[CONTRIBUTING.md](CONTRIBUTING.md) covers the tests and code checks. Questions are welcome on the [Druxt Discord](https://discord.druxtjs.org).

## Licence

[MIT](LICENSE), except:

- `components/druxt/canvas/sdc/mercury/` and `utils/mercury.js` follow the Mercury theme, so they are [GPL-2.0-or-later](components/druxt/canvas/sdc/mercury/LICENSE).
- The screenshots in `docs/` show art from Drupal CMS's [Mercury Demo template](https://www.drupal.org/project/mercury_demo), which is GPL-2.0-or-later.
- The icons in `utils/icons.js` are [Phosphor Icons](https://phosphoricons.com), under their own MIT licence.
