<template>
  <component
    :is="tag"
    v-bind="link"
    class="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-sm font-medium no-underline"
    :class="look"
  >
    <MercuryIcon v-if="icon && iconFirst" :name="icon" class="h-4 w-4" />
    {{ label }}
    <MercuryIcon v-if="icon && !iconFirst" :name="icon" class="h-4 w-4" />
  </component>
</template>

<script>
import { DruxtCanvasComponentMixin } from '@druxt-contrib/canvas'
import { internal, linkable } from '~/utils/mercury'

const STYLES = {
  primary: 'bg-primary text-primary-foreground',
  secondary: 'bg-secondary text-secondary-foreground',
}

export default {
  mixins: [DruxtCanvasComponentMixin],
  props: {
    icon: { type: String, default: '' },
    iconFirst: { type: Boolean, default: false },
    label: { type: String, default: '' },
    // Canvas's name for the input. Vue keeps `style` for itself, so the
    // value is read from the instance.
    url: { type: String, default: '' },
  },
  computed: {
    look: ({ canvas }) => STYLES[(canvas.inputs || {}).style] || STYLES.primary,
    tag: ({ url }) => (!linkable(url) ? 'span' : internal(url) ? 'NuxtLink' : 'a'),
    link: ({ tag, url }) => (tag === 'NuxtLink' ? { to: url } : tag === 'a' ? { href: url } : {}),
  },
}
</script>
