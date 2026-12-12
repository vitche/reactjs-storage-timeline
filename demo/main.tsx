import React from 'react'
import { createRoot } from 'react-dom/client'
// Brand fonts (Inter for headings, JetBrains Mono for dashboard text and data values),
// bundled locally so the demo needs no font CDN.
import '@fontsource/inter/400.css'
import '@fontsource/inter/600.css'
import '@fontsource/jetbrains-mono/400.css'
import '@fontsource/jetbrains-mono/500.css'
import './demo.css'
import { StorageTimelineWidget } from '../src'

createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <StorageTimelineWidget />
  </React.StrictMode>,
)
