# Service Usage Dashboard

A full-stack dashboard for monitoring and analyzing service usage data. It displays usage metrics, daily trends, and individual service records with service-based filtering and pagination.

## Tech Stack

**Frontend:** React, TypeScript, Vite, Tailwind CSS, Recharts, Axios

**Backend:** Node.js, Express.js, TypeScript

**Development Tools:** npm, concurrently, ESLint, Git

**Containerization:** Docker, Docker Compose, Nginx

**Data Source:** JSON file (`service-usage.json`)

## Features

- Displays total requests, total errors, error rate, average latency, and total cost.
- Visualizes daily request trends and error rates.
- Supports case-insensitive filtering by service.
- Displays usage records in a paginated table.
- Calculates metrics and chart data based on filtered records.
- Handles loading and API error states.
- Identifies and removes exact duplicate records.
- Detects negative-cost records and displays data quality warnings.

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
│   │   ├── utils/
│   │   └── index.ts
│   ├── Dockerfile
│   ├── .dockerignore
│   ├── eslint.config.js
│   ├── package.json
│   ├── package-lock.json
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
│   ├── Dockerfile
│   ├── .dockerignore
│   ├── nginx.conf
│   ├── index.html
│   ├── package.json
│   ├── package-lock.json
│   ├── tsconfig.json
│   └── vite.config.ts
│
├── compose.yaml
├── package.json
├── package-lock.json
├── .gitignore
└── README.md
```

## Backend Architecture

The backend follows a layered architecture to separate application responsibilities.

- **Routes:** Define API endpoints.
- **Controllers:** Handle HTTP requests, query validation, and responses.
- **Services:** Handle data loading, filtering, pagination, and metric calculations.
- **Mappers:** Transform and structure API responses.
- **Data:** Loads and validates usage records from the JSON dataset.
- **Utils:** Contains reusable query validation logic.

## Prerequisites

- Node.js 22.13+ or Node.js 24+
- npm
- Git
- Docker Desktop (for Docker setup)

## Setup

### 1. Clone the repository

```bash
git clone https://github.com/kavyacoorg12/take-home-assessment.git
cd take-home-assessment
```

### 2. Install dependencies

Install root dependencies:

```bash
npm install
```

Install backend dependencies:

```bash
npm --prefix backend install
```

Install frontend dependencies:

```bash
npm --prefix frontend install
```

### 3. Configure environment variables

Create a `.env` file inside the `backend/` directory.

```env
PORT=3000
```

## Running the Application

Start both frontend and backend from the project root:

```bash
npm run dev
```

- **Frontend:** http://localhost:5173
- **Backend API:** http://localhost:3000/api/usage

The frontend uses Vite's development proxy to communicate with the backend.

## API Documentation

### Get Usage Data

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/usage` | Retrieve usage records and metrics |
| GET | `/api/usage?service=payments-api` | Retrieve records filtered by service |
| GET | `/api/usage?page=1&limit=10` | Retrieve paginated records |

### Query Parameters

| Parameter | Description | Default |
|---|---|---|
| `service` | Filter records by service | All services |
| `page` | Page number | 1 |
| `limit` | Number of records per page | 10 |

Service filtering is case-insensitive.

### Response Structure

Successful API responses follow this structure:

```json
{
  "success": true,
  "message": "Usage data retrieved successfully",
  "data": {
    "records": [],
    "metrics": {
      "totalRequests": 0,
      "totalErrors": 0,
      "errorRatePercentage": 0,
      "totalCostUsd": 0
    },
    "pagination": {},
    "dailyUsage": [],
    "availableServices": [],
    "dataQuality": {}
  }
}
```

**Response fields:**

- `records`: Usage records for the requested page.
- `metrics`: Aggregated metrics calculated from filtered records.
- `pagination`: Pagination details, including total records and pages.
- `dailyUsage`: Daily aggregated data used for charts.
- `availableServices`: List of available services.
- `dataQuality`: Information about duplicate and negative-cost records.

### HTTP Status Codes

| Status | Description |
|---|---|
| 200 | Request successful |
| 400 | Invalid query parameters |
| 500 | Unexpected data-loading or server error |

## Data Handling

- Usage records are loaded from `backend/service-usage.json`.
- Records are validated before processing.
- Exact duplicate records are removed.
- Negative-cost records are identified as data quality anomalies.
- Negative costs are excluded from the gross total cost calculation.
- Service filtering is applied before metric and chart calculations.
- Pagination is applied to the filtered records.
- Data quality information describes the complete dataset.

## Build

Build both applications from the project root:

```bash
npm run build
```

Alternatively, build them individually.

**Backend:**

```bash
npm --prefix backend run build
```

**Frontend:**

```bash
npm --prefix frontend run build
```

## Linting

Run ESLint on the backend:

```bash
npm --prefix backend run lint
```

## Docker (Local Setup)

The application can also be run locally using Docker Compose.

The Docker setup contains:

- **Frontend container:** Serves the React production build using Nginx.
- **Backend container:** Runs the Express API.
- **Nginx:** Serves the frontend and forwards API requests to the backend.
- **Docker Compose:** Starts both containers together.

### Start the application

From the project root:

```bash
docker compose up --build
```

Open the application:

http://localhost:8080

### Stop the application

```bash
docker compose down
```

Docker is used only for local containerization and assessment purposes. The application is not deployed to a cloud or production environment.

## Limitations

- Usage data is provided through a local JSON file.
- No database or external data source is used.
- Search and date-range filtering are not currently implemented.
- No cloud deployment or production hosting configuration is included.

