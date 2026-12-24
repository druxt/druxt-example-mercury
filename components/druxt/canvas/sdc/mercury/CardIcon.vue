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
  <component
    :is="tag"
    v-bind="link"
    class="flex flex-col gap-4 p-6 no-underline"
    :class="[surface, corners, edge, url ? 'transition-shadow hover:shadow-md' : '']"
  >
    <span class="inline-flex" :class="[side, mark]">
      <MercuryIcon :name="icon" :class="size" />
    </span>
    <div class="flex flex-col gap-2" :class="textAlign === 'center' ? 'text-center' : ''">
      <h3 class="text-xl font-semibold">{{ text }}</h3>
      <div v-if="description" class="rich-text" v-html="description" />
    </div>
  </component>
</template>

<script>
import { DruxtCanvasComponentMixin } from '@druxt-contrib/canvas'
import { ICON_SIZE, RADIUS, SURFACE, internal } from '~/utils/mercury'

const SIDE = { left: 'self-start', center: 'self-center', right: 'self-end' }
// The icon alone, or on a filled square.
const MARK = {
  primary: 'text-primary',
  primary_background: 'rounded-md bg-primary p-2 text-primary-foreground',
  secondary_background: 'rounded-md bg-secondary p-2 text-secondary-foreground',
}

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
    // A card with an address is one link, to a page of this site or elsewhere.
    tag: ({ url }) => (!url ? 'article' : internal(url) ? 'NuxtLink' : 'a'),
  },
}
</script>
