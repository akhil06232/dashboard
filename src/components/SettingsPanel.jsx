import { useState } from 'react';

export default function SettingsPanel() {
  const [theme, setTheme] = useState('dark');
  const [refreshRate, setRefreshRate] = useState(1000);
  const [notifications, setNotifications] = useState(true);
  const [autoScroll, setAutoScroll] = useState(true);
  const [saved, setSaved] = useState(false);

  function handleSave() {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }

  return (
    <div className="settings-panel">
      <h2>Settings</h2>

      <div className="settings-group">
        <label className="settings-label">
          Theme
          <select value={theme} onChange={(e) => setTheme(e.target.value)} className="settings-select">
            <option value="dark">Dark</option>
            <option value="light">Light (coming soon)</option>
          </select>
        </label>

        <label className="settings-label">
          Telemetry Refresh Rate
          <select value={refreshRate} onChange={(e) => setRefreshRate(Number(e.target.value))} className="settings-select">
            <option value={500}>500 ms</option>
            <option value={1000}>1 second</option>
            <option value={2000}>2 seconds</option>
            <option value={5000}>5 seconds</option>
          </select>
        </label>

        <label className="settings-label toggle-label">
          <span>Enable Notifications</span>
          <input type="checkbox" checked={notifications} onChange={(e) => setNotifications(e.target.checked)} />
        </label>

        <label className="settings-label toggle-label">
          <span>Auto-scroll Logs</span>
          <input type="checkbox" checked={autoScroll} onChange={(e) => setAutoScroll(e.target.checked)} />
        </label>
      </div>

      <button className="btn btn-primary settings-save" onClick={handleSave}>
        {saved ? '✓ Saved!' : 'Save Settings'}
      </button>
    </div>
  );
}
