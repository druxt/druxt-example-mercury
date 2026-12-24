// SPDX-License-Identifier: GPL-2.0-or-later
//
// What Mercury's inputs mean, as UnoCSS classes. Mercury's components share
// these names, so the wrappers in components/druxt/canvas/sdc/mercury/ share
// these maps. UnoCSS reads this file for the classes it writes.

/** A surface's background and the text colour that reads on it. */
export const SURFACE = {
  primary: 'bg-primary text-primary-foreground',
  secondary: 'bg-secondary text-secondary-foreground',
  accent: 'bg-accent text-accent-foreground',
  muted: 'bg-muted text-muted-foreground',
  inverted: 'bg-foreground text-background',
  background: 'bg-background text-foreground',
  default: 'bg-muted text-muted-foreground',
}

/** A heading's or a text's colour. */
export const TEXT_COLOR = {
  default: '',
  inverted: 'text-white',
  primary: 'text-primary',
  muted: 'text-slate-500',
  accent: 'text-blue-400',
}

/** How round a corner is, by either of the two sets of names Mercury uses. */
export const RADIUS = {
  small: 'rounded',
  medium: 'rounded-lg',
  large: 'rounded-2xl',
  sm: 'rounded',
  md: 'rounded-lg',
  lg: 'rounded-xl',
  xl: 'rounded-2xl',
}

/** An image's shape. */
export const RATIO = {
  '1:1': 'aspect-square',
  '4:3': 'aspect-[4/3]',
  '3:2': 'aspect-[3/2]',
  '16:9': 'aspect-video',
  '2:1': 'aspect-[2/1]',
}

/** An icon's size. */
export const ICON_SIZE = {
  'extra-small': 'h-4 w-4',
  small: 'h-6 w-6',
  medium: 'h-8 w-8',
  large: 'h-12 w-12',
  'extra-large': 'h-16 w-16',
}

/**
 * A length Mercury gives in pixels, such as a section's "64", in rem.
 *
 * @param {string|number} pixels - The amount.
 * @returns {string|undefined} The length, or nothing for none.
 */
export const length = (pixels) => {
  const amount = Number(pixels)
  return Number.isFinite(amount) && amount > 0 ? `${amount / 16}rem` : undefined
}

/**
 * Where a media input's file is. Canvas adds a query to an image's address
 * that describes its other widths, which the file's own address does not need.
 *
 * @param {{ src?: string }} [media] - The input.
 * @returns {string} The address, or nothing.
 */
export const source = (media) => String((media || {}).src || '').split('?')[0]

/**
 * Whether an address is a page of this site, for a link that changes the page
 * without a reload.
 *
 * @param {string} href - The address.
 * @returns {boolean} True for a path, false for a fragment or another site.
 */
export const internal = (href) => /^\/(?!\/)/.test(String(href || ''))

/**
 * Whether an address can be a link: a path, a fragment, or a web, mail or
 * phone address. A browser runs a `javascript:` address, and skips the spaces
 * and control characters in one.
 *
 * @param {string} href - The address.
 * @returns {boolean} False for nothing and for any other scheme.
 */
export const linkable = (href) => {
  const address = String(href || '').replace(/[^\x21-\uffff]/g, '')
  const [, scheme] = /^([a-z][a-z\d+.-]*):/i.exec(address) || []
  return Boolean(address) && (!scheme || /^(?:https?|mailto|tel)$/i.test(scheme))
}
