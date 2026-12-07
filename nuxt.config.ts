// https://nuxt.com/docs/api/configuration/nuxt-config
const title = 'HVAC & Fire Protection Contractor in Laguna | J4MAX Builders'
const description = 'HVAC, ventilation, plumbing, fire protection and mechanical works for commercial and industrial sites across the Philippines, from Biñan City, Laguna.'

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  css: ['~/assets/css/main.css'],
  modules: ['@nuxt/ui', '@nuxt/image', '@nuxtjs/sitemap'],
  fonts: {
    families: [
      { name: 'Archivo', weights: [400, 500, 700, 800] },
    ],
  },
  site: {
    url: 'https://www.j4maxbuilders.com',
  },
  app: {
    head: {
      title,
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'theme-color', content: '#020181' },
        { name: 'description', content: description },
        // Open Graph
        { property: 'og:site_name', content: 'J4MAX Builders Inc.' },
        { property: 'og:type', content: 'website' },
        { property: 'og:url', content: 'https://www.j4maxbuilders.com/' },
        { property: 'og:title', content: title },
        { property: 'og:description', content: description },
        { property: 'og:image', content: 'https://www.j4maxbuilders.com/og-image.png' },
        { property: 'og:image:width', content: '1200' },
        { property: 'og:image:height', content: '630' },
        { property: 'og:image:alt', content: 'J4MAX Builders Inc. logo' },
        { property: 'og:locale', content: 'en_PH' },
        // Location
        { name: 'geo.region', content: 'PH' },
        { name: 'geo.placename', content: 'Philippines' },
        // Twitter
        { name: 'twitter:card', content: 'summary_large_image' },
      ],
      link: [
        { rel: 'canonical', href: 'https://www.j4maxbuilders.com/' },
        { rel: 'icon', type: 'image/svg+xml', href: '/icon.svg' },
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' },
      ],
      htmlAttrs: {
        lang: 'en',
      },
    },
  },
  postcss: {
    plugins: {
      '@tailwindcss/postcss': {},
      autoprefixer: {},
    },
  },
})
