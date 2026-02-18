# Data Adapter Guide

## Overview

The dashboard uses a **DataAdapter** interface to decouple data access from the UI. The MVP uses `SpreadsheetAdapter` to parse `.xlsx` files client-side. You can implement a new adapter to connect to any data source.

## Interface

```typescript
// src/types/adapter.ts
interface DataAdapter {
  loadMetricDefinitions(): Promise<MetricDefinition[]>;
  loadMetricValues(): Promise<MetricValue[]>;
  loadSquadValues(): Promise<SquadValue[]>;
  loadDimensionMetadata(): Promise<DimensionMetadata[]>;
  loadSquadList(): Promise<string[]>;
}
```

## Step-by-Step: Implementing a New Adapter

### 1. Create the adapter file

```
src/data/adapters/ApiAdapter.ts
```

### 2. Implement the interface

```typescript
import type { DataAdapter } from '@/types/adapter';
import type { MetricDefinition, MetricValue, SquadValue, DimensionMetadata } from '@/types/domain';

export class ApiAdapter implements DataAdapter {
  private baseUrl: string;

  constructor(baseUrl: string) {
    this.baseUrl = baseUrl;
  }

  async loadMetricDefinitions(): Promise<MetricDefinition[]> {
    const res = await fetch(`${this.baseUrl}/metrics/definitions`);
    return res.json();
  }

  async loadMetricValues(): Promise<MetricValue[]> {
    const res = await fetch(`${this.baseUrl}/metrics/values`);
    return res.json();
  }

  async loadSquadValues(): Promise<SquadValue[]> {
    const res = await fetch(`${this.baseUrl}/squads/values`);
    return res.json();
  }

  async loadDimensionMetadata(): Promise<DimensionMetadata[]> {
    const res = await fetch(`${this.baseUrl}/dimensions`);
    return res.json();
  }

  async loadSquadList(): Promise<string[]> {
    const res = await fetch(`${this.baseUrl}/squads`);
    return res.json();
  }
}
```

### 3. Wire it into DataContext

In `src/data/DataContext.tsx`, change the default data loading:

```typescript
// Replace:
const adapter = await SpreadsheetAdapter.fromUrl('/design_quality_data.xlsx');

// With:
const adapter = new ApiAdapter('https://your-api.example.com');
```

### 4. Important: Return the correct types

Your API must return data matching these TypeScript types exactly:

- **MetricDefinition**: Must include `polarity` field (`'higher-is-better'` or `'lower-is-better'`)
- **MetricValue**: Only `metricId`, `period`, `value` — status is computed client-side
- **SquadValue**: `metricId`, `period`, `squad`, `value`
- **DimensionMetadata**: `id` (Dimension type), `name`, `description`, `whyItMatters`

### 5. No other changes needed

The service layer, hooks, components, and pages remain untouched.
