import { NavLink, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  Cloud,
  Video,
  FolderOpen,
  Layers,
  RefreshCw,
  Settings,
  Zap,
} from 'lucide-react';

const navItems = [
  { to: '/',         label: 'Dashboard',    icon: LayoutDashboard },
  { to: '/providers',label: 'Providers',    icon: Cloud },
  { to: '/videos',   label: 'Videos',       icon: Video },
  { to: '/folders',  label: 'Folders',      icon: FolderOpen },
  { to: '/groups',   label: 'Video Groups', icon: Layers },
  { to: '/sync',     label: 'Sync Jobs',    icon: RefreshCw },
  { to: '/settings', label: 'Settings',     icon: Settings },
];

export function Sidebar() {
  const location = useLocation();

  return (
    <aside
      style={{
        width: 240,
        flexShrink: 0,
        background: '#FFFFFF',
        borderRight: '1px solid #E4E8EB',
        display: 'flex',
        flexDirection: 'column',
        height: '100vh',
        position: 'sticky',
        top: 0,
        fontFamily: 'Manrope, sans-serif',
      }}
    >
      {/* Logo */}
      <div
        style={{
          padding: '20px 20px 16px',
          borderBottom: '1px solid #E4E8EB',
          display: 'flex',
          alignItems: 'center',
          gap: 10,
        }}
      >
        <div
          style={{
            width: 32,
            height: 32,
            background: '#3B82F6',
            borderRadius: 8,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Zap size={18} color="#FFFFFF" fill="#FFFFFF" />
        </div>
        <span style={{ fontSize: 17, fontWeight: 700, color: '#1C1D1F', letterSpacing: '-0.02em' }}>
          VideoSync
        </span>
      </div>

      {/* Nav */}
      <nav style={{ flex: 1, padding: '12px 12px', overflowY: 'auto' }}>
        {navItems.map(({ to, label, icon: Icon }) => {
          const isActive = to === '/'
            ? location.pathname === '/'
            : location.pathname.startsWith(to);
          return (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              style={{ textDecoration: 'none' }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                  padding: '9px 12px',
                  borderRadius: 6,
                  marginBottom: 2,
                  fontSize: 14,
                  fontWeight: isActive ? 600 : 500,
                  color: isActive ? '#3B82F6' : '#2D2F31',
                  background: isActive ? '#EBF2FE' : 'transparent',
                  borderLeft: isActive ? '3px solid #3B82F6' : '3px solid transparent',
                  transition: 'background 150ms ease-out, color 150ms ease-out',
                }}
              >
                <Icon size={16} />
                {label}
              </div>
            </NavLink>
          );
        })}
      </nav>

      {/* Footer */}
      <div style={{ padding: '16px 20px', borderTop: '1px solid #E4E8EB' }}>
        <p style={{ fontSize: 11, color: '#9DA3A7', margin: 0 }}>VideoSync v1.0.0</p>
      </div>
    </aside>
  );
}
