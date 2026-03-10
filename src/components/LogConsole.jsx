import { useState, useEffect, useRef, useCallback } from 'react';

const LOG_LEVELS = ['INFO', 'WARN', 'ERROR', 'DEBUG'];
const LOG_SOURCES = [
  'Satellite-Alpha',
  'Satellite-Beta',
  'Satellite-Gamma',
  'GroundStation',
  'Scheduler',
  'DataPipeline',
  'TelemetryService',
];

const LOG_MESSAGES = {
  INFO: [
    'Heartbeat received',
    'Telemetry packet processed',
    'Orbit correction confirmed',
    'Data downlink completed',
    'System health check passed',
    'Solar panel orientation adjusted',
    'Command acknowledged',
    'Link established',
  ],
  WARN: [
    'Signal strength below threshold',
    'Battery level at 30%',
    'Thermal limit approaching',
    'Memory usage at 80%',
    'Delayed response from subsystem',
    'Redundant system activated',
  ],
  ERROR: [
    'Communication timeout',
    'Sensor malfunction detected',
    'Data corruption in packet #4421',
    'Attitude control anomaly',
    'Watchdog timer reset triggered',
  ],
  DEBUG: [
    'Parsing telemetry frame 0xA3F1',
    'Scheduling next pass window',
    'Cache invalidated for sector 7',
    'Recalculating orbital elements',
    'Handshake protocol v2 negotiated',
  ],
};

function generateLog() {
  const level = LOG_LEVELS[Math.random() < 0.6 ? 0 : Math.random() < 0.8 ? 3 : Math.random() < 0.9 ? 1 : 2];
  const source = LOG_SOURCES[Math.floor(Math.random() * LOG_SOURCES.length)];
  const msgs = LOG_MESSAGES[level];
  const message = msgs[Math.floor(Math.random() * msgs.length)];
  const timestamp = new Date().toISOString().replace('T', ' ').slice(0, 23);
  return { id: crypto.randomUUID(), timestamp, level, source, message };
}

export default function LogConsole() {
  const [logs, setLogs] = useState(() => Array.from({ length: 20 }, generateLog));
  const [running, setRunning] = useState(true);
  const [filter, setFilter] = useState('ALL');
  const [search, setSearch] = useState('');
  const bottomRef = useRef(null);
  const [autoScroll, setAutoScroll] = useState(true);

  useEffect(() => {
    if (!running) return;
    const interval = setInterval(() => {
      setLogs((prev) => [...prev.slice(-500), generateLog()]);
    }, 800 + Math.random() * 1200);
    return () => clearInterval(interval);
  }, [running]);

  useEffect(() => {
    if (autoScroll) bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [logs, autoScroll]);

  const handleScroll = useCallback((e) => {
    const { scrollTop, scrollHeight, clientHeight } = e.target;
    setAutoScroll(scrollHeight - scrollTop - clientHeight < 40);
  }, []);

  const filtered = logs.filter((log) => {
    if (filter !== 'ALL' && log.level !== filter) return false;
    if (search && !log.message.toLowerCase().includes(search.toLowerCase()) && !log.source.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  return (
    <div className="log-console">
      <div className="log-toolbar">
        <div className="log-filters">
          {['ALL', ...LOG_LEVELS].map((lvl) => (
            <button
              key={lvl}
              className={`log-filter-btn ${filter === lvl ? 'active' : ''} ${lvl.toLowerCase()}`}
              onClick={() => setFilter(lvl)}
            >
              {lvl}
            </button>
          ))}
        </div>
        <input
          type="text"
          placeholder="Search logs..."
          className="log-search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <div className="log-actions">
          <button className="btn btn-sm" onClick={() => setRunning((r) => !r)}>
            {running ? '⏸ Pause' : '▶ Resume'}
          </button>
          <button className="btn btn-sm btn-danger" onClick={() => setLogs([])}>
            Clear
          </button>
        </div>
      </div>
      <div className="log-entries" onScroll={handleScroll}>
        {filtered.map((log) => (
          <div key={log.id} className={`log-entry level-${log.level.toLowerCase()}`}>
            <span className="log-time">{log.timestamp}</span>
            <span className={`log-level badge-${log.level.toLowerCase()}`}>{log.level}</span>
            <span className="log-source">[{log.source}]</span>
            <span className="log-msg">{log.message}</span>
          </div>
        ))}
        <div ref={bottomRef} />
      </div>
      <div className="log-status-bar">
        <span>{filtered.length} / {logs.length} entries</span>
        <span>{running ? '● Live' : '○ Paused'}</span>
      </div>
    </div>
  );
}
