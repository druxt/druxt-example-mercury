# Agent instructions

A Druxt example site on Nuxt 2: Drupal CMS's Mercury Demo site, its Canvas
pages rendered through `@druxt-contrib/canvas` and styled with UnoCSS. It runs
against a mock Drupal, with no Drupal site. Most people meet it on StackBlitz,
which installs the root package and runs `npm run dev` in the visitor's
browser.

## Rules

- **The root `package.json` is what a visitor installs.** Never add a lint,
  test or build-time tool to it, as a dependency or a devDependency. Tools go
  in `tools/package.json`, which only contributors and the pipeline install.
  Playwright is in `test/package.json`, for the same reason.
  A change to the root's dependencies or its lock file changes every
  visitor's start, so make one only when the site itself needs it.
- **`npm install && npm run dev` must keep working**, here and on StackBlitz:
  the site on port 3000, the mock on 3005, Nuxt behind the loading page.
  StackBlitz cannot be tested from the pipeline, so say when a change to
  `scripts/` has not been tried there.
- **`DRUXT_BASE_URL` names a real Drupal, and then no mock starts.** Every
  place that reads Drupal's address reads it from there:
  `@druxt/example-tools/start` and `nuxt.config.js`.
- **`example.json` is a contract.** The list of Druxt examples reads it and
  checks this repository against it: the fields, a `dev` script, the smoke
  spec at `test/smoke.spec.mjs`, the StackBlitz link and `DRUXT_BASE_URL` in
  the README. Keep `features` and `drupalOnly` true to what the site shows.
- **A build that passes proves nothing about a Canvas page.** A component with
  no wrapper renders empty, with no error. A new Canvas component needs a
  wrapper, and the smoke spec needs to look for words only that wrapper
  renders. Look at the page in a browser before saying it renders.
- **The smoke spec finds things as a reader does**: by heading, link name and
  visible text. No class selectors and no framework globals such as
  `window.$nuxt`, so the same spec can pass on a later Nuxt.
- **The Canvas wrappers and the screenshots are GPL-2.0-or-later, and the rest
  is MIT.** The screenshots in `docs/` show the template's art. The
  wrappers in `components/druxt/canvas/sdc/mercury/` and the class tables in
  `utils/mercury.js` follow the Mercury theme's templates. Code taken from the
  theme goes there and nowhere else.
- **This repository is public.** Nothing that resolves only on a private
  network may reach a tracked file: no internal URLs, hostnames, repository
  names or issue links, in any file including comments and lock files.
  `npm run lint:private` enforces the URL-shaped half of this.
- **Conventional Commits**, and the same for pull request and merge request
  titles. This repository squash-merges, so the title becomes the commit
  subject, and a prose title breaks the next push to the target branch.
- **No AI tool is credited.** No co-author trailer naming an assistant, no
  generated-with footer, no session link, in commits, descriptions or tracked
  files. The work is the author's. The commit-msg hook rejects it locally, and
  `npm run lint:attribution` and the pipeline check the rest.
- **The coverage floor in `jest.config.js` goes up, never down.**
- **An advisory is accepted by a person, not by the check.** Do not run
  `npm run lint:audit -- --write` to make the audit pass without reading what
  it adds to `tools/audit-accepted.json`.
- **Never bypass the hooks.** If the tools are not installed, install them:
  `npm run tools:install`.

## Layout

| Path               | Purpose                                                                |
| ------------------ | ---------------------------------------------------------------------- |
| `example.json`     | The example's manifest, which the list of Druxt examples reads         |
| `nuxt.config.js`   | The site: Druxt pointed at the mock, the Canvas module and UnoCSS      |
| `components/`      | A wrapper for each Canvas component, and the parts they share          |
| `layouts/`         | The header, the footer and the "Page not found" page                   |
| `uno.config.mjs`   | UnoCSS: the preset, the colours and the shortcuts                      |
| `utils/`           | Class names for Mercury's options, the icons, and where links open     |
| `DEMO.md`          | The first-visit guide                                                  |
| `guide.json`       | The same steps, for "Try it" in the site                               |
| `scripts/`         | What `npm run dev` runs: `@druxt/example-tools` with this preset       |
| `mock/`            | What this demo's Drupal answers on top of the mock's recording         |
| `test/`            | Jest tests for the guide, the mock and the tools, and the smoke spec   |
| `tools/`           | The lint and test tools, their configuration and the repository checks |
| `.githooks/`       | Committed hooks, enabled by `npm run tools:install`                    |
| `.gitlab/scripts/` | Content checks, copied from the standard                               |

The configuration files at the root that only point into `tools/`
(`eslint.config.js`, `commitlint.config.js`, `jest.config.js`) are there
because each tool, and the standard's checker, looks for them at the root.

## Commands

```sh
npm install            # the site, as a visitor gets it
npm run dev            # the mock on 3005, the site on 3000
npm run build          # the site built against the mock
npm run tools:install  # the lint and test tools, and the git hooks
npm test               # unit tests, coverage floor enforced
npm run test:smoke     # the site in a browser, after test:smoke:install
npm run lint           # every linter that needs no network
npm run lint:audit     # advisories, against the accepted list
```

## Toolchain

Node 22 for the tools, pinned in `.mise.toml`. The site runs on Node 18 and
later. Nuxt 2 builds with webpack 4, which needs Node's legacy OpenSSL
provider on Node 17 and later; `@druxt/example-tools/start` sets it. npm is
pinned in `packageManager`, and the pipeline takes it through corepack.

UnoCSS stays on 0.64: later releases of its webpack plugin need webpack 5,
and Nuxt 2 builds with webpack 4. Its packages are ES modules, so the
configuration is `uno.config.mjs`, and a change to it needs the dev server
started again.

## Wrappers

`@druxt-contrib/canvas` renders a Canvas component through the component
named after its id: `sdc.mercury.card-icon` is `DruxtCanvasSdcMercuryCardIcon`,
which is `components/druxt/canvas/sdc/mercury/CardIcon.vue`.

- Inputs arrive as props in camelCase. An input named `style` or `class`
  cannot be a prop in Vue 2: read it from `canvas.inputs`.
- A wrapper for a code component is in `components/druxt/canvas/js/`, where its
  id says: `js.acme_banner` is `AcmeBanner.vue`, and `js.druxt_card` is
  `druxt/Card.vue`. The word "druxt" has to be a folder: Nuxt 2 drops the
  folders' names from a component's name when the file's own name begins with
  one of them.
- A link goes through `components/mercury/Link.vue`, which asks Druxt's
  `resolveLink` how an address is reached. Never test an address by hand.
- UnoCSS writes a class only when it reads the name in a file. Where a class
  name arrives from Drupal as a value, list the names the wrapper can be sent,
  as `Heading.vue` and `Text.vue` do.
