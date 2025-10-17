import React from 'react'
import { Link, Routes, Route, Outlet } from 'react-router-dom'
import Profile from './Profile'
import Settings from './Settings'

export default function Dashboard() {
  return (
    <div className="dashboard-container">
      <aside className="sidebar">
        <h2>Dashboard</h2>
        <ul>
          <li><Link to="profile">👤 Profile</Link></li>
          <li><Link to="settings">⚙️ Settings</Link></li>
        </ul>
      </aside>

      <section className="content">
        <Outlet />
        <Routes>
          <Route path="profile" element={<Profile />} />
          <Route path="settings" element={<Settings />} />
          <Route path="/" element={<div className="placeholder">Select a section from the left.</div>} />
        </Routes>
      </section>
    </div>
  )
}
