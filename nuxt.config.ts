// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  devtools: { enabled: true },
  compatibilityDate: '2026-02-02',
  modules: ['nuxt-swiper'],
  css: [
    'swiper/css',
    'swiper/css/navigation',
    'swiper/css/pagination',
  ]
})

