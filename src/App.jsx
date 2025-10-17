import React from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import Dashboard from './pages/Dashboard'

export default function App() {
  return (
    <div className="app">
      <header className="header">
        <h1 className="logo">🌐 My Dashboard</h1>
        <nav className="nav">
          <Link to="/">Home</Link>
          <Link to="/dashboard">Dashboard</Link>
        </nav>
      </header>

      <main className="main">
        <Routes>
          <Route path="/" element={
            <div className="home">
              <h2>Welcome!</h2>
              <p>Click <strong>Dashboard</strong> above to explore your profile and settings.</p>
            </div>
          } />
          <Route path="/dashboard/*" element={<Dashboard />} />
        </Routes>
      </main>
    </div>
  )
}
