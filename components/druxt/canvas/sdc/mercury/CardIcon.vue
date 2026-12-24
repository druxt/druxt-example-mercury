<!--
  Mercury's icon card, `sdc.mercury.card-icon`: an icon, a title and some
  text, and a link when the card has an address.

  TRY IT
  Swap the <h3> line below, the - line for the + line:
    - <h3 class="text-xl font-semibold">{{ text }}</h3>
    + <h3 class="text-xl font-semibold italic text-primary">{{ text }}</h3>
  and save. The title of every card turns blue and slants.

  HOW IT WORKS
  The classes are UnoCSS utilities, named as Tailwind names them. UnoCSS
  writes the CSS for a class the first time it sees it in a file, and
  `primary` is a colour in uno.config.mjs.
-->
<template>
  <article
    class="relative flex flex-col gap-4 p-6"
    :class="[surface, corners, edge, url ? 'transition-shadow hover:shadow-md' : '']"
  >
    <span class="inline-flex" :class="[side, mark]">
      <MercuryIcon :name="icon" :class="size" />
    </span>
    <div class="flex flex-col gap-2" :class="textAlign === 'center' ? 'text-center' : ''">
      <component :is="tag" v-bind="link" :class="url ? COVER : ''">
        <h3 class="text-xl font-semibold">{{ text }}</h3>
      </component>
      <div v-if="description" class="rich-text [&_a]:relative [&_a]:z-10" v-html="description" />
    </div>
  </article>
</template>

<script>
import { DruxtCanvasComponentMixin } from '@druxt-contrib/canvas'
import { ICON_SIZE, RADIUS, SURFACE, internal, linkable } from '~/utils/mercury'

const SIDE = { left: 'self-start', center: 'self-center', right: 'self-end' }
// The icon alone, or on a filled square.
const MARK = {
  primary: 'text-primary',
  primary_background: 'rounded-md bg-primary p-2 text-primary-foreground',
  secondary_background: 'rounded-md bg-secondary p-2 text-secondary-foreground',
}

// The title is the link, and its ::after covers the card, so all of the card
// can be clicked. The description's own links sit above that cover: a link
// around the whole card could not hold them.
const COVER = "no-underline after:absolute after:inset-0 after:content-['']"

export default {
  mixins: [DruxtCanvasComponentMixin],
  props: {
    backgroundColor: { type: String, default: '' },
    borderRadius: { type: String, default: 'medium' },
    // Canvas's own text format has filtered it: paragraphs, lists and links.
    description: { type: String, default: '' },
    icon: { type: String, default: '' },
    iconAlign: { type: String, default: 'left' },
    iconSize: { type: String, default: 'small' },
    iconStyle: { type: String, default: 'primary' },
    text: { type: String, default: '' },
    textAlign: { type: String, default: 'left' },
    url: { type: String, default: '' },
  },
  data: () => ({ COVER }),
  computed: {
    corners: ({ borderRadius }) => RADIUS[borderRadius],
    edge: ({ backgroundColor }) => (backgroundColor ? '' : 'border border-line'),
    link: ({ tag, url }) => (tag === 'NuxtLink' ? { to: url } : tag === 'a' ? { href: url } : {}),
    // On the primary ground a primary icon would not show, so it takes the
    // ground's own text colour.
    mark: ({ backgroundColor, iconStyle }) =>
      backgroundColor === 'primary' && !(iconStyle || '').endsWith('_background')
        ? 'text-primary-foreground'
        : MARK[iconStyle] || MARK.primary,
    side: ({ iconAlign }) => SIDE[iconAlign] || SIDE.left,
    size: ({ iconSize }) => ICON_SIZE[iconSize] || ICON_SIZE.small,
    surface: ({ backgroundColor }) => (backgroundColor ? SURFACE[backgroundColor] : ''),
    // The title's link, to a page of this site or elsewhere.
    tag: ({ url }) => (!linkable(url) ? 'div' : internal(url) ? 'NuxtLink' : 'a'),
  },
}
</script>
