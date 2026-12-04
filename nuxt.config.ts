// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({

  modules: [
    '@nuxtjs/seo',
    '@nuxt/eslint',
    '@nuxt/content',
    '@nuxt/fonts',
    '@nuxt/image',
    'nuxt-studio',
    'vuetify-nuxt-module',
  ],

  devtools: { enabled: true },
  app: {
    head: {
      htmlAttrs: {
        lang: 'en',
      },
      link: [
        { rel: 'icon', href: '/favicon.ico', sizes: '32x32' },
        { rel: 'icon', href: '/favicon.svg', type: 'image/svg+xml' },
        { rel: 'apple-touch-icon', href: '/apple-touch-icon.png', sizes: '180x180' },
      ],
      meta: [
        { name: 'theme-color', content: '#0d0a1a' },
      ],
    },
  },
  css: ['~/assets/styles/main.scss'],

  site: {
    url: 'https://vaem.org',
    name: 'VAEM',
  },

  content: {
    preview: {
      api: 'https://api.nuxt.studio',
    },
    build: {
      markdown: {
        highlight: {
          theme: 'github-dark-default',
        },
      },
    },
    renderer: {
      anchorLinks: false,
    },
  },
  future: {
    compatibilityVersion: 4,
  },

  compatibilityDate: '2025-04-03',

  eslint: {
    config: {
      stylistic: true,
    },
  },
  fonts: {
    families: [
      { name: 'Plus Jakarta Sans', provider: 'google', weights: [500, 600, 700, 800] },
      { name: 'Inter', provider: 'google', weights: [400, 500, 600] },
      { name: 'JetBrains Mono', provider: 'google', weights: [400, 500] },
    ],
  },
  studio: {
    route: '/_studio',
    i18n: {
      defaultLocale: 'nl',
    },
    repository: {
      provider: 'github',
      owner: 'vaem-org',
      repo: 'website',
      branch: 'main',
    },
    auth: {
      github: {},
    },
  },
  vuetify: {
    moduleOptions: {
      styles: {
        configFile: 'assets/styles/settings.scss',
      },
    },
    vuetifyOptions: {
      theme: {
        defaultTheme: 'vaemDark',
        themes: {
          vaemDark: {
            dark: true,
            colors: {
              'background': '#0d0a1a',
              'surface': '#161229',
              'surface-bright': '#1f1938',
              'surface-variant': '#262044',
              'primary': '#e048b8',
              'secondary': '#08aeea',
              'accent': '#2af598',
              'info': '#38bdf8',
              'success': '#2af598',
              'warning': '#fbda61',
              'error': '#fb7185',
              'on-background': '#f4f2fa',
              'on-surface': '#f4f2fa',
              'on-primary': '#ffffff',
            },
          },
        },
      },
      icons: {
        defaultSet: 'mdi-svg',
        svg: {
          mdi: {
            aliases: {
              mdiHotTub: 'mdiHotTub',
              mdiLightningBoltCircle: 'mdiLightningBoltCircle',
              mdiCellphone: 'mdiCellphone',
              mdiEmail: 'mdiEmail',
              mdiEmailOutline: 'mdiEmailOutline',
              mdiRocketLaunchOutline: 'mdiRocketLaunchOutline',
              mdiCloudOutline: 'mdiCloudOutline',
              mdiPlayCircleOutline: 'mdiPlayCircleOutline',
              mdiMonitorCellphone: 'mdiMonitorCellphone',
              mdiContentCopy: 'mdiContentCopy',
              mdiCheck: 'mdiCheck',
              mdiArrowRight: 'mdiArrowRight',
              mdiOpenInNew: 'mdiOpenInNew',
              mdiShieldAlertOutline: 'mdiShieldAlertOutline',
              mdiInformationOutline: 'mdiInformationOutline',
              mdiConsole: 'mdiConsole',
              mdiDocker: 'mdiDocker',
              mdiAt: 'mdiAt',
              mdiGithub: 'mdiGithub',
            },
          },
        },
      },
    },
  },
})
