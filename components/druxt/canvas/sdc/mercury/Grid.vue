<template>
  <div class="mx-auto w-full" :class="span">
    <div class="grid w-full min-w-0 gap-6 [&>*]:min-w-0" :class="[narrow, wide]">
      <slot name="main_slot" />
    </div>
  </div>
</template>

<script>
import { DruxtCanvasComponentMixin } from '@druxt-contrib/canvas'

const WIDTH = {
  '100%': '',
  '90%': 'lg:max-w-[90%]',
  '80%': 'lg:max-w-[80%]',
  '70%': 'lg:max-w-[70%]',
  '60%': 'lg:max-w-[60%]',
  '50%': 'lg:max-w-[50%]',
}
const COLUMNS = {
  '1 column': 'md:grid-cols-1',
  '2 columns': 'md:grid-cols-2',
  '3 columns': 'md:grid-cols-3',
  '4 columns': 'sm:grid-cols-2 lg:grid-cols-4',
  '5 columns': 'sm:grid-cols-2 lg:grid-cols-5',
  '6 columns': 'sm:grid-cols-3 lg:grid-cols-6',
  '2 columns 75%-25%': 'md:grid-cols-[3fr_1fr]',
  '2 columns 25%-75%': 'md:grid-cols-[1fr_3fr]',
  '2 columns 67%-33%': 'md:grid-cols-[2fr_1fr]',
  '2 columns 33%-67%': 'md:grid-cols-[1fr_2fr]',
  '3 columns 50%-25%-25%': 'md:grid-cols-[2fr_1fr_1fr]',
  '3 columns 25%-25%-50%': 'md:grid-cols-[1fr_1fr_2fr]',
}
const MOBILE = { 1: 'grid-cols-1', 2: 'grid-cols-2', 3: 'grid-cols-3' }

export default {
  mixins: [DruxtCanvasComponentMixin],
  props: {
    columns: { type: String, default: '1 column' },
    mobileColumns: { type: [String, Number], default: '1' },
    width: { type: String, default: '100%' },
  },
  computed: {
    narrow: ({ mobileColumns }) => MOBILE[mobileColumns] || MOBILE[1],
    span: ({ width }) => WIDTH[width],
    wide: ({ columns }) => COLUMNS[columns] || COLUMNS['1 column'],
  },
}
</script>
