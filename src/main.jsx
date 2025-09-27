import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import MainBody from './components/mainBody'
import './styles/styles.css'
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <MainBody />
  </StrictMode>,
)
