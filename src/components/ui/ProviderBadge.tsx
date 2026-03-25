import type { ProviderType } from '../../lib/types';

interface ProviderBadgeProps {
  provider: ProviderType;
  size?: 'sm' | 'md';
}

const providerConfig: Record<ProviderType, { label: string; bg: string; color: string }> = {
  vimeo:      { label: 'Vimeo',      bg: '#EBF2FE', color: '#3B82F6' },
  cloudflare: { label: 'Cloudflare', bg: '#FEF3E8', color: '#EA580C' },
  gumlet:     { label: 'Gumlet',     bg: '#ECFDF5', color: '#059669' },
  s3:         { label: 'S3',         bg: '#FEFCE8', color: '#B45309' },
};

export function ProviderBadge({ provider, size = 'sm' }: ProviderBadgeProps) {
  const cfg = providerConfig[provider];
  const isMd = size === 'md';
  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        padding: isMd ? '4px 12px' : '2px 8px',
        borderRadius: 20,
        fontSize: isMd ? 13 : 11,
        fontWeight: 600,
        letterSpacing: '0.04em',
        background: cfg.bg,
        color: cfg.color,
        fontFamily: 'Manrope, sans-serif',
        whiteSpace: 'nowrap',
        textTransform: 'uppercase',
      }}
    >
      {cfg.label}
    </span>
  );
}
