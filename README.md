# Service Usage Dashboard

A full-stack dashboard for monitoring and analyzing service usage data. Displays key metrics, daily trends, and service records with filtering and pagination.

## Tech Stack

- **Frontend:** React, TypeScript, Vite, Tailwind CSS, Recharts, Axios
- **Backend:** Node.js, Express.js, TypeScript
- **Containerization:** Docker, Docker Compose, Nginx
- **Data Source:** JSON file

## Features

- Displays total requests, errors, error rate, average latency, and total cost.
- Visualizes daily request trends and error rates.
- Filters records by service (case-insensitive).
- Supports pagination.
- Calculates metrics and chart data based on filtered records.
- Handles loading and API errors.
- Identifies duplicate records and negative-cost anomalies.

## Project Structure

```text
├── backend/
│   ├── src/
│   │   ├── constants/
│   │   ├── controllers/
│   │   ├── data/
│   │   ├── mappers/
│   │   ├── routes/
│   │   ├── services/
│   │   └── utils/
│   ├── Dockerfile
│   └── service-usage.json
│
├── frontend/
│   ├── src/
│   │   ├── api/
│   │   ├── components/
│   │   ├── App.tsx
│   │   └── main.tsx
│   ├── Dockerfile
│   └── nginx.conf
│
├── docker-compose.yaml
└── README.md
```

## Getting Started

### Prerequisites

- Node.js 22.13+ or 24+
- npm
- Git

### Installation

```bash
git clone https://github.com/kavyacoorg12/take-home-assessment.git
cd take-home-assessment

npm install
npm --prefix backend install
npm --prefix frontend install
```

Create `backend/.env`:

```env
PORT=3000
```

### Run Locally

```bash
npm run dev
```

- Frontend: http://localhost:5173
- Backend API: http://localhost:3000/api/usage

## API

**Endpoint:** `GET /api/usage`

| Parameter | Description | Default |
|---|---|---|
| `service` | Filter by service | All services |
| `page` | Page number | 1 |
| `limit` | Records per page | 10 |

Example:

```http
GET /api/usage?service=payments-api&page=1&limit=10
```

The API returns usage records, aggregated metrics, pagination details, daily usage, available services, and data quality information.

## Build & Lint

```bash
npm run build
npm --prefix backend run lint
```

## Docker

Run the application using Docker Compose:

```bash
docker compose up --build
```

Open http://localhost:8080

Stop the containers:

```bash
docker compose down
```

The frontend is served through Nginx, which also forwards API requests to the backend container.

## Data Handling

- Usage records are loaded from a local JSON file.
- Records are validated before processing.
- Exact duplicates are removed.
- Negative costs are identified as data quality anomalies and excluded from total cost calculations.
- Filtering is applied before metric calculations and pagination.

## Limitations

- Uses a local JSON file instead of a database.
- Search and date-range filtering are not implemented.
- No cloud deployment or production hosting is configured.