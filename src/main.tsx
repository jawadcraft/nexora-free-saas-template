import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import '@fontsource-variable/inter'
import '@fontsource-variable/manrope'
import './styles/variables.css'
import './styles/global.css'
import './styles/ui.css'
import './styles/layout.css'
import './styles/marketing.css'
import './styles/pages.css'
import './styles/editorial.css'
import './styles/modules.css'
import App from './App'
import { ToastViewport } from './components/ui/ToastViewport'

// GitHub Pages serves 404.html for deep links. 404.html restores the original
// path through ?redirect=..., and this code puts the URL back before routing.
const redirect = new URLSearchParams(window.location.search).get('redirect')
if (redirect?.startsWith('/')) {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '')
  const target = redirect === '/' ? `${base}/` : `${base}${redirect}`
  window.history.replaceState(null, '', target)
}
const basename = import.meta.env.BASE_URL.replace(/\/$/, '') || '/'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter basename={basename}>
      <App />
      <ToastViewport />
    </BrowserRouter>
  </StrictMode>,
)
