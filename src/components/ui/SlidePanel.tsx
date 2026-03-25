import { type ReactNode, useEffect } from 'react';
import { X } from 'lucide-react';

interface SlidePanelProps {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
  width?: number;
}

export function SlidePanel({ open, onClose, title, children, width = 480 }: SlidePanelProps) {
  // Close on Escape
  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, [onClose]);

  return (
    <>
      {/* Backdrop */}
      <div
        onClick={onClose}
        style={{
          position: 'fixed', inset: 0,
          background: 'rgba(24,24,48,0.35)',
          zIndex: 40,
          opacity: open ? 1 : 0,
          pointerEvents: open ? 'auto' : 'none',
          transition: 'opacity 300ms ease-out',
        }}
      />
      {/* Panel */}
      <div
        style={{
          position: 'fixed', top: 0, right: 0, bottom: 0,
          width,
          background: '#FFFFFF',
          borderLeft: '1px solid #E4E8EB',
          zIndex: 50,
          transform: open ? 'translateX(0)' : `translateX(${width}px)`,
          transition: 'transform 300ms ease-out',
          display: 'flex',
          flexDirection: 'column',
          fontFamily: 'Manrope, sans-serif',
        }}
      >
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '20px 24px', borderBottom: '1px solid #E4E8EB', flexShrink: 0 }}>
          <h3 style={{ fontSize: 18, fontWeight: 600, color: '#1C1D1F', margin: 0 }}>{title}</h3>
          <button
            onClick={onClose}
            style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#9DA3A7', display: 'flex', padding: 4, borderRadius: 6, transition: 'color 150ms ease-out' }}
            onMouseEnter={(e) => (e.currentTarget.style.color = '#1C1D1F')}
            onMouseLeave={(e) => (e.currentTarget.style.color = '#9DA3A7')}
          >
            <X size={20} />
          </button>
        </div>
        {/* Content */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '24px' }}>
          {children}
        </div>
      </div>
    </>
  );
}
