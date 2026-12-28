// Starts the recorded Mercury Drupal, then Nuxt: Druxt reads Drupal's schemas as
// it starts. A loading page answers on the site's port until Nuxt has something
// to show. With DRUXT_BASE_URL set, the site reads that Drupal and no recording
// starts.
import { fileURLToPath } from 'node:url'

import { start } from '@druxt/example-tools/start'

// What this example's Drupal answers on top of the recording.
const extension = fileURLToPath(new URL('../mock/extension.mjs', import.meta.url))

// The recording: Drupal CMS's Mercury Demo site, with its Canvas pages.
await start({ preset: 'mercury', extension })
