// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  ssr: false,
  app: {
    baseURL: './',
    head: {
      title: 'Nuxt 3 Electron Template',
    }
  },

  devtools: { enabled: true }
})
