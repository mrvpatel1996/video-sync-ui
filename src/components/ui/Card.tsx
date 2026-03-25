import { type ReactNode, useState } from 'react';

interface CardProps {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  style?: React.CSSProperties;
  error?: boolean;
}

export function Card({ children, className = '', onClick, style, error }: CardProps) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      className={className}
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: '#FFFFFF',
        border: error
          ? '2px solid #DC2626'
          : hovered
          ? '2px solid #D1D7DC'
          : '1px solid #E4E8EB',
        borderRadius: 8,
        transition: 'border 150ms ease-out',
        cursor: onClick ? 'pointer' : 'default',
        ...style,
      }}
    >
      {children}
    </div>
  );
}
