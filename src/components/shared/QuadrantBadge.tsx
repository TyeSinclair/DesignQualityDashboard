import type { Quadrant } from '@/types/domain';
import { QUADRANT_META } from '@/constants/quadrants';

interface QuadrantBadgeProps {
  quadrant: Quadrant;
}

export default function QuadrantBadge({ quadrant }: QuadrantBadgeProps) {
  const meta = QUADRANT_META[quadrant];
  return (
    <span
      className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium"
      style={{ backgroundColor: meta.bgColor, color: meta.textColor }}
    >
      {meta.shortLabel}
    </span>
  );
}
