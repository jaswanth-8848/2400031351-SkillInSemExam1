import React, { useState } from 'react'

export default function Settings() {
  const [darkMode, setDarkMode] = useState(false)
  const [notifications, setNotifications] = useState(true)
  const [volume, setVolume] = useState(70)

  const handleSave = () => {
    alert('✅ Settings saved successfully!')
  }

  return (
    <div className="card settings-card">
      <h3>⚙️ Settings</h3>
      <p>Manage your app preferences and account configurations below.</p>

      <div className="setting-item">
        <label>
          <span>🌙 Dark Mode</span>
          <input
            type="checkbox"
            checked={darkMode}
            onChange={() => setDarkMode(!darkMode)}
          />
        </label>
      </div>

      <div className="setting-item">
        <label>
          <span>📩 Email Notifications</span>
          <input
            type="checkbox"
            checked={notifications}
            onChange={() => setNotifications(!notifications)}
          />
        </label>
      </div>

      <div className="setting-item">
        <label htmlFor="volume">🔊 Volume Level: {volume}%</label>
        <input
          type="range"
          id="volume"
          min="0"
          max="100"
          value={volume}
          onChange={(e) => setVolume(e.target.value)}
        />
      </div>

      <button className="save-btn" onClick={handleSave}>
        💾 Save Changes
      </button>
    </div>
  )
}
