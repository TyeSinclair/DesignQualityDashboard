import { lazy, Suspense } from 'react'
import { Routes, Route } from 'react-router-dom'
import { ROUTES } from '@/constants/routes'
import { DataProvider } from '@/data/DataContext'
import { useDataContext } from '@/data/serviceHooks'
import AppShell from '@/components/layout/AppShell'
import LoadingSpinner from '@/components/shared/LoadingSpinner'
import ErrorBoundary from '@/components/shared/ErrorBoundary'

const ExecutiveSummary = lazy(() => import('@/pages/ExecutiveSummary'))
const QuadrantDetail = lazy(() => import('@/pages/QuadrantDetail'))
const MetricDetail = lazy(() => import('@/pages/MetricDetail'))
const DimensionView = lazy(() => import('@/pages/DimensionView'))
const DataUpload = lazy(() => import('@/pages/DataUpload'))

function PageSuspense({ children }: { children: React.ReactNode }) {
  return (
    <ErrorBoundary>
      <Suspense fallback={<LoadingSpinner />}>
        {children}
      </Suspense>
    </ErrorBoundary>
  )
}

function AppContent() {
  const { loading, error } = useDataContext()

  if (loading) {
    return (
      <AppShell>
        <LoadingSpinner />
      </AppShell>
    )
  }

  if (error) {
    return (
      <AppShell>
        <div className="flex flex-col items-center justify-center py-16">
          <div className="text-red-600 font-medium mb-2">Failed to load data</div>
          <p className="text-text-muted text-sm mb-4">{error}</p>
          <a href="/upload" className="text-sm text-tui-blue hover:underline">
            Upload a spreadsheet manually
          </a>
        </div>
      </AppShell>
    )
  }

  return (
    <AppShell>
      <Routes>
        <Route path={ROUTES.EXECUTIVE_SUMMARY} element={<PageSuspense><ExecutiveSummary /></PageSuspense>} />
        <Route path={ROUTES.QUADRANT_DETAIL} element={<PageSuspense><QuadrantDetail /></PageSuspense>} />
        <Route path={ROUTES.METRIC_DETAIL} element={<PageSuspense><MetricDetail /></PageSuspense>} />
        <Route path={ROUTES.DIMENSION_VIEW} element={<PageSuspense><DimensionView /></PageSuspense>} />
        <Route path={ROUTES.DATA_UPLOAD} element={<PageSuspense><DataUpload /></PageSuspense>} />
      </Routes>
    </AppShell>
  )
}

export default function App() {
  return (
    <DataProvider>
      <ErrorBoundary>
        <AppContent />
      </ErrorBoundary>
    </DataProvider>
  )
}
