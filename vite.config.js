import { fileURLToPath, URL } from "node:url";

import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import vueDevTools from "vite-plugin-vue-devtools";
import tailwindcss from '@tailwindcss/vite'
import { VitePWA } from "vite-plugin-pwa";

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    vue(),
    vueDevTools(),
    tailwindcss(),
    VitePWA({
      registerType: "autoUpdate", // ⚙️ Mise à jour automatique du Service Worker

      // Options spécifiques pour l’environnement de développement
      devOptions: {
        enabled: true, // 🔧 Active PWA en local (utile pour les tests offline/dev)
        type: "module",
      },

      // 📦 Définition des assets à pré-cacher (par Workbox)
      workbox: {
        globPatterns: ["**/*.{js,css,html,ico,png,svg,webp,woff2}"], // Fichiers à précacher
        cleanupOutdatedCaches: true, // 🔄 Supprimer les anciens caches obsolètes
        runtimeCaching: [
          {
            urlPattern: /^https:\/\/fonts\.googleapis\.com\/.*/i,
            handler: "CacheFirst",
            options: {
              cacheName: "google-fonts-stylesheets",
              expiration: {
                maxEntries: 10,
                maxAgeSeconds: 60 * 60 * 24 * 365, // 1 an
              },
            },
          },
          {
            urlPattern: /^https:\/\/fonts\.gstatic\.com\/.*/i,
            handler: "CacheFirst",
            options: {
              cacheName: "google-fonts-webfonts",
              expiration: {
                maxEntries: 10,
                maxAgeSeconds: 60 * 60 * 24 * 365,
              },
            },
          },
          {
            urlPattern: /\.(?:png|jpg|jpeg|svg|webp|ico)$/i,
            handler: "CacheFirst",
            options: {
              cacheName: "images",
              expiration: {
                maxEntries: 60,
                maxAgeSeconds: 30 * 24 * 60 * 60, // 30 jours
              },
            },
          },
          {
            urlPattern: ({ request }) =>
              request.destination === "script" ||
              request.destination === "style",
            handler: "StaleWhileRevalidate",
            options: {
              cacheName: "static-resources",
            },
          },
        ],
      },

      // 🧾 Manifest PWA (obligatoire pour l’installation)
      manifest: {
        name: "Ma Super App",
        short_name: "SuperApp",
        description: "Une PWA Vue 3 moderne construite avec Vite",
        theme_color: "#1e40af",
        background_color: "#ffffff",
        display: "standalone", // 🧱 Affichage en mode application
        orientation: "portrait", // 🔄 Empêche le mode paysage
        start_url: "/",
        scope: "/",
        lang: "fr",
        icons: [
          {
            src: "/icons/icon-192x192.png",
            sizes: "192x192",
            type: "image/png",
            purpose: "any",
          },
          {
            src: "/icons/icon-512x512.png",
            sizes: "512x512",
            type: "image/png",
            purpose: "any",
          },
          {
            src: "/icons/maskable-icon-512x512.png",
            sizes: "512x512",
            type: "image/png",
            purpose: "maskable", // ✅ Améliore l’affichage sur certains écrans (ex: Android)
          },
        ],
      },
    }),
  ],
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
});
