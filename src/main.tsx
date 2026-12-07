import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.tsx'
import AdminDashboard from './AdminDashboard.tsx' // Import the dashboard
import './index.css'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    {/* Simple routing: if the URL is /admin, show the dashboard */}
    {window.location.pathname === '/admin' ? <AdminDashboard /> : <App />}
  </React.StrictMode>,
)