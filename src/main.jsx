import React from 'react'
import { createRoot } from 'react-dom/client'
import { init, trackEvent } from '@aptabase/web'
import App from './App.jsx'
import './styles.css'

init('A-US-3921046389')
trackEvent('page_view')

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)
