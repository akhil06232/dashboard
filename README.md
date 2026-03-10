# Constellation Dashboard

A satellite constellation monitoring dashboard built with **React** and **Vite**. Inspired by [MissionControl](https://constellation.pages.desy.de/operator_guide/tutorials/missioncontrol.html) and [Observatory](https://constellation.pages.desy.de/operator_guide/tutorials/observatory.html).

![React](https://img.shields.io/badge/React-18-61DAFB?logo=react)
![Vite](https://img.shields.io/badge/Vite-5-646CFF?logo=vite)

## Features

- **Mission Overview** – Real-time satellite fleet status cards with live-updating metrics (temperature, battery, signal strength, uptime) and a subsystem health donut chart.
- **Live Telemetry** – Streaming line/area charts for temperature, battery, signal strength, and data rate (powered by Recharts).
- **Log Console** – Auto-scrolling, filterable, searchable log display with level-based colour coding (INFO / WARN / ERROR / DEBUG). Supports pause, resume, and clear.
- **Command Center** – Interactive command buttons with confirmation dialogs for dangerous actions, a custom command input, and a command execution history with status tracking.
- **Settings** – Theme, refresh rate, notification, and auto-scroll preferences.
- **Collapsible Sidebar** – Clean navigation between all views.

## Prerequisites

- [Node.js](https://nodejs.org/) >= 18
- npm (comes with Node.js)

## Getting Started

```bash
# 1. Clone the repository
git clone <repository-url>
cd constellation-dashboard

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

The app will be available at **http://localhost:5173** (default Vite port).

## Production Build

```bash
npm run build
npm run preview   # preview the production build locally
```

## Project Structure

```
constellation-dashboard/
├── public/
├── src/
│   ├── components/
│   │   ├── Sidebar.jsx          # Collapsible sidebar navigation
│   │   ├── OverviewPanel.jsx    # Mission overview with status cards & health chart
│   │   ├── TelemetryPanel.jsx   # Live telemetry charts (Recharts)
│   │   ├── LogConsole.jsx       # Filterable, searchable log display
│   │   ├── CommandCenter.jsx    # Command buttons & execution history
│   │   └── SettingsPanel.jsx    # Application settings
│   ├── App.jsx                  # Root component with view routing
│   ├── App.css                  # All dashboard styles
│   ├── index.css                # Base resets
│   └── main.jsx                 # Entry point
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## Tech Stack

| Library | Purpose |
|---------|---------|
| [React 18](https://react.dev/) | UI framework |
| [Vite 5](https://vitejs.dev/) | Build tool & dev server |
| [Recharts](https://recharts.org/) | Charts & graphs |
| [Lucide React](https://lucide.dev/) | Icons |

## License

MIT

