import { createApp } from 'vue'
import { createPinia } from 'pinia'
import { IonicVue } from '@ionic/vue'

import App from './App.vue'
import router from './router'
import { loadSettings } from './stores/settings'

/* Core Ionic CSS, required for components to work */
import '@ionic/vue/css/core.css'
/* Basic CSS for apps built with Ionic */
import '@ionic/vue/css/normalize.css'
import '@ionic/vue/css/structure.css'
import '@ionic/vue/css/typography.css'
/* Optional CSS utilities */
import '@ionic/vue/css/padding.css'
import '@ionic/vue/css/flex-utils.css'
import '@ionic/vue/css/text-alignment.css'
/* Dark palette — applied whenever the `ion-palette-dark` class is on <html> */
import '@ionic/vue/css/palettes/dark.class.css'

// Apply dark immediately as the default, avoiding a light flash before settings load.
// loadSettings() below reconciles this with the user's saved theme preference.
document.documentElement.classList.add('ion-palette-dark')

const app = createApp(App)

app.use(createPinia())
app.use(IonicVue, { mode: 'ios' }) // use the iOS look on every platform
app.use(router)

// Ask the browser to keep our IndexedDB data instead of evicting it under pressure.
if (navigator.storage?.persist) {
  void navigator.storage.persist()
}

router.isReady().then(async () => {
  await loadSettings()
  app.mount('#app')
})
