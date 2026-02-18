# Architecture

## Data Flow

```
.xlsx file
    ↓ (SheetJS parsing)
SpreadsheetAdapter (implements DataAdapter interface)
    ↓ (returns typed arrays)
DataContext (builds 5 services, provides via React context)
    ↓
Service Layer (MetricService, SquadService, DimensionService, SummaryService, PeriodService)
    ↓ (queried by hooks)
Custom Hooks (useMetrics, useMetricValues, useQuadrantSummary, etc.)
    ↓ (data shaping in pages)
Page Components → Chart Components (pure, props-only)
```

## Status Computation

Status is **never** read from the spreadsheet. It is computed by `statusComputer.ts`:

- **Higher-is-better** (most metrics): on-track if value >= 95% of target, at-risk if >= 80%, off-track below 80%
- **Lower-is-better** (LA01, LA02, LA04, LA05, LG03, LG05, LG06): on-track if value <= 105% of target, at-risk if <= 120%, off-track above 120%
- **Special case**: LG06 (Regulatory Incident Rate) has target = 0. On-track if 0, at-risk if <= 2, off-track if > 2.

## Component Hierarchy

```
App
├── DataProvider (context)
│   └── AppContent
│       └── AppShell (sidebar + main)
│           ├── Sidebar (navigation)
│           ├── Breadcrumbs
│           ├── PeriodSelector
│           └── Routes
│               ├── ExecutiveSummary (/, landing)
│               ├── QuadrantDetail (/quadrant/:id)
│               ├── MetricDetail (/metric/:id)
│               ├── DimensionView (/dimension/:id)
│               └── DataUpload (/upload)
```

## Isolation Principles

1. **Services are independent** — changing SquadService won't affect MetricService
2. **Charts are pure** — they accept `{x, y}` data, not domain types
3. **Hooks call one service** — no hook imports another hook
4. **Pages are self-contained** — no page imports from another page
5. **Shared components accept primitives** — StatusBadge takes `status: Status`, not `MetricDefinition`

## Swapping the Data Source

Implement the `DataAdapter` interface in `src/types/adapter.ts`:

```typescript
interface DataAdapter {
  loadMetricDefinitions(): Promise<MetricDefinition[]>;
  loadMetricValues(): Promise<MetricValue[]>;
  loadSquadValues(): Promise<SquadValue[]>;
  loadDimensionMetadata(): Promise<DimensionMetadata[]>;
  loadSquadList(): Promise<string[]>;
}
```

Then update `DataContext.tsx` to use your new adapter instead of `SpreadsheetAdapter`. No other code changes required.
