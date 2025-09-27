import tailwindcss from "@tailwindcss/vite";

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: ['@nuxt/ui'],
  css: ['~/assets/main.css'],
  vite: {
    plugins: [tailwindcss()],
    optimizeDeps: {
      exclude: ['react-compiler-runtime']
    },
    ssr: {
      noExternal: ['@sanity/client']
    }
  },
  nitro: {
    experimental: {
      wasm: true
    }
  },
  runtimeConfig: {
    public: {
      sanityProjectId: process.env.SANITY_PROJECT_ID,
      sanityDataset: process.env.SANITY_DATASET,
      sanityApiVersion: '2025-01-01'
    }
  }
})