import '@mdi/font/css/materialdesignicons.css'
import 'vuetify/styles'
import { createVuetify } from 'vuetify'

export default createVuetify({
  theme: {
    defaultTheme: 'light',
    themes: {
      light: {
        dark: false,
        colors: {
          primary: '#0D2B45',
          secondary: '#FF5500',
          background: '#F5F7FA',
          surface: '#FFFFFF',
          error: '#D32F2F',
          success: '#388E3C',
        }
      }
    }
  }
})
