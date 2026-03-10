import { useState } from 'react';
import Sidebar from './components/Sidebar';
import OverviewPanel from './components/OverviewPanel';
import TelemetryPanel from './components/TelemetryPanel';
import LogConsole from './components/LogConsole';
import CommandCenter from './components/CommandCenter';
import SettingsPanel from './components/SettingsPanel';
import './App.css';

const VIEWS = {
  overview: OverviewPanel,
  telemetry: TelemetryPanel,
  logs: LogConsole,
  commands: CommandCenter,
  settings: SettingsPanel,
};

function App() {
  const [activeView, setActiveView] = useState('overview');
  const ActiveComponent = VIEWS[activeView];

  return (
    <div className="app-layout">
      <Sidebar activeView={activeView} onNavigate={setActiveView} />
      <main className="main-content">
        <ActiveComponent />
      </main>
    </div>
  );
}

export default App;
