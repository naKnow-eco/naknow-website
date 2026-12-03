/* eslint-disable @typescript-eslint/no-require-imports */
const isProd = process.env.NODE_ENV === 'production';

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  devServer: {
    port: 4004,
  },
  ssr: true,
  app: {
    head: {
      link: [
        {
          rel: 'preconnect',
          href: 'https://c.s-microsoft.com',
        },
        {
          rel: 'preload',
          as: 'font',
          type: 'font/woff2',
          href: 'https://c.s-microsoft.com/static/fonts/segoe-ui/west-european/semilight/latest.woff2',
          crossorigin: 'anonymous',
        },
        {
          rel: 'preload',
          as: 'font',
          type: 'font/woff2',
          href: 'https://c.s-microsoft.com/static/fonts/segoe-ui/west-european/normal/latest.woff2',
          crossorigin: 'anonymous',
        },
        {
          rel: 'preload',
          as: 'font',
          type: 'font/woff2',
          href: 'https://c.s-microsoft.com/static/fonts/segoe-ui/west-european/bold/latest.woff2',
          crossorigin: 'anonymous',
        },
        {
          rel: 'preload',
          as: 'font',
          type: 'font/woff2',
          href: 'https://c.s-microsoft.com/static/fonts/segoe-ui/west-european/semibold/latest.woff2',
          crossorigin: 'anonymous',
        },
        {
          rel: 'icon',
          type: 'image/svg+xml',
          href: '/small-light-naknow.svg',
          media: '(prefers-color-scheme: light)',
        },
        {
          rel: 'icon',
          type: 'image/svg+xml',
          href: '/small-dark-naknow.svg',
          media: '(prefers-color-scheme: dark)',
        },
      ],
    },
  },

  router: {
    options: {
      scrollBehaviorType: 'smooth',
    },
  },
  modules: [
    [
      '@nuxtjs/i18n',
      {
        locales: [
          {
            name: 'English',
            code: 'en',
            iso: 'en-US',
            file: 'en-US.json',
            shortName: 'EN',
          },
        ],
        langDir: 'locales/',
        defaultLocale: 'en',
        strategy: 'prefix_and_default',
        lazy: true,
        detectBrowserLanguage: false,
        compilation: {
          strictMessage: false,
        },
      },
    ],
    'nuxt-svgo',
    '@nuxt/image',
    '@nuxtjs/device',
  ],

  typescript: {
    tsConfig: {
      include: ['../types/*.d.ts', '../**/types/*.d.ts'],
    },
  },

  // Ship source maps so "valid-source-maps" passes and stack traces stay readable.
  sourcemap: {
    client: true,
  },

  css: [
    './styles/partial/main.css',
    './styles/partial/display-fix.css',
    './styles/partial/fonts.css',
    './styles/partial/colors.css',
    './styles/partial/theme.css',
  ],

  postcss: {
    plugins: {
      'postcss-import': {},
      'postcss-mixins': { mixinsDir: 'styles/mixins' },
      'postcss-simple-vars': {
        variables: {
          ...(require('./styles/variables/color').default),
          ...(require('./styles/variables/text').default),
          ...(require('./styles/variables/z-index').default),
          ...(require('./styles/variables/media').default),
          ...(require('./styles/variables/radius').default),
          ...(require('./styles/variables/size').default),
        },
      },
      'postcss-nested': {},
      'postcss-inline-media': {},
      'postcss-hexrgba': {},
      'postcss-focus-within': {},
      'postcss-gap-properties': {},
      'postcss-url': {},
      'postcss-calc': {},
      'postcss-view-sizes': {},
      'cssnano': isProd
        ? {
          preset: [
            'default',
            {
              cssDeclarationSorter: true,
              calc: true,
              colormin: true,
              convertValues: true,
              discardComments: true,
              discardDuplicates: true,
              discardEmpty: true,
              discardOverridden: true,
              discardUnused: true,
              mergeIdents: true,
              mergeLonghand: true,

              // !!NEVER ACTIVATE vvv
              mergeRules: false,
              minifyFontValues: true,
              minifyGradients: true,
              minifyParams: true,
              minifySelectors: true,
              normalizeCharset: true,
              normalizeDisplayValues: true,
              normalizePositions: true,
              normalizeRepeatStyle: true,
              normalizeString: true,
              normalizeTimingFunctions: true,
              normalizeUnicode: true,
              normalizeUrl: true,
              normalizeWhitespace: true,
              orderedValues: true,
              reduceIdents: true,
              reduceInitial: true,
              reduceTransforms: true,
              svgo: true,
              uniqueSelectors: true,
              zindex: true,
            },
          ],
        }
        : undefined,
    },
  },
});
