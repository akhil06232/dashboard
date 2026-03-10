import { useState } from 'react';
import {
  Power, RotateCcw, Send, Upload, Download, Shield, Zap, Wifi,
} from 'lucide-react';

const COMMANDS = [
  { id: 'reboot', label: 'Reboot System', icon: RotateCcw, variant: 'warning', confirm: true },
  { id: 'shutdown', label: 'Shutdown', icon: Power, variant: 'danger', confirm: true },
  { id: 'ping', label: 'Ping Satellite', icon: Wifi, variant: 'primary' },
  { id: 'upload', label: 'Upload Config', icon: Upload, variant: 'primary' },
  { id: 'download', label: 'Download Data', icon: Download, variant: 'primary' },
  { id: 'firewall', label: 'Toggle Firewall', icon: Shield, variant: 'secondary' },
  { id: 'boost', label: 'Signal Boost', icon: Zap, variant: 'success' },
  { id: 'beacon', label: 'Send Beacon', icon: Send, variant: 'primary' },
];

export default function CommandCenter() {
  const [history, setHistory] = useState([]);
  const [pending, setPending] = useState(null);
  const [customCmd, setCustomCmd] = useState('');

  function executeCommand(cmd) {
    const entry = {
      id: crypto.randomUUID(),
      command: cmd,
      timestamp: new Date().toLocaleTimeString(),
      status: 'executing',
    };
    setHistory((prev) => [entry, ...prev].slice(0, 50));
    setPending(null);

    setTimeout(() => {
      setHistory((prev) =>
        prev.map((h) =>
          h.id === entry.id
            ? { ...h, status: Math.random() > 0.15 ? 'success' : 'failed' }
            : h
        )
      );
    }, 1000 + Math.random() * 2000);
  }

  function handleClick(cmd) {
    if (cmd.confirm) {
      setPending(cmd);
    } else {
      executeCommand(cmd.label);
    }
  }

  function handleCustomSubmit(e) {
    e.preventDefault();
    if (customCmd.trim()) {
      executeCommand(customCmd.trim());
      setCustomCmd('');
    }
  }

  return (
    <div className="command-center">
      <h2>Command Center</h2>

      {pending && (
        <div className="confirm-dialog">
          <p>Confirm <strong>{pending.label}</strong>?</p>
          <div className="confirm-actions">
            <button className="btn btn-danger" onClick={() => executeCommand(pending.label)}>
              Confirm
            </button>
            <button className="btn btn-secondary" onClick={() => setPending(null)}>
              Cancel
            </button>
          </div>
        </div>
      )}

      <div className="command-grid">
        {COMMANDS.map((cmd) => {
          const Icon = cmd.icon;
          return (
            <button
              key={cmd.id}
              className={`command-btn btn-${cmd.variant}`}
              onClick={() => handleClick(cmd)}
            >
              <Icon size={20} />
              <span>{cmd.label}</span>
            </button>
          );
        })}
      </div>

      <form className="custom-command" onSubmit={handleCustomSubmit}>
        <input
          type="text"
          value={customCmd}
          onChange={(e) => setCustomCmd(e.target.value)}
          placeholder="Type a custom command..."
          className="custom-cmd-input"
        />
        <button type="submit" className="btn btn-primary" disabled={!customCmd.trim()}>
          <Send size={16} /> Execute
        </button>
      </form>

      <div className="command-history">
        <h3>Command History</h3>
        {history.length === 0 && <p className="empty-msg">No commands executed yet.</p>}
        <div className="history-list">
          {history.map((entry) => (
            <div key={entry.id} className={`history-entry status-${entry.status}`}>
              <span className="history-time">{entry.timestamp}</span>
              <span className="history-cmd">{entry.command}</span>
              <span className={`history-status badge-${entry.status}`}>
                {entry.status === 'executing' ? '⏳' : entry.status === 'success' ? '✓' : '✗'} {entry.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
