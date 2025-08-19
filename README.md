# Timekeeper ⏰

A beautiful Next.js SPA that displays real-time digital clocks for multiple timezones (EST, CST, UTC) with three different visual themes.

## ✨ Features

- **Real-time Updates**: Live digital clocks that update every second
- **Multiple Timezones**: EST, CST, and UTC timezone support
- **Three Beautiful Themes**: 
  - 🌟 Dark Neon - Futuristic with glowing effects
  - 🎨 Modern Gradient - Contemporary with glassmorphism
  - 🤍 Minimalist Clean - Light, professional design
- **Responsive Design**: Works perfectly on mobile and desktop
- **TypeScript**: Full type safety throughout the application

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ and npm

### Installation

```bash
# Clone or download the project
cd timekeeper

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the dark neon version.

## 🎨 Available Versions

### 1. Dark Neon (Main)
```bash
npm run dev
# Runs on http://localhost:3000
```

### 2. Modern Gradient
```bash
cd versions/gradient
npm install
npm run dev
# Runs on http://localhost:3000
```

### 3. Minimalist Clean
```bash
cd versions/minimalist
npm install
npm run dev
# Runs on http://localhost:3000
```

## 📦 Production Build

```bash
npm run build
npm start
```

## ☁️ Cloud Foundry Deployment

### Prerequisites
- Cloud Foundry CLI installed
- CF account with sufficient quota (1GB memory, 2GB disk)

### Deploy to Cloud Foundry

```bash
# Option 1: Quick deploy (recommended)
./deploy.sh
cf push

# Option 2: Manual deploy
cf push
```

### Deployment Configuration
- **Memory**: 1GB
- **Disk**: 2GB  
- **Buildpack**: Node.js
- **Auto-build**: Automatically runs `next build` during deployment

### Troubleshooting CF Deployment
- Ensure you have sufficient disk quota (2GB minimum)
- The `.cfignore` file excludes unnecessary files to reduce upload size
- Build happens automatically via `heroku-postbuild` script

## 🛠 Tech Stack

- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS 4
- **Fonts**: Geist Sans & Geist Mono
- **Timezone Handling**: date-fns-tz
- **Deployment**: Cloud Foundry ready

## 📁 Project Structure

```
timekeeper/
├── src/app/                    # Main dark neon version
│   ├── page.tsx               # Main timekeeper component
│   ├── layout.tsx             # Root layout
│   └── globals.css            # Dark neon styles
├── versions/
│   ├── gradient/              # Modern gradient version
│   └── minimalist/            # Minimalist clean version
├── manifest.yml               # Cloud Foundry deployment config
├── deploy.sh                  # CF deployment script
└── package.json               # Dependencies and scripts
```

## 🎯 Key Components

- **TimeZoneClock**: Reusable clock component for each timezone
- **Real-time Updates**: Uses React hooks for live time updates
- **Responsive Design**: Mobile-first approach with Tailwind CSS
- **Theme Variants**: Three distinct visual implementations

Each version maintains the same core functionality while offering unique visual experiences.
