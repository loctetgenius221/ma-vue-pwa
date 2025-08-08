import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'
import router from './router'
import '@/assets/css/main.css'
import { registerSW } from 'virtual:pwa-register'

const app = createApp(App)

app.use(createPinia())
app.use(router)

app.mount('#app')

// 🔁 Service Worker auto-update
const updateSW = registerSW({
  onNeedRefresh() {
    if (confirm('Nouvelle version disponible. Recharger ?')) {
      updateSW(true)
    }
  },
  onOfflineReady() {
    console.log('✅ L’application est prête à fonctionner hors ligne.')
  },
})

let deferredPrompt = null

window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault()
  deferredPrompt = e
  window.deferredPrompt = deferredPrompt // permet d'y accéder ailleurs
  window.dispatchEvent(new Event('pwa-install-ready')) // Custom Event pour afficher le bouton
})