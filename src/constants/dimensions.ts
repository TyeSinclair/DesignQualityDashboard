import type { Dimension } from '@/types/domain';

export interface DimensionMeta {
  id: Dimension;
  label: string;
  color: string;
}

export const DIMENSION_META: Record<Dimension, DimensionMeta> = {
  usability: { id: 'usability', label: 'Usability', color: '#2563EB' },
  consistency: { id: 'consistency', label: 'Consistency', color: '#0D9488' },
  accessibility: { id: 'accessibility', label: 'Accessibility', color: '#7C3AED' },
  clarity: { id: 'clarity', label: 'Clarity', color: '#D97706' },
  coherence: { id: 'coherence', label: 'Coherence', color: '#DC2626' },
  performance: { id: 'performance', label: 'Performance', color: '#059669' },
  compliance: { id: 'compliance', label: 'Compliance', color: '#4F46E5' },
};

export const DIMENSION_ORDER: Dimension[] = [
  'usability',
  'consistency',
  'accessibility',
  'clarity',
  'coherence',
  'performance',
  'compliance',
];
