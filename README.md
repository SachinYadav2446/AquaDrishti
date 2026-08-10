# AquaDrishti 💧
> **National Groundwater Surveillance, Hydro-Telemetry Intelligence & Decision Support Platform**  
> *Ministry of Jal Shakti • Central Ground Water Board (CGWB) • HydroVeda Analytics Grid*

---

## 🌐 Overview

**AquaDrishti** (powered by the **HydroVeda** engine) is an enterprise-grade, real-time national groundwater surveillance and predictive modeling platform. It ingests telemetry from 420+ telemetric Digital Water Level Recorders (DWLRs) across India, processes 250,000+ daily observations, and executes 5-factor statistical sensor triage alongside physics-grounded **GEC-2015 Water Table Fluctuation (WTF)** recharge formulations.

---

## 🏛️ Core Capabilities

1. **Executive Command Deck (`/dashboard`)**:
   - Real-time national water level anomaly deviation curves.
   - CGWB categorization matrix (Safe, Semi-Critical, Critical, Over-Exploited).
   - Instant vulnerability KPIs and fastest depleting node rankings.

2. **HydroVeda Predictive Analytics (`/analytics`)**:
   - Multi-year hydrographs with statistical trend regression.
   - 90-day harmonic seasonal forecasting (combining linear extraction with monsoon periodicity).
   - GEC-2015 physical recharge quantification with geological strata yield parameters.

3. **Geospatial Hydro-Surveillance (`/map`)**:
   - Interactive Leaflet GIS telemetry with dynamic clustering.
   - Extraction pressure corridors and spatial recharge footprints across 25+ states.

4. **Automated Sensor Health Triage & Early Warning (`/alerts`)**:
   - 5-factor Median Absolute Deviation (MAD) statistical anomaly detector.
   - Separates genuine policy depletion alerts from hardware corruptions (flatline probes, datum shifts, spikes, delayed packets).
   - Dedicated technician maintenance dispatch queues.

5. **State Vulnerability Benchmarks (`/states`)**:
   - State-by-state groundwater rankings, extraction pressure metrics, and clean telemetry audits.

6. **Official Ministry Dossier Generator**:
   - One-click print-ready CGWB Advisory PDF generator with cryptographic reference verification.

---

## 🚀 Quick Start

### 1. Automated Start (One-Click)
```cmd
.\run_all.bat
```
Launches both the Django REST API (`http://127.0.0.1:8000`) and the Expo Frontend (`http://localhost:8081`).

---

### 2. Manual Startup

#### Backend Service (Django REST Framework):
```powershell
cd Backend
.\venv\Scripts\Activate.ps1
python manage.py runserver 0.0.0.0:8000
```
- API Root: `http://127.0.0.1:8000/api/`
- National Summary: `/api/summary/`
- Telemetry Stations: `/api/stations/?limit=6000`
- Trend Decomposition: `/api/trend/`
- State Benchmarks: `/api/states/`
- Early Warning Alerts: `/api/alerts/`

#### Frontend Service (Expo React Native Web):
```powershell
cd App
npm install
npx expo start --web --port 8081
```
Open **`http://localhost:8081`** in your browser.

---

## 📡 India-WRIS Telemetry Pipeline

To ingest or update DWLR telemetry records directly from the official India-WRIS portal:

```powershell
cd Backend
.\venv\Scripts\python.exe scripts\fetch_wris.py --states "Punjab,Haryana,Rajasthan,Delhi (NCT),Gujarat,Andhra Pradesh" --from 2024-01-01 --to 2025-12-31 --workers 8
.\venv\Scripts\python.exe manage.py load_wris
.\venv\Scripts\python.exe manage.py analyze
```

---

## 📄 License & Compliance

Developed for the Ministry of Jal Shakti and Central Ground Water Board (CGWB) under GEC-2015 compliance norms.
