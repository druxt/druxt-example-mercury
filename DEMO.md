# Welcome to the Druxt example

This is a whole website, and you are looking at it in your browser. You
install nothing on your computer, and your changes stay inside this example.
Break it as much as you like. To start again, reload the page in StackBlitz,
or run `git checkout . && git clean -fd` in the terminal in GitHub Codespaces.

The site is Mercury Demo, a Drupal CMS site whose pages an editor builds in
Drupal Canvas by placing components. Druxt draws every page from what Drupal
sends, using Vue components you can edit.

Reading tip: this file reads fine as it is. For a formatted view, press the
"Open Preview to the Side" button at the top right of the editor.

## How the screen is laid out

- On the left, the files. This is the code of the site.
- On the right, the site itself, live.
- At the bottom, the terminal, where the site was started.

The first start takes a few minutes. In GitHub Codespaces, GitHub first shows
a warning page about a development port in its place: choose Continue. When
the site appears on the right, you are ready.

The dark bar over the site is the example's own. **Try it** opens the same
steps as below. **Notes** shows and hides the explanations in the pages, and
each one can show what Drupal sent. **Components** outlines the parts of the
page: click one to see the file that draws it, and its code. On a phone, these
two are in the menu. The name on the left goes to the other Druxt examples.

## Four things to try

Each step names a file. Click it in the file list on the left to open it,
or press "Open in the editor" in "Try it". Save with Ctrl+S, or Cmd+S on a
Mac. The site on the right follows.

A change is shown as a diff: the line to take out starts with -, and the
line to put in starts with +. Type the line without its sign.

### 1. Change every heading at once

Open: components/druxt/canvas/sdc/mercury/Heading.vue

In the template, swap this line:

    - {{ headingText }}
    + Druxt: {{ headingText }}

Save. The headings of the front page's sections now start with "Druxt:". One
component draws them all. Cards and accordions draw titles of their own.

Drupal calls this component `sdc.mercury.heading`. The file's path gives it
the name DruxtCanvasSdcMercuryHeading, and that is how the two meet.

### 2. Restyle the cards with UnoCSS

Open: components/druxt/canvas/sdc/mercury/CardIcon.vue

Swap this line:

    - <h3 class="text-xl font-semibold">{{ text }}</h3>
    + <h3 class="text-xl font-semibold italic text-primary">{{ text }}</h3>

Save. The title of every card on the front page turns blue and slants.

The classes are UnoCSS utilities, named as Tailwind names them. UnoCSS writes
the CSS for a class the first time it sees it in a file. `primary` is a colour
in uno.config.mjs.

### 3. See what Drupal sends

There is no Drupal site here. A mock replays the answers a real Drupal CMS
site gave, and Druxt cannot tell the difference.

Open: nuxt.config.js

The "druxt" section points Druxt at the mock with this line, and Druxt sends
its requests there through the site's own address:

    baseUrl: backend

To see one of those answers, replace everything after the site's address
with:

    /jsonapi/canvas_page/canvas_page

Each page has a list of components. Each component has an id, such as
`sdc.mercury.heading`, and the values an editor gave it.

### 4. Change the frame around every page

Open: layouts/default.vue

Near the end, swap this line:

    - <p><strong>Mercury Demo</strong>, a Drupal CMS site rendered by Druxt.</p>
    + <p><strong>Mercury Demo</strong>, a Drupal CMS site I have changed.</p>

Save. The footer of every page changes. The header in the same file holds
Drupal's main menu, which Druxt draws from what Drupal sends.

## Turning the bar off

The bar's buttons hide the notes and the components, and the browser remembers
it.

To have the site alone, open nuxt.config.js. The "druxtExample" section is
what the bar, the notes and the rest read. Put this in place of the whole
section:

    druxtExample: false,

The site draws none of them then. They come from the `@druxt/example-tools`
package, which every Druxt example shares.

## Where to go next

- The Druxt documentation: <https://druxtjs.org>
- Druxt's Canvas module: <https://github.com/druxt-contrib/druxt-canvas>
- This example's code: <https://github.com/druxt/druxt-example-mercury>
- README.md, in the file list, explains how the example is built.
