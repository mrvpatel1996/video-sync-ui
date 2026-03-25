import { useLocation } from 'react-router-dom';
import { Bell } from 'lucide-react';

const pageTitles: Record<string, string> = {
  '/':          'Dashboard',
  '/providers': 'Providers',
  '/videos':    'Videos',
  '/folders':   'Folders',
  '/groups':    'Video Groups',
  '/sync':      'Sync Jobs',
  '/settings':  'Settings',
};

export function TopBar() {
  const location = useLocation();
  const title = pageTitles[location.pathname] ?? 'VideoSync';

  return (
    <header
      style={{
        height: 64,
        background: '#FFFFFF',
        borderBottom: '1px solid #E4E8EB',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 28px',
        fontFamily: 'Manrope, sans-serif',
        flexShrink: 0,
        position: 'sticky',
        top: 0,
        zIndex: 20,
      }}
    >
      <h1 style={{ fontSize: 20, fontWeight: 600, color: '#1C1D1F', margin: 0 }}>{title}</h1>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        {/* Notification bell */}
        <button
          style={{
            width: 36,
            height: 36,
            borderRadius: '50%',
            border: '1px solid #E4E8EB',
            background: 'transparent',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            color: '#54585B',
            transition: 'background 150ms ease-out, border-color 150ms ease-out',
            position: 'relative',
          }}
          onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = '#F5F9FF'; }}
          onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = 'transparent'; }}
        >
          <Bell size={16} />
          {/* Dot indicator */}
          <span
            style={{
              position: 'absolute',
              top: 7,
              right: 7,
              width: 7,
              height: 7,
              background: '#3B82F6',
              borderRadius: '50%',
              border: '2px solid #FFFFFF',
            }}
          />
        </button>
        {/* User avatar */}
        <div
          style={{
            width: 36,
            height: 36,
            borderRadius: '50%',
            background: '#EBF2FE',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            color: '#3B82F6',
            fontSize: 14,
            fontWeight: 700,
          }}
        >
          DP
        </div>
      </div>
    </header>
  );
}
