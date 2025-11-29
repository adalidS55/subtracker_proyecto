import { createApp } from 'vue'
import App from './App.vue'
import './styles.css'
import 'vue-toastification/dist/index.css'
import Toast from 'vue-toastification'

const app = createApp(App)

// Toast por defecto (opcional)
app.use(Toast)

app.mount('#app')
