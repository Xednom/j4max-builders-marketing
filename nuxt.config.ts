// https://nuxt.com/docs/api/configuration/nuxt-config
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
      title: 'J4MAX Builders Inc.',
      titleTemplate: '%s | Engineering Excellence',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'theme-color', content: '#020181' },
        { name: 'description', content: 'J4MAX Builders Inc. provides innovative and sustainable engineering solutions with excellence and integrity. Specializing in HVAC, Mechanical, Fire Protection, and more.' },
        // Open Graph
        { property: 'og:site_name', content: 'J4MAX Builders Inc.' },
        { property: 'og:type', content: 'website' },
        { property: 'og:title', content: 'J4MAX Builders Inc. - Engineering Excellence' },
        { property: 'og:description', content: 'Innovative and sustainable engineering solutions. We deliver high-quality products and exceptional technical support.' },
        { property: 'og:image', content: 'https://www.j4maxbuilders.com/og-image.png' },
        { property: 'og:image:width', content: '1200' },
        { property: 'og:image:height', content: '630' },
        { property: 'og:locale', content: 'en_PH' },
        // Location
        { name: 'geo.region', content: 'PH' },
        { name: 'geo.placename', content: 'Philippines' },
        // Twitter
        { name: 'twitter:card', content: 'summary_large_image' },
        { name: 'twitter:title', content: 'J4MAX Builders Inc. - Engineering Excellence' },
        { name: 'twitter:description', content: 'Innovative and sustainable engineering solutions. We deliver high-quality products and exceptional technical support.' },
        { name: 'twitter:image', content: 'https://www.j4maxbuilders.com/og-image.png' },
      ],
      link: [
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
