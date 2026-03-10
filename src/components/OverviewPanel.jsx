import { useState, useEffect } from 'react';
import {
  Satellite, Activity, Thermometer, Battery, Signal, Clock,
} from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

const SATELLITES = [
  { name: 'Alpha', orbit: 'LEO – 550 km', launched: '2024-03-15' },
  { name: 'Beta', orbit: 'LEO – 520 km', launched: '2024-06-22' },
  { name: 'Gamma', orbit: 'MEO – 2000 km', launched: '2025-01-10' },
  { name: 'Delta', orbit: 'LEO – 580 km', launched: '2025-08-05' },
];

const STATUSES = ['Nominal', 'Nominal', 'Nominal', 'Warning', 'Critical'];
const COLORS = ['#34d399', '#fbbf24', '#ef4444', '#a78bfa'];

function randomStatus() {
  return STATUSES[Math.floor(Math.random() * STATUSES.length)];
}

function StatusCard({ sat }) {
  const [status, setStatus] = useState('Nominal');
  const [temp, setTemp] = useState(25 + Math.random() * 10);
  const [battery, setBattery] = useState(60 + Math.random() * 35);
  const [signal, setSignal] = useState(-50 - Math.random() * 30);
  const [uptime, setUptime] = useState(Math.floor(Math.random() * 8000));

  useEffect(() => {
    const interval = setInterval(() => {
      setStatus(randomStatus());
      setTemp((t) => Math.max(10, Math.min(50, t + (Math.random() - 0.5) * 2)));
      setBattery((b) => Math.max(5, Math.min(100, b + (Math.random() - 0.52) * 1.5)));
      setSignal((s) => Math.max(-110, Math.min(-40, s + (Math.random() - 0.5) * 5)));
      setUptime((u) => u + 5);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const statusColor = status === 'Nominal' ? '#34d399' : status === 'Warning' ? '#fbbf24' : '#ef4444';

  return (
    <div className="status-card">
      <div className="status-card-header">
        <Satellite size={22} color={statusColor} />
        <h3>{sat.name}</h3>
        <span className="status-badge" style={{ background: statusColor }}>
          {status}
        </span>
      </div>
      <div className="status-card-body">
        <div className="status-row"><Thermometer size={14} /> <span>Temp:</span> <strong>{temp.toFixed(1)}°C</strong></div>
        <div className="status-row"><Battery size={14} /> <span>Battery:</span> <strong>{battery.toFixed(0)}%</strong></div>
        <div className="status-row"><Signal size={14} /> <span>Signal:</span> <strong>{signal.toFixed(0)} dBm</strong></div>
        <div className="status-row"><Clock size={14} /> <span>Uptime:</span> <strong>{Math.floor(uptime / 3600)}h {Math.floor((uptime % 3600) / 60)}m</strong></div>
        <div className="status-row"><Activity size={14} /> <span>Orbit:</span> <strong>{sat.orbit}</strong></div>
      </div>
    </div>
  );
}

export default function OverviewPanel() {
  const subsystemHealth = [
    { name: 'Healthy', value: 12, color: '#34d399' },
    { name: 'Warning', value: 3, color: '#fbbf24' },
    { name: 'Critical', value: 1, color: '#ef4444' },
    { name: 'Offline', value: 1, color: '#666' },
  ];

  const [clock, setClock] = useState(new Date());
  useEffect(() => {
    const timer = setInterval(() => setClock(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="overview-panel">
      <div className="overview-header">
        <div>
          <h2>Mission Overview</h2>
          <p className="overview-subtitle">Constellation Monitoring Dashboard</p>
        </div>
        <div className="mission-clock">
          <Clock size={18} />
          <span>{clock.toISOString().replace('T', ' ').slice(0, 19)} UTC</span>
        </div>
      </div>

      <div className="overview-grid">
        <div className="overview-section satellite-cards">
          <h3>Satellite Fleet</h3>
          <div className="cards-row">
            {SATELLITES.map((sat) => (
              <StatusCard key={sat.name} sat={sat} />
            ))}
          </div>
        </div>

        <div className="overview-section health-section">
          <h3>Subsystem Health</h3>
          <div className="health-chart-container">
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie
                  data={subsystemHealth}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={80}
                  paddingAngle={3}
                  dataKey="value"
                >
                  {subsystemHealth.map((entry, i) => (
                    <Cell key={i} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ background: '#1a1a2e', border: '1px solid #333', borderRadius: 8 }} />
              </PieChart>
            </ResponsiveContainer>
            <div className="health-legend">
              {subsystemHealth.map((s) => (
                <div key={s.name} className="legend-item">
                  <span className="legend-dot" style={{ background: s.color }} />
                  {s.name}: {s.value}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
