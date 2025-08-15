import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'
import { DbProvider } from './store/DbContext.jsx'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <DbProvider>
        <App />
      </DbProvider>
    </BrowserRouter>
  </React.StrictMode>
)
