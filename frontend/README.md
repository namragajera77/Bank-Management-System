# Frontend Module

React + Vite frontend for the Bank Management System.

## Quick Start

From this folder:

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Preview production build
npm preview
```

The frontend will typically run on `http://localhost:5173`.

## Structure

- `src/` - React source code
  - `pages/` - Page components (Login, Dashboard, Accounts, etc.)
  - `components/` - Reusable components
  - `api.js` - API client for communicating with backend
- `index.html` - HTML entry point
- `vite.config.js` - Vite configuration
- `package.json` - Dependencies and scripts

## Environment

The frontend is configured to call the backend at `http://localhost:8080` (see `src/api.js`).

## Dependencies

- React 18.3.1
- React Router 6.26.2
- Vite 5.4.8
