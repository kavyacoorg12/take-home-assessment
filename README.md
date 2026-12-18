# Service Usage Dashboard

A full-stack dashboard for monitoring service usage. It displays usage metrics, daily trends, and individual service records with service-based filtering.

## Tech Stack

**Frontend**
- React
- TypeScript
- Vite
- Tailwind CSS
- Recharts
- Axios

**Backend**
- Node.js
- Express
- TypeScript
- CommonJS

**Development Tools**
- npm
- concurrently
- Git

**Data Source**
- JSON file (`service-usage.json`)

## Project Structure

```text
ID8NXT/
├── backend/
│   ├── src/
│   │   ├── constants/
│   │   ├── data/
│   │   ├── routes/
│   │   ├── services/
│   │   └── index.ts
│   ├── service-usage.json
│   ├── package.json
│   └── tsconfig.json
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── types.ts
│   │   ├── App.tsx
│   │   └── main.tsx
│   └── package.json
│
├── package.json
├── package-lock.json
├── .gitignore
└── README.md
```

## Prerequisites

- Node.js 20.19 or newer, or Node.js 22.12 or newer.
- npm

## Setup

Clone the repository:

```bash
git clone https://github.com/kavyacoorg12/take-home-assessment
cd take-home-assessment
```

Install dependencies for the root project and both applications:

```bash
npm install
npm --prefix backend install
npm --prefix frontend install
```

Create a `.env` file inside the `backend/` directory:

```env
PORT=3000
```

## Run the Application

From the project root, run:

```bash
npm run dev
```

This starts both the backend and frontend concurrently.

- Frontend: http://localhost:5173
- Backend API: http://localhost:3000/api/usage

The frontend uses Vite's proxy to forward `/api` requests to the backend.

Press `Ctrl + C` to stop both servers.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/usage` | Retrieve usage records and metrics |
| GET | `/api/usage?service=payments-api` | Retrieve records filtered by service |

The API response includes usage records and calculated metrics:
- Total requests
- Total errors
- Error rate percentage
- Total cost in USD

## Production Builds

Build the backend:

```bash
npm --prefix backend run build
```

Build the frontend:

```bash
npm --prefix frontend run build
```