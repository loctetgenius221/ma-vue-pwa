<script setup>
import { ref, onMounted } from "vue";
import illustrationPWA from "@/assets/images/illustration-pwa.png";

const deferredPrompt = ref(null);
const isInstallable = ref(false);

onMounted(() => {
  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    deferredPrompt.value = e;
    isInstallable.value = true;
  });
});

const installApp = async () => {
  if (deferredPrompt.value) {
    deferredPrompt.value.prompt();
    const { outcome } = await deferredPrompt.value.userChoice;
    if (outcome === "accepted") {
      console.log("L’installation a été acceptée.");
    } else {
      console.log("L’installation a été refusée.");
    }
    deferredPrompt.value = null;
    isInstallable.value = false;
  }
};
</script>

<template>
  <main
    class="min-h-screen bg-gradient-to-b from-blue-50 to-white px-6 py-10 text-gray-800 font-sans"
  >
    <section class="max-w-4xl mx-auto text-center">
      <img
        src="/icons/icon-192x192.png"
        alt="Logo PWA"
        class="w-20 mx-auto mb-4"
      />
      <h1 class="text-3xl font-bold mb-2">
        Bienvenue dans une PWA Vue.js 3 🚀
      </h1>
      <p class="text-lg text-gray-600 mb-6">
        Cette application utilise Vue 3 + Vite pour créer une Progressive Web
        App rapide, moderne et installable comme une application mobile.
      </p>

      <div v-if="isInstallable">
        <button
          @click="installApp"
          class="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-lg transition"
        >
          📲 Télécharger l'application
        </button>
      </div>
      <p v-else class="text-sm text-gray-500">
        Cliquez sur <strong>➕ Ajouter à l'écran d'accueil</strong> dans votre
        navigateur pour installer.
      </p>

      <img
        src=""
        alt="Illustration PWA"
        class="w-full max-w-md mx-auto mt-10"
      />
    </section>

    <section class="max-w-3xl mx-auto mt-14 text-left">
      <h2 class="text-2xl font-semibold mb-4">📘 Qu'est-ce qu'une PWA ?</h2>
      <ul class="list-disc pl-5 space-y-2 text-gray-700">
        <li>📡 Fonctionne hors-ligne grâce au Service Worker</li>
        <li>⚡ Chargement ultra rapide (pré-cache, lazy-load)</li>
        <li>📲 Installable sur mobile ou desktop</li>
        <li>🛡️ Sécurisée (HTTPS requis)</li>
        <li>🔔 Notifications push (optionnelles)</li>
        <li>🔧 Mise à jour automatique</li>
      </ul>

      <h2 class="text-2xl font-semibold mt-10 mb-4">
        👨‍💻 Technologies utilisées
      </h2>
      <ul class="list-disc pl-5 space-y-2 text-gray-700">
        <li>Vue.js 3 (Composition API)</li>
        <li>Vite (serveur ultra-rapide)</li>
        <li>vite-plugin-pwa</li>
        <li>TailwindCSS pour un design rapide & moderne</li>
      </ul>
    </section>
  </main>
</template>

<style scoped>
body {
  font-family: "Inter", sans-serif;
}
</style>
