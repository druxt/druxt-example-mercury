<template>
  <article
    class="flex flex-col gap-4 rounded-lg border p-6"
    :class="promote ? 'border-primary shadow-lg ring-1 ring-primary' : 'border-line'"
  >
    <h3 class="text-xl font-semibold">{{ headingText }}</h3>
    <p v-if="description" class="text-sm text-slate-600">{{ description }}</p>
    <p class="text-4xl font-semibold tracking-tight">
      {{ amount }}
      <span v-if="currencyCode" class="text-base font-normal text-slate-600">{{ currencyCode }}</span>
    </p>
    <div v-if="text" class="rich-text text-sm" v-html="text" />
    <button
      v-if="buttonLabel"
      type="button"
      class="mt-auto rounded-md border px-4 py-2 font-medium"
      :class="promote ? 'border-primary bg-primary text-primary-foreground' : 'border-line bg-secondary text-secondary-foreground'"
    >
      {{ buttonLabel }}
    </button>
  </article>
</template>

<script>
import { DruxtCanvasComponentMixin } from '@druxt-contrib/canvas'

export default {
  mixins: [DruxtCanvasComponentMixin],
  props: {
    buttonLabel: { type: String, default: '' },
    currencyCode: { type: String, default: '' },
    currencySymbol: { type: String, default: '' },
    description: { type: String, default: '' },
    headingText: { type: String, default: '' },
    price: { type: [Number, String], default: '' },
    promote: { type: Boolean, default: false },
    symbolPosition: { type: String, default: 'before' },
    // Canvas's own text format has filtered it: paragraphs, lists and links.
    text: { type: String, default: '' },
  },
  computed: {
    amount: ({ currencySymbol, price, symbolPosition }) =>
      symbolPosition === 'after' ? `${price}${currencySymbol}` : `${currencySymbol}${price}`,
  },
}
</script>
