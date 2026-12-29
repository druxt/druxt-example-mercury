<template>
  <!-- A button with an address is a link. One with none is a button that does
       nothing yet, as in Drupal. -->
  <MercuryLink
    :url="disabled ? '' : href"
    tag="button"
    :disabled="disabled"
    class="inline-flex items-center justify-center gap-2 rounded-md border font-medium no-underline transition-colors"
    :class="[look, scale, mobileWidth ? 'w-full sm:w-auto' : '', disabled ? 'cursor-not-allowed opacity-50' : '']"
  >
    <MercuryIcon v-if="icon && iconFirst" :name="icon" class="h-4 w-4" />
    {{ label }}
    <MercuryIcon v-if="icon && !iconFirst" :name="icon" class="h-4 w-4" />
  </MercuryLink>
</template>

<script>
import { DruxtCanvasComponentMixin } from '@druxt-contrib/canvas'

const VARIANTS = {
  primary: 'border-primary bg-primary text-primary-foreground hover:bg-blue-800',
  'primary-inverted': 'border-white bg-white text-primary hover:bg-slate-100',
  secondary: 'border-line bg-secondary text-secondary-foreground hover:bg-slate-300',
  'secondary-inverted': 'border-accent bg-foreground text-accent hover:bg-foreground/80',
}

const SIZES = {
  small: 'px-3 py-1.5 text-sm',
  medium: 'px-4 py-2 text-base',
  large: 'px-6 py-3 text-lg',
}

export default {
  mixins: [DruxtCanvasComponentMixin],
  props: {
    disabled: { type: Boolean, default: false },
    href: { type: String, default: '' },
    icon: { type: String, default: '' },
    iconFirst: { type: Boolean, default: false },
    label: { type: String, default: '' },
    mobileWidth: { type: Boolean, default: false },
    size: { type: String, default: 'medium' },
    variant: { type: String, default: 'primary' },
  },
  computed: {
    look: ({ variant }) => VARIANTS[variant] || VARIANTS.primary,
    scale: ({ size }) => SIZES[size] || SIZES.medium,
  },
}
</script>
