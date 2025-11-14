# Transport Management System

A simple web application for managing transport operations, including vehicles and routes. Built with Angular and designed to help track fleet information and journey details.

## What it does

This app helps you manage:
- **Vehicles** - Add, edit, and track your fleet with details like license plates, brands, models, capacity, and status
- **Routes** - Manage journeys with departure/arrival cities, times, and assigned vehicles
- **Maps** - View routes on an interactive map

## Getting Started

### Prerequisites
- Node.js (v18 or higher)
- npm

### Installation

1. Clone the repository
2. Install dependencies:
```bash
npm install
```

3. Set up the database:
```bash
cp db.sample.json db.json
```

4. Start the JSON server (in a separate terminal):
```bash
npx json-server --watch db.json --port 3000
```

5. Start the development server:
```bash
ng serve
```

6. Open your browser and go to `http://localhost:4200`

### Build for production
```bash
ng build
```

## Features I'm planning to add

- [ ] Real-time vehicle tracking
- [ ] Driver management
- [ ] Fuel consumption tracking
- [ ] Maintenance scheduling and reminders
- [ ] Route optimization
- [ ] Analytics dashboard with charts
- [ ] Mobile app version
- [ ] PDF reports generation
- [ ] Multi-language support
- [ ] Dark mode

## Tech Stack

- Angular 20
- TypeScript
- SCSS
- Bootstrap Icons
- Leaflet (for maps)

## Project Structure

```
src/app/
├── vehicules/     # Vehicle management
├── trajets/       # Route management
├── maps/          # Map visualization
├── services/      # API services
└── models/        # Data models
```

---

Built with Angular CLI
