# Design Quality Dashboard

A web dashboard for visualising TUI Digital Design's Quality Metrics Framework — 24 metrics across 4 quadrants and 7 dimensions.

## Quick Start

```bash
npm install
npm run dev
```

Place `design_quality_data.xlsx` in the `public/` directory. The dashboard loads it automatically on startup. You can also upload a replacement file via the Data Upload page.

## Architecture

```
React Components  →  Custom Hooks  →  Service Layer  →  Data Adapter
     (UI)           (data shaping)    (domain logic)    (swappable)
```

**Key design decisions:**

- **Status is computed, never read from the spreadsheet.** The `statusComputer` compares value vs target with polarity awareness.
- **5 focused services** (MetricService, SquadService, DimensionService, SummaryService, PeriodService) instead of one monolith.
- **Charts are pure** — they accept pre-shaped data as props and never call hooks or services.
- **Period is stored in URL search params** — every view is bookmarkable.
- **Data source is swappable** — implement the `DataAdapter` interface to connect to an API or database.

## Tech Stack

- React 18 + TypeScript (strict mode)
- Vite 5 for build tooling
- Recharts for data visualisation
- Tailwind CSS v4 for styling
- React Router 6 for URL-based navigation
- SheetJS (xlsx) for client-side spreadsheet parsing

## Project Structure

```
src/
├── types/          # TypeScript interfaces (domain, adapter, computed)
├── constants/      # Quadrant/dimension/status metadata, route paths
├── data/
│   ├── adapters/   # SpreadsheetAdapter (MVP), MockAdapter (dev)
│   ├── services/   # 5 focused services for different query domains
│   ├── DataContext  # React context providing services
│   └── serviceHooks # useMetricService(), useSquadService(), etc.
├── hooks/          # Custom hooks (one per service)
├── utils/          # Formatters, normaliser, period utils, trend calculator
├── components/
│   ├── layout/     # AppShell, Sidebar, Breadcrumbs, PeriodSelector
│   ├── shared/     # StatusBadge, TrendArrow, Sparkline, MetricCard, etc.
│   └── charts/     # RadarChart, TimeSeriesChart, HorizontalBarChart, etc.
├── pages/          # 5 page components (self-contained data flow)
└── styles/         # Tailwind directives + custom properties
```

## Updating the Spreadsheet

The `.xlsx` file must contain 4 sheets:

| Sheet | Columns |
|-------|---------|
| `metric_definitions` | metric_id, name, quadrant, dimensions, measurement_type, target, description, how_to_measure |
| `metric_values` | metric_id, period (YYYY-MM), value, status |
| `squad_values` | metric_id, period, squad, value |
| `dimension_metadata` | dimension_id, name, description, why_it_matters |

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start dev server |
| `npm run build` | Production build |
| `npm run preview` | Preview production build |
