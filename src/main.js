import { createApp } from 'vue'
import { MotionPlugin } from '@vueuse/motion'

import router from './router'
import App from './App.vue'
import consoleHello from './console-hello'

import '@fontsource/amatic-sc/latin-700.css'
import './assets/css/main.css'
import './assets/css/cards.css'
import './assets/css/grid.css'
import './assets/css/nav.css'
import './assets/css/timeline.css'
import './assets/css/button.css'
import './assets/css/brand.css'

const app = createApp(App)

app.use(MotionPlugin)
app.use(router)
app.mount('#app')

consoleHello()
