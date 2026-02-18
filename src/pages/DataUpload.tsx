import { useState, useCallback, useRef, type DragEvent } from 'react';
import { useDataContext } from '@/data/serviceHooks';

export default function DataUpload() {
  const { loadFromFile, services, loading } = useDataContext();
  const [dragOver, setDragOver] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFile = useCallback(async (file: File) => {
    setError(null);
    setSuccess(null);

    if (!file.name.endsWith('.xlsx') && !file.name.endsWith('.xls')) {
      setError('Please upload an .xlsx or .xls file');
      return;
    }

    try {
      await loadFromFile(file);
      setSuccess(`Successfully loaded "${file.name}"`);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to parse spreadsheet');
    }
  }, [loadFromFile]);

  const handleDrop = useCallback((e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  }, [handleFile]);

  const handleDragOver = useCallback((e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDragOver(true);
  }, []);

  const handleDragLeave = useCallback(() => {
    setDragOver(false);
  }, []);

  const handleInputChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) handleFile(file);
  }, [handleFile]);

  const metrics = services?.metricService.getDefinitions().length ?? 0;
  const periods = services?.periodService.getAvailablePeriods().length ?? 0;
  const squads = services?.squadService.getSquadList().length ?? 0;

  return (
    <div className="max-w-xl mx-auto space-y-6">
      <div>
        <h2 className="text-xl font-bold text-text-primary">Data Upload</h2>
        <p className="text-sm text-text-muted mt-1">
          Upload a replacement .xlsx file to refresh the dashboard data.
        </p>
      </div>

      {/* Drop zone */}
      <div
        className={`border-2 border-dashed rounded-lg p-12 text-center transition-colors ${
          dragOver
            ? 'border-tui-blue bg-tui-blue-light'
            : 'border-border hover:border-tui-blue/40'
        }`}
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
      >
        <svg className="w-10 h-10 mx-auto text-text-muted mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
        </svg>
        <p className="text-sm text-text-secondary mb-2">
          Drag and drop your .xlsx file here, or
        </p>
        <button
          onClick={() => fileInputRef.current?.click()}
          className="px-4 py-2 text-sm font-medium text-white bg-tui-blue rounded-md hover:bg-tui-blue/90 transition-colors"
          disabled={loading}
        >
          {loading ? 'Loading...' : 'Choose File'}
        </button>
        <input
          ref={fileInputRef}
          type="file"
          accept=".xlsx,.xls"
          className="hidden"
          onChange={handleInputChange}
        />
      </div>

      {/* Error/Success messages */}
      {error && (
        <div className="p-4 rounded-md bg-red-50 border border-red-200">
          <p className="text-sm text-red-700">{error}</p>
        </div>
      )}

      {success && (
        <div className="p-4 rounded-md bg-green-50 border border-green-200">
          <p className="text-sm text-green-700">{success}</p>
        </div>
      )}

      {/* Current data summary */}
      {services && (
        <div className="bg-surface-card rounded-lg border border-border p-5">
          <h3 className="text-sm font-semibold text-text-primary mb-3">Current Dataset</h3>
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <div className="text-2xl font-bold text-tui-blue">{metrics}</div>
              <div className="text-xs text-text-muted">Metrics</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-tui-blue">{periods}</div>
              <div className="text-xs text-text-muted">Periods</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-tui-blue">{squads}</div>
              <div className="text-xs text-text-muted">Squads</div>
            </div>
          </div>
        </div>
      )}

      {/* Expected format */}
      <div className="bg-surface-card rounded-lg border border-border p-5">
        <h3 className="text-sm font-semibold text-text-primary mb-3">Expected Format</h3>
        <p className="text-xs text-text-muted mb-3">The spreadsheet must contain these sheets:</p>
        <ul className="text-xs text-text-secondary space-y-2">
          <li>
            <span className="font-medium">metric_definitions</span> — metric_id, name, quadrant, dimensions, measurement_type, target, description, how_to_measure
          </li>
          <li>
            <span className="font-medium">metric_values</span> — metric_id, period (YYYY-MM), value, status
          </li>
          <li>
            <span className="font-medium">squad_values</span> — metric_id, period, squad, value
          </li>
          <li>
            <span className="font-medium">dimension_metadata</span> — dimension_id, name, description, why_it_matters
          </li>
        </ul>
      </div>
    </div>
  );
}
