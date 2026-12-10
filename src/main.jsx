import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

// Bootstrap's CSS first, then our own styles so they can override it.
import 'bootstrap/dist/css/bootstrap.min.css'
import './styles/theme.css'
import './styles/main.css'

import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
