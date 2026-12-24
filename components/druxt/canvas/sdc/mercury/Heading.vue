<!--
  Mercury's heading, `sdc.mercury.heading`: every heading on a Canvas page.

  TRY IT
  Swap the {{ headingText }} line below, the - line for the + line:
    - {{ headingText }}
    + Druxt: {{ headingText }}
  and save. Every heading on the page changes, with no reload.

  HOW IT WORKS
  @druxt-contrib/canvas looks for a component named after the Canvas
  component's id. This file's path makes it DruxtCanvasSdcMercuryHeading, so
  it draws `sdc.mercury.heading`. The values an editor gave the heading in
  Drupal arrive as props: heading_text is headingText.
-->
<template>
  <component
    :is="`h${level}`"
    class="text-balance font-semibold tracking-tight"
    :class="[size, color, side]"
  >
    <MercuryLink :url="url">
      {{ headingText }}
    </MercuryLink>
  </component>
</template>

<script>
import { DruxtCanvasComponentMixin } from '@druxt-contrib/canvas'
import { TEXT_COLOR } from '~/utils/mercury'

// Each size is a shortcut in uno.config.mjs. They are listed here so that
// UnoCSS writes them: the value itself arrives from Drupal.
const SIZES = [
  'heading-responsive-8xl',
  'heading-responsive-7xl',
  'heading-responsive-6xl',
  'heading-responsive-5xl',
  'heading-responsive-4xl',
  'heading-responsive-3xl',
  'heading-responsive-2xl',
  'heading-responsive-xl',
  'heading-responsive-lg',
]

// The side is always said, since a billboard centres the text inside it.
const ALIGN = { left: 'text-left', center: 'text-center', right: 'text-right' }

export default {
  mixins: [DruxtCanvasComponentMixin],
  props: {
    align: { type: String, default: 'left' },
    headingText: { type: String, default: '' },
    level: { type: [Number, String], default: 2 },
    textColor: { type: String, default: 'default' },
    textSize: { type: String, default: 'heading-responsive-4xl' },
    url: { type: String, default: '' },
  },
  computed: {
    color: ({ textColor }) => TEXT_COLOR[textColor],
    side: ({ align }) => ALIGN[align] || ALIGN.left,
    size: ({ textSize }) => (SIZES.includes(textSize) ? textSize : 'heading-responsive-4xl'),
  },
}
</script>
