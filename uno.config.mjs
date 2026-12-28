import presetWind from '@unocss/preset-wind'

// UnoCSS's settings for the site. The Wind preset reads Tailwind's class
// names, which is what Mercury's components are written in and what some of
// their inputs hold: a text component's size arrives from Drupal as
// "text-xl", and that value is the class.
export default {
  presets: [presetWind()],

  // Where to look for classes: the components and layouts, and the maps in
  // utils/mercury.js that turn an input's value into classes.
  content: {
    pipeline: {
      include: [/\.vue($|\?)/, /[\\/]utils[\\/]mercury\.js($|\?)/],
    },
  },

  theme: {
    // Mercury names its colours by what they are for. A site with its own
    // palette changes these, and every component follows.
    colors: {
      background: '#ffffff',
      foreground: '#0f172a',
      primary: { DEFAULT: '#1d4ed8', foreground: '#ffffff' },
      secondary: { DEFAULT: '#e5e7eb', foreground: '#1e293b' },
      accent: { DEFAULT: '#dbeafe', foreground: '#0f172a' },
      muted: { DEFAULT: '#f1f5f9', foreground: '#0f172a' },
      line: '#cbd5e1',
    },
    fontFamily: {
      sans: 'system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
    },
  },

  shortcuts: {
    // The width of the page's content, and its gutters.
    'page-width': 'mx-auto w-full max-w-6xl px-4 sm:px-6',
    // Mercury's heading sizes, which a heading's text_size input names. Each
    // steps down on a narrow screen.
    'heading-responsive-8xl': 'text-5xl sm:text-7xl lg:text-8xl',
    'heading-responsive-7xl': 'text-4xl sm:text-6xl lg:text-7xl',
    'heading-responsive-6xl': 'text-4xl sm:text-5xl lg:text-6xl',
    'heading-responsive-5xl': 'text-3xl sm:text-4xl lg:text-5xl',
    'heading-responsive-4xl': 'text-3xl lg:text-4xl',
    'heading-responsive-3xl': 'text-2xl lg:text-3xl',
    'heading-responsive-2xl': 'text-xl lg:text-2xl',
    'heading-responsive-xl': 'text-lg lg:text-xl',
    'heading-responsive-lg': 'text-lg',
    // Text an editor wrote in Canvas, which arrives as HTML: paragraphs,
    // lists, links and emphasis. The reset takes their looks away, and this
    // gives them back.
    'rich-text':
      '[&_a]:underline [&_a]:underline-offset-2 [&_ul]:list-disc [&_ul]:pl-6 [&_ol]:list-decimal [&_ol]:pl-6 [&_li]:mt-1 [&_p+p]:mt-4 [&_p+ul]:mt-4 [&_p+ol]:mt-4',
    // Drupal's editor writes this class on a centred paragraph.
    'text-align-center': 'text-center',
  },

  // The header stays under the examples' bar as the page scrolls. A link to a
  // heading, and the panels the bar opens, start below them both. One line for
  // each: UnoCSS's webpack plugin puts this in a string as it is, and a line
  // break in it would end the string.
  preflights: [
    {
      getCSS: () =>
        'html{scroll-padding-top:calc(var(--druxt-example-bar-height,0px) + 5rem)}' +
        'html{--druxt-example-panel-top:5rem}',
    },
  ],

  // Classes that are in no file here, only in the HTML Drupal sends.
  safelist: ['text-align-center'],
}
