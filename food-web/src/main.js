import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
// Importa o CSS compilado do Bootstrap
import 'bootstrap/dist/css/bootstrap.min.css'

// Importa o JS do Bootstrap (necessário para modais, dropdowns, collapses, etc.)
import 'bootstrap/dist/js/bootstrap.bundle.min.js'

createApp(App).mount('#app')
