<!-- The page for a path that Drupal does not know, or that failed. -->
<template>
  <div class="page-width flex flex-col items-start gap-4 py-24">
    <DruxtExampleNote
      v-if="error.statusCode === 404"
      file="layouts/error.vue"
      body="Druxt Router asks Drupal what is at each address before it draws a page. Drupal found nothing at this one, so Nuxt shows this file, with the status that Drupal gave."
    />
    <h1 class="heading-responsive-5xl font-semibold tracking-tight">
      {{ error.statusCode === 404 ? 'Page not found' : 'Something went wrong' }}
    </h1>
    <p class="text-lg text-slate-600">
      {{ error.statusCode === 404 ? 'There is no page at this address.' : error.message }}
    </p>
    <NuxtLink to="/" class="font-medium text-primary underline underline-offset-2">Go to the front page</NuxtLink>
  </div>
</template>

<script>
export default {
  props: {
    error: { type: Object, default: () => ({}) },
  },
}
</script>
