import React from 'react'
import ReactDOM from 'react-dom/client'
import AOS from 'aos'
import 'aos/dist/aos.css'
import App from './App'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)

AOS.init({
  duration: 600,
  easing: 'ease-out',
  offset: 60,
  once: true,
  disable: () => window.matchMedia('(prefers-reduced-motion: reduce)').matches,
})
