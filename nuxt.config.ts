export default defineNuxtConfig({
  modules: ['@nuxt/ui', 'nuxt-auth-utils'],
  css: ['~/app/assets/css/main.css'],
  devtools: { enabled: true },
  runtimeConfig: {
    session: {
      maxAge: 60 * 60 * 24 * 7
    }
  }
})
