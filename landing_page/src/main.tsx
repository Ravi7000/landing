import React from 'react'
import ReactDOM from 'react-dom/client'
import { Provider } from 'react-redux'

import { initGoogleAnalytics } from '@/lib/analytics/initGoogleAnalytics'
import { AuthProvider } from '@/providers'
import { store } from '@/store'

import App from './App.tsx'

import './i18n'
import './styles/injectTokens'
import './index.css'

initGoogleAnalytics()

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <Provider store={store}>
      <AuthProvider>
        <App />
      </AuthProvider>
    </Provider>
  </React.StrictMode>
)
