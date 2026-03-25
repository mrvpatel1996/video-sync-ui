import { type ButtonHTMLAttributes, type ReactNode, useState } from 'react';

type Variant = 'primary' | 'secondary' | 'tertiary';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  children: ReactNode;
  size?: 'sm' | 'md';
}

const base: React.CSSProperties = {
  display: 'inline-flex',
  alignItems: 'center',
  gap: 8,
  height: 48,
  borderRadius: 16,
  padding: '0 24px',
  fontSize: 16,
  fontWeight: 700,
  fontFamily: 'Manrope, sans-serif',
  letterSpacing: '-0.02em',
  cursor: 'pointer',
  border: 'none',
  transition: 'background 150ms ease-out, border-color 150ms ease-out, color 150ms ease-out',
  textDecoration: 'none',
  whiteSpace: 'nowrap',
};

const smBase: React.CSSProperties = {
  ...base,
  height: 36,
  padding: '0 16px',
  fontSize: 14,
  borderRadius: 12,
};

const styles: Record<Variant, { normal: React.CSSProperties; hover: React.CSSProperties }> = {
  primary: {
    normal: { background: '#3B82F6', color: '#FFFFFF', border: 'none' },
    hover:  { background: '#2F68C5', color: '#FFFFFF', border: 'none' },
  },
  secondary: {
    normal: { background: 'transparent', color: '#3B82F6', border: '1.5px solid #3B82F6' },
    hover:  { background: '#EBF2FE',     color: '#3B82F6', border: '1.5px solid #3B82F6' },
  },
  tertiary: {
    normal: { background: 'transparent', color: '#3B82F6', border: 'none' },
    hover:  { background: 'transparent', color: '#2F68C5', border: 'none' },
  },
};

export function Button({
  variant = 'primary',
  children,
  size = 'md',
  style: extStyle,
  ...rest
}: ButtonProps) {
  const [hovered, setHovered] = useState(false);
  const baseStyle = size === 'sm' ? smBase : base;
  const variantStyle = hovered ? styles[variant].hover : styles[variant].normal;

  return (
    <button
      style={{ ...baseStyle, ...variantStyle, ...extStyle }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      {...rest}
    >
      {children}
    </button>
  );
}
