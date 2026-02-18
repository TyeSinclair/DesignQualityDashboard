import type { Quadrant } from '@/types/domain';

export interface QuadrantMeta {
  id: Quadrant;
  label: string;
  shortLabel: string;
  description: string;
  color: string;
  bgColor: string;
  textColor: string;
}

export const QUADRANT_META: Record<Quadrant, QuadrantMeta> = {
  'leading-process': {
    id: 'leading-process',
    label: 'Leading Process Indicators',
    shortLabel: 'Leading Process',
    description: 'Are we doing quality work? Predictive process metrics.',
    color: '#2563EB',
    bgColor: '#EFF6FF',
    textColor: '#1E40AF',
  },
  'leading-outcome': {
    id: 'leading-outcome',
    label: 'Leading Outcome Indicators',
    shortLabel: 'Leading Outcome',
    description: 'Did we achieve quality results? Predictive outcome metrics.',
    color: '#0D9488',
    bgColor: '#F0FDFA',
    textColor: '#115E59',
  },
  'lagging-process': {
    id: 'lagging-process',
    label: 'Lagging Process Indicators',
    shortLabel: 'Lagging Process',
    description: 'Retrospective process metrics showing historical quality.',
    color: '#D97706',
    bgColor: '#FFFBEB',
    textColor: '#92400E',
  },
  'lagging-outcome': {
    id: 'lagging-outcome',
    label: 'Lagging Outcome Measures',
    shortLabel: 'Lagging Outcome',
    description: 'Retrospective outcome metrics showing delivered quality.',
    color: '#7C3AED',
    bgColor: '#F5F3FF',
    textColor: '#5B21B6',
  },
};

export const QUADRANT_ORDER: Quadrant[] = [
  'leading-process',
  'leading-outcome',
  'lagging-process',
  'lagging-outcome',
];
