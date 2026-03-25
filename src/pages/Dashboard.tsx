import { Video, Cloud, RefreshCw, FolderOpen, Plus, Play } from 'lucide-react';
import { Card } from '../components/ui/Card';
import { StatusBadge } from '../components/ui/Badge';
import { ProviderBadge } from '../components/ui/ProviderBadge';
import { Button } from '../components/ui/Button';
import {
  mockSyncJobs,
  mockProviders,
  mockDashboardStats,
} from '../lib/api';

function StatCard({
  label,
  value,
  icon,
  color = '#3B82F6',
}: {
  label: string;
  value: number | string;
  icon: React.ReactNode;
  color?: string;
}) {
  return (
    <Card style={{ padding: '20px 24px' }}>
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
        <div>
          <p style={{ fontSize: 12, fontWeight: 500, color: '#9DA3A7', letterSpacing: '0.04em', textTransform: 'uppercase', marginBottom: 8 }}>
            {label}
          </p>
          <p style={{ fontSize: 32, fontWeight: 700, color: '#1C1D1F', margin: 0 }}>{value}</p>
        </div>
        <div
          style={{
            width: 40,
            height: 40,
            borderRadius: 10,
            background: '#EBF2FE',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color,
          }}
        >
          {icon}
        </div>
      </div>
    </Card>
  );
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleString('en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
}

export default function Dashboard() {
  const stats = mockDashboardStats;
  const providers = mockProviders;
  const jobs = mockSyncJobs;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 28, fontFamily: 'Manrope, sans-serif' }}>
      {/* Quick Actions */}
      <div style={{ display: 'flex', gap: 12 }}>
        <Button variant="primary" size="sm" style={{ gap: 6 }}>
          <Plus size={15} /> Add Provider
        </Button>
        <Button variant="secondary" size="sm" style={{ gap: 6 }}>
          <Play size={15} /> Start Sync
        </Button>
        <Button variant="secondary" size="sm" style={{ gap: 6 }}>
          <FolderOpen size={15} /> Create Folder
        </Button>
      </div>

      {/* Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16 }}>
        <StatCard label="Total Videos" value={stats.totalVideos} icon={<Video size={20} />} />
        <StatCard label="Providers Connected" value={stats.providersConnected} icon={<Cloud size={20} />} />
        <StatCard label="Active Syncs" value={stats.activeSyncs} icon={<RefreshCw size={20} />} />
        <StatCard label="Folders" value={stats.totalFolders} icon={<FolderOpen size={20} />} />
      </div>

      {/* Provider Health */}
      <div>
        <h3 style={{ fontSize: 16, fontWeight: 600, color: '#1C1D1F', marginBottom: 14 }}>Provider Health</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12 }}>
          {providers.map((p) => (
            <Card key={p.id} style={{ padding: '16px 18px' }} error={p.status === 'error'}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}>
                <ProviderBadge provider={p.type} size="md" />
                <StatusBadge status={p.status} />
              </div>
              <p style={{ fontSize: 13, color: '#54585B', margin: 0 }}>{p.accountName}</p>
              {p.lastSynced ? (
                <p style={{ fontSize: 11, color: '#9DA3A7', margin: '4px 0 0' }}>
                  Last synced {formatDate(p.lastSynced)}
                </p>
              ) : (
                <p style={{ fontSize: 11, color: '#9DA3A7', margin: '4px 0 0' }}>Never synced</p>
              )}
            </Card>
          ))}
        </div>
      </div>

      {/* Recent Sync Jobs */}
      <div>
        <h3 style={{ fontSize: 16, fontWeight: 600, color: '#1C1D1F', marginBottom: 14 }}>Recent Sync Jobs</h3>
        <Card>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontFamily: 'Manrope, sans-serif' }}>
            <thead>
              <tr style={{ background: '#F5F9FF', borderBottom: '1px solid #E4E8EB' }}>
                {['Job ID', 'Video', 'Source', 'Destinations', 'Status', 'Started'].map((h) => (
                  <th key={h} style={{ padding: '10px 16px', textAlign: 'left', fontSize: 11, fontWeight: 500, color: '#9DA3A7', letterSpacing: '0.04em', textTransform: 'uppercase', whiteSpace: 'nowrap' }}>
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {jobs.slice(0, 6).map((job) => (
                <tr
                  key={job.id}
                  style={{ borderBottom: '1px solid #E4E8EB', transition: 'background 150ms ease-out' }}
                  onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = '#F7F9FA'; }}
                  onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = 'transparent'; }}
                >
                  <td style={{ padding: '11px 16px', fontSize: 13, color: '#54585B', fontFamily: 'monospace' }}>
                    {job.id}
                  </td>
                  <td style={{ padding: '11px 16px', fontSize: 13, color: '#1C1D1F', maxWidth: 220 }}>
                    <span style={{ display: 'block', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      {job.sourceVideoTitle}
                    </span>
                  </td>
                  <td style={{ padding: '11px 16px' }}>
                    <ProviderBadge provider={job.sourceProvider} />
                  </td>
                  <td style={{ padding: '11px 16px' }}>
                    <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
                      {job.destinations.map((d) => <ProviderBadge key={d} provider={d} />)}
                    </div>
                  </td>
                  <td style={{ padding: '11px 16px' }}>
                    <StatusBadge status={job.status} />
                  </td>
                  <td style={{ padding: '11px 16px', fontSize: 13, color: '#54585B', whiteSpace: 'nowrap' }}>
                    {formatDate(job.startedAt)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      </div>
    </div>
  );
}
