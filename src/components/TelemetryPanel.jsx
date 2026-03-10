import { useState, useEffect, useRef } from 'react';
import {
  LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, Legend,
} from 'recharts';

function generatePoint(prev) {
  const t = prev ? prev.time + 1 : 0;
  return {
    time: t,
    label: `T+${t}s`,
    temperature: Math.max(10, Math.min(45, (prev?.temperature ?? 28) + (Math.random() - 0.5) * 3)),
    signalStrength: Math.max(-110, Math.min(-40, (prev?.signalStrength ?? -65) + (Math.random() - 0.5) * 8)),
    battery: Math.max(0, Math.min(100, (prev?.battery ?? 78) + (Math.random() - 0.52) * 2)),
    dataRate: Math.max(0, (prev?.dataRate ?? 150) + (Math.random() - 0.5) * 40),
  };
}

export default function TelemetryPanel() {
  const MAX_POINTS = 60;
  const [data, setData] = useState(() => {
    const pts = [];
    for (let i = 0; i < 30; i++) pts.push(generatePoint(pts[pts.length - 1]));
    return pts;
  });
  const [live, setLive] = useState(true);
  const intervalRef = useRef(null);

  useEffect(() => {
    if (!live) {
      clearInterval(intervalRef.current);
      return;
    }
    intervalRef.current = setInterval(() => {
      setData((prev) => {
        const next = [...prev, generatePoint(prev[prev.length - 1])];
        return next.length > MAX_POINTS ? next.slice(-MAX_POINTS) : next;
      });
    }, 1000);
    return () => clearInterval(intervalRef.current);
  }, [live]);

  const latest = data[data.length - 1];

  return (
    <div className="telemetry-panel">
      <div className="telemetry-header">
        <h2>Live Telemetry</h2>
        <button className="btn btn-sm" onClick={() => setLive((l) => !l)}>
          {live ? '⏸ Pause' : '▶ Resume'}
        </button>
      </div>

      <div className="telemetry-kpis">
        <div className="kpi">
          <span className="kpi-label">Temperature</span>
          <span className="kpi-value">{latest?.temperature.toFixed(1)}°C</span>
        </div>
        <div className="kpi">
          <span className="kpi-label">Signal</span>
          <span className="kpi-value">{latest?.signalStrength.toFixed(0)} dBm</span>
        </div>
        <div className="kpi">
          <span className="kpi-label">Battery</span>
          <span className={`kpi-value ${latest?.battery < 25 ? 'warning' : ''}`}>
            {latest?.battery.toFixed(1)}%
          </span>
        </div>
        <div className="kpi">
          <span className="kpi-label">Data Rate</span>
          <span className="kpi-value">{latest?.dataRate.toFixed(0)} kbps</span>
        </div>
      </div>

      <div className="telemetry-charts">
        <div className="chart-card">
          <h3>Temperature &amp; Battery</h3>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={data}>
              <CartesianGrid strokeDasharray="3 3" stroke="#333" />
              <XAxis dataKey="label" stroke="#888" tick={{ fontSize: 11 }} interval="preserveStartEnd" />
              <YAxis yAxisId="left" stroke="#ff7b54" tick={{ fontSize: 11 }} />
              <YAxis yAxisId="right" orientation="right" stroke="#00d2ff" tick={{ fontSize: 11 }} />
              <Tooltip contentStyle={{ background: '#1a1a2e', border: '1px solid #333', borderRadius: 8 }} />
              <Legend />
              <Line yAxisId="left" type="monotone" dataKey="temperature" stroke="#ff7b54" strokeWidth={2} dot={false} name="Temp (°C)" />
              <Line yAxisId="right" type="monotone" dataKey="battery" stroke="#00d2ff" strokeWidth={2} dot={false} name="Battery (%)" />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-card">
          <h3>Signal Strength</h3>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={data}>
              <CartesianGrid strokeDasharray="3 3" stroke="#333" />
              <XAxis dataKey="label" stroke="#888" tick={{ fontSize: 11 }} interval="preserveStartEnd" />
              <YAxis stroke="#888" tick={{ fontSize: 11 }} />
              <Tooltip contentStyle={{ background: '#1a1a2e', border: '1px solid #333', borderRadius: 8 }} />
              <Area type="monotone" dataKey="signalStrength" stroke="#a78bfa" fill="url(#signalGrad)" strokeWidth={2} name="Signal (dBm)" />
              <defs>
                <linearGradient id="signalGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#a78bfa" stopOpacity={0.4} />
                  <stop offset="100%" stopColor="#a78bfa" stopOpacity={0.05} />
                </linearGradient>
              </defs>
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-card">
          <h3>Data Rate</h3>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={data}>
              <CartesianGrid strokeDasharray="3 3" stroke="#333" />
              <XAxis dataKey="label" stroke="#888" tick={{ fontSize: 11 }} interval="preserveStartEnd" />
              <YAxis stroke="#888" tick={{ fontSize: 11 }} />
              <Tooltip contentStyle={{ background: '#1a1a2e', border: '1px solid #333', borderRadius: 8 }} />
              <Area type="monotone" dataKey="dataRate" stroke="#34d399" fill="url(#rateGrad)" strokeWidth={2} name="Rate (kbps)" />
              <defs>
                <linearGradient id="rateGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#34d399" stopOpacity={0.4} />
                  <stop offset="100%" stopColor="#34d399" stopOpacity={0.05} />
                </linearGradient>
              </defs>
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
