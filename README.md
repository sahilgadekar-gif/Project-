# 🌿 Vasundhara — Real-Time Environmental Intelligence Platform

<div align="center">

![Vasundhara](https://img.shields.io/badge/Vasundhara-Environmental%20AI-2ea44f?style=for-the-badge&logo=leaf&logoColor=white)
![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![License](https://img.shields.io/badge/License-Apache%202.0-green?style=for-the-badge)
![Status](https://img.shields.io/badge/Status-Live-brightgreen?style=for-the-badge)

**Real-Time Air Quality · Satellite Waterways · Carbon Intelligence**

[🔗 Live Demo](#) · [📖 Docs](#getting-started) · [🐛 Report Bug](https://github.com/sahilgadekar-gif/Project-/issues) · [✨ Request Feature](https://github.com/sahilgadekar-gif/Project-/issues)

</div>

---

## 📋 Table of Contents

- [About](#about-the-project)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Environment Variables](#environment-variables)
- [Components](#components)
- [Mobile App](#mobile-app-vasundhara-android)
- [Contributing](#contributing)
- [Team](#team)
- [License](#license)

---

## 🎯 About The Project

**Vasundhara** is a full-stack environmental monitoring SaaS platform built for municipal administrators and pollution control boards in India. It combines:

- 🛰️ **Sentinel-2 satellite** multispectral imagery for river debris classification
- 🌬️ **Open-Meteo Air Quality API** for live CPCB station PM2.5 / PM10 / NO₂ / CO ingestion
- 🤖 **Edge AI waste segregation** simulator
- 📋 **Automated ESG compliance** audits & PDF reports
- 🌏 **Multilingual support** — English, Hindi (हिन्दी), Kannada (ಕನ್ನಡ), Tamil (தமிழ்)

The platform is focused on **Nashik, Maharashtra** — tracking the Godavari River, Ambad MIDC industrial zones, and Kumbh Mela crowd waste metrics.

> 💡 **Built for**: InnovaHack Hackathon — Smart Cities & Environmental Governance track.

---

## ✨ Features

| Feature | Description |
|---|---|
| 🗺️ **Geospatial Digital Twin** | SVG-based live map with IoT sensor overlays, truck movement, river garbage clusters |
| 📊 **Ecosystem Dashboard** | Real-time metrics: City CO₂ Index, River Debris Detections, Kumbh Assembly stats |
| 🤖 **Edge AI Segregator** | Simulates on-device waste classification with carbon offset rewards |
| 👤 **Citizen Portal** | Gamified recycling point system with unreported bin alerts |
| 🏭 **ESG Compliance Panel** | Factory emissions monitoring with auto-breach detection & SPCB fine generation |
| 🎛️ **What-If Policy Simulator** | Slider-driven policy modelling (EV transition %, industrial cap, smart bin density) |
| 📄 **CO₂ Audit Reports** | Auto-generated compliance violation reports with enforcement status |
| 🧮 **Carbon Calculator** | Personal and industrial CO₂ footprint calculator |
| 🛠️ **Developer Playbook** | Built-in SDK documentation and API integration guide |
| 🌙 **Dark / Light Mode** | Full theme toggle with CSS custom property system |
| 🌐 **Multilingual UI** | 4-language real-time translation (EN / HI / KN / TA) |
| ▶️ **Telemetry Pause/Play** | Global simulation pause for data inspection |

---

## 🛠️ Tech Stack

### Frontend (Web)
| Tech | Version | Purpose |
|---|---|---|
| **React** | 19.x | UI Framework |
| **Vite** | 8.x | Build Tool & Dev Server |
| **Recharts** | 3.x | Data Visualization |
| **Lucide React** | 1.25.x | Icon System |
| **Oxlint** | 1.71.x | Fast Linting |

### Data Sources
| Source | Data |
|---|---|
| Open-Meteo Air Quality API | Live PM2.5, PM10, NO₂, CO (updates every 20s) |
| Sentinel-2 (Simulated) | River floating plastic cluster detection |

### Mobile
| Tech | Purpose |
|---|---|
| **Kotlin / Android** | Native Android companion app (`vasundhara-mobile-app/`) |

---

## 📁 Project Structure

```
Project/
├── 📂 src/
│   ├── 📂 components/
│   │   ├── AnalyticsPanel.jsx       # Historical emissions & AQI charts
│   │   ├── CarbonCalculator.jsx     # CO₂ footprint calculator
│   │   ├── CitizenAppFrame.jsx      # Citizen gamified portal
│   │   ├── DeveloperPlaybook.jsx    # SDK & API documentation
│   │   ├── DigitalTwinMap.jsx       # SVG geospatial live map
│   │   ├── EdgeSegregationSim.jsx   # Edge AI waste classifier
│   │   ├── IndustrialCompliance.jsx # ESG factory compliance panel
│   │   ├── PolicySimulation.jsx     # What-If policy simulator
│   │   ├── ReportGenerator.jsx      # Auto CO₂ audit report engine
│   │   └── StreamConsole.jsx        # Live telemetry event log
│   ├── 📂 assets/
│   │   └── hero.png                 # Landing page hero image
│   ├── App.jsx                      # Main application shell
│   ├── App.css                      # Global component styles
│   ├── index.css                    # CSS design tokens & theme
│   └── main.jsx                     # React entry point
│
├── 📂 public/
│   ├── favicon.svg
│   └── icons.svg
│
├── 📂 vasundhara-mobile-app/        # Android companion app (Kotlin)
│   └── app/
│       └── src/main/
│           ├── java/com/           # Kotlin source files
│           └── res/                # Android resources (strings, values)
│               ├── values/         # English strings
│               └── values-hi/      # Hindi (हिन्दी) strings
│
├── index.html                       # Vite HTML entry
├── vite.config.js                   # Vite configuration
├── package.json                     # Dependencies & scripts
├── .oxlintrc.json                   # Oxlint rules
├── .gitignore
├── .env.example                     # Environment variable template
├── LICENSE                          # Apache 2.0
└── README.md                        # This file
```

---

## 🚀 Getting Started

### Prerequisites

```bash
node >= 18.0.0
npm  >= 9.0.0
```

### Installation

```bash
# 1. Clone the repo
git clone https://github.com/sahilgadekar-gif/Project-.git
cd Project-

# 2. Install dependencies
npm install

# 3. Copy environment template
cp .env.example .env

# 4. Start development server
npm run dev
```

Open **http://localhost:5173** in your browser.

### Build for Production

```bash
npm run build
# Output: dist/
```

### Preview Production Build

```bash
npm run preview
```

---

## 🔑 Environment Variables

Copy `.env.example` to `.env` and fill in:

| Variable | Description | Default |
|---|---|---|
| `VITE_APP_NAME` | Application display name | `Vasundhara` |
| `VITE_OPEN_METEO_LAT` | Latitude for AQI fetch | `19.9975` (Nashik) |
| `VITE_OPEN_METEO_LNG` | Longitude for AQI fetch | `73.7898` (Nashik) |
| `VITE_REFRESH_INTERVAL_MS` | Live data polling interval (ms) | `20000` |

> The Open-Meteo Air Quality API is **free and requires no API key**.

---

## 🧩 Components

### `DigitalTwinMap`
SVG-based geospatial map rendering IoT sensors, smart bins, collection trucks, satellite river debris, and factory locations in real-time with animated overlays.

### `EdgeSegregationSim`
Simulates on-device Edge AI classification of waste (organic, plastic, metal, e-waste, hazardous). Awards citizen carbon offset points on each classification.

### `PolicySimulation`
Interactive sliders controlling:
- EV Fleet Transition %
- Industrial Emissions Cap
- Smart Bin Density
- Sorting Education Index

Instantly reflects impact on live simulation engine.

### `IndustrialCompliance`
Monitors factory emissions against SPCB limits. Auto-triggers formal breach audit reports (with PDF export) when thresholds are exceeded.

### `ReportGenerator`
Generates structured CO₂ violation reports with enforcement status, breach values, sector info, and timestamps — ready for regulatory submission.

### `CarbonCalculator`
Interactive calculator for personal lifestyle and industrial CO₂ footprints with category breakdowns and offset recommendations.

---

## 📱 Mobile App (Vasundhara Android)

The `vasundhara-mobile-app/` directory contains the native **Kotlin Android** companion app:

- Full Hindi (हिन्दी) localization via `res/values-hi/strings.xml`
- Mirrors dashboard data for field inspectors
- PDF scorecard export support
- Runs on Android API 26+

### Build the Android App

```bash
cd vasundhara-mobile-app/app
./gradlew assembleDebug
# APK: app/build/outputs/apk/debug/
```

---

## 🤝 Contributing

1. Fork the project
2. Create your feature branch: `git checkout -b feature/AmazingFeature`
3. Commit your changes: `git commit -m 'feat: Add AmazingFeature'`
4. Push to the branch: `git push origin feature/AmazingFeature`
5. Open a Pull Request

Please follow [Conventional Commits](https://www.conventionalcommits.org/) for commit messages.

---

## 👥 Team

| Name | Role |
|---|---|
| Sahil Gadekar | Lead Developer |
| Harshal Patil | Backend & Data Integration |

> 🏆 Built at **InnovaHack Hackathon** — Smart Cities & Environmental Governance

---

## 📄 License

Distributed under the **Apache License 2.0**. See [`LICENSE`](LICENSE) for full text.

```
Copyright 2024 Sahil Gadekar

Licensed under the Apache License, Version 2.0 (the "License");
you may not use this file except in compliance with the License.
You may obtain a copy of the License at

    http://www.apache.org/licenses/LICENSE-2.0
```

---

## 🙏 Acknowledgements

- [Open-Meteo](https://open-meteo.com/) — Free air quality API
- [Sentinel-2 / ESA Copernicus](https://sentinel.esa.int/) — Satellite imagery
- [Recharts](https://recharts.org/) — React charting library
- [Lucide](https://lucide.dev/) — Icon library
- [Vite](https://vitejs.dev/) — Next-generation build tool

---

<div align="center">

⭐ **Star this repo if Vasundhara helped you!** ⭐

Made with 🌿 by [Sahil Gadekar](https://github.com/sahilgadekar-gif)

</div>
