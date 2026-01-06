// https://nuxt.com/docs/api/configuration/nuxt-config

export default defineNuxtConfig({
  app: {
    head: {
      title: "STAI Sayid Sabiq Indramayu",
      link: [{ rel: "icon", type: "image/x-icon", href: "/logo_stai.png" }],
    },
  },
  compatibilityDate: "2025-07-15",
  components: [
    {
      path: "~/components",
    },
  ],
  devtools: { enabled: true },
  modules: ["@nuxtjs/tailwindcss", "@nuxtjs/color-mode"],
  css: ["~/assets/css/main.css"],
  tailwindcss: {
    cssPath: "~/assets/css/main.css",
    configPath: "tailwind.config.js",
    exposeConfig: false,
    viewer: true,
  },
  colorMode: {
    classSuffix: "",
    preference: "dark", // default theme
    fallback: "dark",
  },
});
