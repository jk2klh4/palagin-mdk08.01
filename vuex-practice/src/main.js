import { createApp } from 'vue'
import App from './App.vue'

import store from './store.js'
import router from './router.js'


import 'bootstrap/dist/css/bootstrap.min.css'
import './assets/style.css'


createApp(App).use(store).use(router).mount('#app')
