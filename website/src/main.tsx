import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { App } from './App'
import { getContent } from './content'
import './style.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App content={getContent(document.documentElement.lang)} />
  </StrictMode>,
)
