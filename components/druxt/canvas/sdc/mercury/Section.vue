<template>
  <section :class="surface" :style="space">
    <div class="page-width">
      <div class="mx-auto flex w-full flex-col gap-8" :class="span">
        <header v-if="sectionHeader && $scopedSlots.header_slot">
          <slot name="header_slot" />
        </header>
        <div class="grid w-full min-w-0 gap-6 [&>*]:min-w-0" :class="[narrow, wide]">
          <slot name="main_slot" />
        </div>
        <footer v-if="sectionFooter && $scopedSlots.footer_slot">
          <slot name="footer_slot" />
        </footer>
      </div>
    </div>
  </section>
</template>

<script>
import { DruxtCanvasComponentMixin } from '@druxt-contrib/canvas'
import { SURFACE, length } from '~/utils/mercury'

const WIDTH = {
  '100%': '',
  '90%': 'lg:max-w-[90%]',
  '80%': 'lg:max-w-[80%]',
  '75%': 'lg:max-w-[75%]',
  '50%': 'lg:max-w-[50%]',
}
const COLUMNS = {
  100: 'md:grid-cols-1',
  '50-50': 'md:grid-cols-2',
  '33-33-33': 'md:grid-cols-3',
  '75-25': 'md:grid-cols-[3fr_1fr]',
  '25-75': 'md:grid-cols-[1fr_3fr]',
  '67-33': 'md:grid-cols-[2fr_1fr]',
  '33-67': 'md:grid-cols-[1fr_2fr]',
  '50-25-25': 'md:grid-cols-[2fr_1fr_1fr]',
  '25-25-50': 'md:grid-cols-[1fr_1fr_2fr]',
  '25-25-25-25': 'sm:grid-cols-2 lg:grid-cols-4',
}
const MOBILE = { 1: 'grid-cols-1', 2: 'grid-cols-2', 3: 'grid-cols-3' }

export default {
  mixins: [DruxtCanvasComponentMixin],
  props: {
    backgroundColor: { type: String, default: '' },
    columns: { type: [String, Number], default: '100' },
    marginBlockEnd: { type: [String, Number], default: 0 },
    marginBlockStart: { type: [String, Number], default: 0 },
    mobileColumns: { type: [String, Number], default: '1' },
    paddingBlockEnd: { type: [String, Number], default: 0 },
    paddingBlockStart: { type: [String, Number], default: 0 },
    sectionFooter: { type: Boolean, default: false },
    sectionHeader: { type: Boolean, default: true },
    width: { type: String, default: '100%' },
  },
  computed: {
    narrow: ({ mobileColumns }) => MOBILE[mobileColumns] || MOBILE[1],
    // Mercury gives a section's space in pixels, so it is a style, not a class.
    space: ({ marginBlockEnd, marginBlockStart, paddingBlockEnd, paddingBlockStart }) => ({
      marginBlockStart: length(marginBlockStart),
      marginBlockEnd: length(marginBlockEnd),
      paddingBlockStart: length(paddingBlockStart),
      paddingBlockEnd: length(paddingBlockEnd),
    }),
    span: ({ width }) => WIDTH[width],
    surface: ({ backgroundColor }) => (backgroundColor ? SURFACE[backgroundColor] : ''),
    wide: ({ columns }) => COLUMNS[columns] || COLUMNS[100],
  },
}
</script>
