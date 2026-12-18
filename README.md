# Service Usage Dashboard

A full-stack dashboard for monitoring service usage. It displays usage metrics, daily trends, and individual service records with service-based filtering.

## Tech Stack

**Frontend:** React, TypeScript, Vite, Tailwind CSS, Recharts, Axios

**Backend:** Node.js, Express, TypeScript

**Development Tools:** npm, concurrently, ESLint, Git

**Data Source:** JSON file (`service-usage.json`)

## Features

- Displays total requests, total errors, error rate, and total cost.
- Visualizes daily request trends and error rates.
- Supports filtering records by service.
- Displays usage records in a paginated table.
- Handles loading and API error states.

## Project Structure

```text
take-home-assessment/
├── backend/
│   ├── src/
│   │   ├── constants/
│   │   ├── controllers/
│   │   ├── data/
│   │   ├── mappers/
│   │   ├── routes/
│   │   ├── services/
│   │   └── index.ts
│   ├── eslint.config.js
│   ├── package-lock.json
│   ├── package.json
│   ├── service-usage.json
│   └── tsconfig.json
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── App.tsx
│   │   ├── index.css
│   │   ├── main.tsx
│   │   └── types.ts
│   ├── index.html
│   ├── package-lock.json
│   ├── package.json
│   ├── tsconfig.json
│   └── vite.config.ts
│
├── package-lock.json
├── package.json
├── .gitignore
└── README.md
```

## Backend Architecture

The backend follows a layered architecture:

- **Routes:** Define API endpoints.
- **Controllers:** Handle HTTP requests and responses.
- **Services:** Handle data loading, filtering, and metric calculations.
- **Mappers:** Structure API responses.
- **Data Loader:** Validates and loads usage records.

## Prerequisites

- Node.js 20.19.x or later within the 20.x line, or Node.js 22.12 or newer.
- npm
- Git

## Setup

Clone the repository:

```bash
git clone https://github.com/kavyacoorg12/take-home-assessment
cd take-home-assessment
```

Install dependencies:

```bash
npm install
npm --prefix backend install
npm --prefix frontend install
```

Create a `.env` file inside `backend/`:

```env
PORT=3000
```

## Running the Application

Start both applications from the project root:

```bash
npm run dev
```

- Frontend: Usually `http://localhost:5173` (use the URL printed by Vite).
- Backend API: `http://localhost:3000/api/usage`

The frontend uses Vite's development proxy to communicate with the backend.

## API Documentation

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/usage` | Retrieve all usage records and metrics |
| GET | `/api/usage?service=payments-api` | Retrieve records filtered by service |

Service filtering is case-insensitive, and metrics are calculated based on the filtered records.

**Response Structure**

```ts
{
  records: UsageRecord[];
  metrics: {
    totalRequests: number;
    totalErrors: number;
    errorRatePercentage: number;
    totalCostUsd: number;
  };
}
```

## Build

Build the backend:

```bash
npm --prefix backend run build
```

Build the frontend:

```bash
npm --prefix frontend run build
```

## Linting

Run ESLint on the backend source files:

```bash
npm --prefix backend run lint
```