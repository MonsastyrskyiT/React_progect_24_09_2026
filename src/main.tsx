import { Toaster } from 'react-hot-toast'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import AssignmentApp from './assignments/AssignmentApp'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AssignmentApp />
    <Toaster position="top-right" />
  </StrictMode>,
)
