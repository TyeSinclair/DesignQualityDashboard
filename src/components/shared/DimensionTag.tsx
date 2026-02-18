import type { Dimension } from '@/types/domain';
import { DIMENSION_META } from '@/constants/dimensions';

interface DimensionTagProps {
  dimension: Dimension;
  onClick?: () => void;
}

export default function DimensionTag({ dimension, onClick }: DimensionTagProps) {
  const meta = DIMENSION_META[dimension];
  const Tag = onClick ? 'button' : 'span';
  return (
    <Tag
      className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium border ${
        onClick ? 'cursor-pointer hover:opacity-80' : ''
      }`}
      style={{
        borderColor: meta.color + '40',
        color: meta.color,
        backgroundColor: meta.color + '10',
      }}
      onClick={onClick}
    >
      {meta.label}
    </Tag>
  );
}
