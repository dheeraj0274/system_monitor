# SysPulse

A Windows system monitoring application for tracking CPU, memory, disk, and available GPU utilization through a local dashboard.

## Overview

SysPulse combines a Python-based monitoring agent, a Node.js API server, and a React frontend to provide system metrics through a single dashboard.

The application is packaged as a Windows installer with its required runtime components, so end users do not need to install Python or Node.js separately.

## Features

- Live CPU utilization monitoring
- RAM usage tracking
- Disk utilization monitoring
- GPU 3D utilization where supported
- Configurable resource usage thresholds
- Alerts for high resource utilization
- Local dashboard served by the bundled Node.js server
- Windows installer for straightforward setup

## Tech Stack

| Component | Technologies |
|---|---|
| Frontend | React, Vite, Tailwind CSS |
| API server | Node.js, Express.js |
| Monitoring agent | Python, Flask, psutil |
| Packaging | PyInstaller, Inno Setup |

## Architecture

```text
Windows System
      |
      v
Python Monitoring Agent
      |
      | HTTP - 127.0.0.1:5000
      v
Node.js / Express Server
      |
      | /metrics API
      v
React Dashboard
      |
      v
Browser - 127.0.0.1:5001
```

The Python agent collects system metrics. The Node.js server exposes the metrics endpoint and serves the frontend. The dashboard requests updated data from the API and displays the results.

## Installation

1. Open the project's Releases page.
2. Download `SysPulseSetup.exe`.
3. Run the installer and follow the installation instructions.
4. Launch SysPulse from the Start Menu.
5. Open the local dashboard:

   `http://127.0.0.1:5001`

The bundled installer includes the application components and Node.js runtime. A separate Python or Node.js installation should not be necessary.

> **Note:** Compatibility should be verified on a clean Windows installation before using the application on other machines.

## Resource Thresholds

The monitoring agent currently uses the following default thresholds:

| Metric | Threshold |
|---|---:|
| CPU | 85% |
| RAM | 80% |
| Disk | 90% |

When a monitored resource reaches its configured threshold, the API reports a corresponding warning. Thresholds can be changed in the monitoring agent's configuration.

## Development Setup

### Prerequisites

- Python
- Node.js and npm
- A compatible Windows environment
- Git

### Run the monitoring agent

Open a terminal in the project root:

```powershell
cd python-monitor
pip install flask psutil
python main.py
```

The monitoring API should be available at:

`http://127.0.0.1:5000/metrics`

### Run the Node.js server

Open a second terminal:

```powershell
cd node-monitor
npm install
node server.js
```

The dashboard server listens on port `5001`.

### Run the frontend in development

Open another terminal:

```powershell
cd frontend
npm install
npm run dev
```

Use the development URL printed by Vite. The frontend and API must be configured to communicate correctly.

## Building the Windows Installer

The release build uses PyInstaller to package the Python monitoring agent and Inno Setup to create the Windows installer.

The general release process is:

1. Build the Python agent executable.
2. Copy the executable and bundled Node.js runtime into the installer payload.
3. Build the frontend and copy its output into the payload.
4. Include the Node.js server and launcher files.
5. Compile `installer/SysPulse.iss`.
6. Test the resulting installer on a clean Windows environment.

The final installer is generated at:

`installer/output/SysPulseSetup.exe`

Exact build requirements depend on the current installer configuration.

## Privacy and Network Access

SysPulse is designed to monitor the local machine on which it runs. Its API and dashboard use loopback addresses by default.

The application is not intended to publish system metrics to a public server. Keep its local services restricted to loopback and review network access controls before distributing a release.

## Known Limitations

- GPU metric availability depends on hardware, drivers, and Windows performance counter support.
- Resource readings may vary slightly with sampling intervals and system activity.
- The current release requires further compatibility and lifecycle testing before it can be considered production-ready.

## License

No license has been specified yet. Add an appropriate license before distributing the source code publicly.

## Project Status

The Windows installer and local dashboard have been tested in the development environment. Additional testing on clean Windows systems is recommended before a general release.
