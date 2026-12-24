<template>
  <div class="flex" :class="[direction, gap, items, self, corners, inset, surface]">
    <slot name="group_slot" />
  </div>
</template>

<script>
import { DruxtCanvasComponentMixin } from '@druxt-contrib/canvas'
import { RADIUS, SURFACE } from '~/utils/mercury'

const DIRECTION = {
  row: 'flex-row flex-wrap',
  column: 'flex-col',
  'row-reverse': 'flex-row-reverse flex-wrap',
  'column-reverse': 'flex-col-reverse',
}
const GAP = { sm: 'gap-2', md: 'gap-4', lg: 'gap-8', xl: 'gap-16' }
// Where the group's content sits within it.
const ITEMS = {
  start: 'items-start justify-start',
  center: 'items-center justify-center',
  end: 'items-end justify-end',
}
// Where the group sits within what holds it.
const SELF = { start: 'self-start', center: 'self-center', end: 'self-end' }
const PADDING = { sm: 'p-4', md: 'p-8', lg: 'p-16', xl: 'p-32' }

export default {
  mixins: [DruxtCanvasComponentMixin],
  props: {
    background: { type: String, default: '' },
    flexAlign: { type: String, default: 'center' },
    flexDirection: { type: String, default: 'column' },
    flexGap: { type: String, default: '' },
    itemsAlign: { type: String, default: 'start' },
    padding: { type: String, default: '' },
    radius: { type: String, default: '' },
  },
  computed: {
    corners: ({ radius }) => RADIUS[radius],
    direction: ({ flexDirection }) => DIRECTION[flexDirection] || DIRECTION.column,
    gap: ({ flexGap }) => GAP[flexGap],
    inset: ({ padding }) => PADDING[padding],
    items: ({ itemsAlign }) => ITEMS[itemsAlign] || ITEMS.start,
    self: ({ flexAlign }) => SELF[flexAlign] || SELF.center,
    surface: ({ background }) => (background ? SURFACE[background] : ''),
  },
}
</script>
