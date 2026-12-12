import React from 'react'
import { createRoot } from 'react-dom/client'
import { StorageTimelineWidget } from '../src'

createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <StorageTimelineWidget />
  </React.StrictMode>,
)
