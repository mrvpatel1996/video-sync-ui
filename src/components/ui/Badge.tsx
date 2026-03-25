import type { SyncStatus, ProviderStatus, UserRole } from '../../lib/types';

type BadgeStatus = SyncStatus | ProviderStatus;

interface StatusBadgeProps {
  status: BadgeStatus;
  className?: string;
}

const statusConfig: Record<BadgeStatus, { label: string; bg: string; color: string }> = {
  pending:      { label: 'Pending',      bg: '#F7F9FA', color: '#54585B' },
  uploading:    { label: 'Uploading',    bg: '#EBF2FE', color: '#3B82F6' },
  processing:   { label: 'Processing',   bg: '#FEF9EC', color: '#B45309' },
  ready:        { label: 'Ready',        bg: '#ECFDF5', color: '#059669' },
  failed:       { label: 'Failed',       bg: '#FEF2F2', color: '#DC2626' },
  connected:    { label: 'Connected',    bg: '#EBF2FE', color: '#3B82F6' },
  disconnected: { label: 'Disconnected', bg: '#F7F9FA', color: '#9DA3A7' },
  error:        { label: 'Error',        bg: '#FEF2F2', color: '#DC2626' },
};

export function StatusBadge({ status, className = '' }: StatusBadgeProps) {
  const cfg = statusConfig[status] ?? statusConfig.pending;
  return (
    <span
      className={className}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        padding: '2px 10px',
        borderRadius: 20,
        fontSize: 12,
        fontWeight: 500,
        letterSpacing: '0.04em',
        background: cfg.bg,
        color: cfg.color,
        fontFamily: 'Manrope, sans-serif',
        whiteSpace: 'nowrap',
      }}
    >
      {cfg.label}
    </span>
  );
}

interface RoleBadgeProps {
  role: UserRole;
  className?: string;
}

const roleConfig: Record<UserRole, { bg: string; color: string }> = {
  SUPER_ADMIN: { bg: '#181830', color: '#FFFFFF' },
  ADMIN:       { bg: '#EBF2FE', color: '#3B82F6' },
  OPERATOR:    { bg: '#ECEFFE', color: '#3F4C78' },
  VIEWER:      { bg: '#F7F9FA', color: '#54585B' },
};

export function RoleBadge({ role, className = '' }: RoleBadgeProps) {
  const cfg = roleConfig[role];
  return (
    <span
      className={className}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        padding: '2px 10px',
        borderRadius: 20,
        fontSize: 12,
        fontWeight: 500,
        letterSpacing: '0.04em',
        background: cfg.bg,
        color: cfg.color,
        fontFamily: 'Manrope, sans-serif',
        whiteSpace: 'nowrap',
      }}
    >
      {role.replace('_', ' ')}
    </span>
  );
}
