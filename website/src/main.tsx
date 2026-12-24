import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { App } from './App'
import { en, zhHant } from './content'
import './style.css'

const content = document.documentElement.lang === 'zh-Hant' ? zhHant : en

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App content={content} />
  </StrictMode>,
)
