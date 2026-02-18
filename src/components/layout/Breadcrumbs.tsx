import { Link, useLocation } from 'react-router-dom';
import { QUADRANT_META } from '@/constants/quadrants';
import { DIMENSION_META } from '@/constants/dimensions';
import type { Quadrant, Dimension } from '@/types/domain';
import { useMetricService } from '@/data/serviceHooks';

function resolveName(segment: string, type: string | null): string {
  if (type === 'quadrant' && segment in QUADRANT_META) {
    return QUADRANT_META[segment as Quadrant].shortLabel;
  }
  if (type === 'dimension' && segment in DIMENSION_META) {
    return DIMENSION_META[segment as Dimension].label;
  }
  return segment;
}

export default function Breadcrumbs() {
  const location = useLocation();
  const metricService = useMetricService();
  const segments = location.pathname.split('/').filter(Boolean);

  if (segments.length === 0) return null;

  const crumbs: { label: string; path: string }[] = [
    { label: 'Dashboard', path: '/' },
  ];

  let currentPath = '';
  for (let i = 0; i < segments.length; i++) {
    const seg = segments[i];
    currentPath += `/${seg}`;

    if (seg === 'quadrant' || seg === 'dimension' || seg === 'metric' || seg === 'upload') {
      if (seg === 'upload') {
        crumbs.push({ label: 'Data Upload', path: currentPath });
      }
      continue;
    }

    const prevSeg = segments[i - 1];
    let label = seg;

    if (prevSeg === 'quadrant') {
      label = resolveName(seg, 'quadrant');
    } else if (prevSeg === 'dimension') {
      label = resolveName(seg, 'dimension');
    } else if (prevSeg === 'metric') {
      const def = metricService?.getDefinition(seg);
      label = def ? `${def.id}: ${def.name}` : seg;
    }

    crumbs.push({ label, path: currentPath });
  }

  if (crumbs.length <= 1) return null;

  return (
    <nav aria-label="Breadcrumbs" className="flex items-center gap-1.5 text-sm text-text-muted">
      {crumbs.map((crumb, i) => (
        <span key={crumb.path} className="flex items-center gap-1.5">
          {i > 0 && <span aria-hidden>/</span>}
          {i < crumbs.length - 1 ? (
            <Link to={crumb.path} className="hover:text-tui-blue transition-colors">
              {crumb.label}
            </Link>
          ) : (
            <span className="text-text-primary font-medium">{crumb.label}</span>
          )}
        </span>
      ))}
    </nav>
  );
}
