import { createApp } from 'vue'
import App from './App.vue'
import 'bootstrap/dist/css/bootstrap.min.css'

import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { library } from '@fortawesome/fontawesome-svg-core'
import { faCheckCircle, faExclamationCircle } from '@fortawesome/free-solid-svg-icons'

import { createVfm } from 'vue-final-modal'




library.add(faCheckCircle)
library.add(faExclamationCircle)

const app = createApp(App)

const vfm = createVfm()


app.use(vfm).component('fa-icon', FontAwesomeIcon).mount('#app')