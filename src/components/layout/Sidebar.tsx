import { NavLink } from 'react-router-dom';
import { QUADRANT_ORDER, QUADRANT_META } from '@/constants/quadrants';
import { DIMENSION_ORDER, DIMENSION_META } from '@/constants/dimensions';
import { quadrantPath, dimensionPath } from '@/constants/routes';

function NavItem({ to, label, indent = false }: { to: string; label: string; indent?: boolean }) {
  return (
    <NavLink
      to={to}
      end
      className={({ isActive }) =>
        `block px-4 py-2 text-sm rounded-md transition-colors ${
          indent ? 'pl-8' : ''
        } ${
          isActive
            ? 'bg-tui-blue-light text-tui-blue font-medium'
            : 'text-text-secondary hover:bg-gray-100 hover:text-text-primary'
        }`
      }
    >
      {label}
    </NavLink>
  );
}

function SectionLabel({ label }: { label: string }) {
  return (
    <div className="px-4 pt-4 pb-1 text-xs font-semibold uppercase tracking-wider text-text-muted">
      {label}
    </div>
  );
}

interface SidebarProps {
  onNavigate?: () => void;
}

export default function Sidebar({ onNavigate }: SidebarProps) {
  return (
    <nav className="sidebar flex flex-col h-full bg-surface-card border-r border-border" onClick={onNavigate}>
      <div className="px-4 py-5 border-b border-border">
        <h1 className="text-lg font-bold text-tui-blue">Design Quality</h1>
        <p className="text-xs text-text-muted mt-0.5">Metrics Dashboard</p>
      </div>

      <div className="flex-1 overflow-y-auto py-2 space-y-1">
        <NavItem to="/" label="Executive Summary" />

        <SectionLabel label="Quadrants" />
        {QUADRANT_ORDER.map(q => (
          <NavItem
            key={q}
            to={quadrantPath(q)}
            label={QUADRANT_META[q].shortLabel}
            indent
          />
        ))}

        <SectionLabel label="Dimensions" />
        {DIMENSION_ORDER.map(d => (
          <NavItem
            key={d}
            to={dimensionPath(d)}
            label={DIMENSION_META[d].label}
            indent
          />
        ))}

        <div className="pt-2">
          <NavItem to="/upload" label="Data Upload" />
        </div>
      </div>
    </nav>
  );
}
