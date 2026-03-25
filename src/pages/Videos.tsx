import { useState } from 'react';
import { Search, Grid, List, Plus, Users, FolderOpen } from 'lucide-react';
import { VideoCard } from '../components/ui/VideoCard';
import { StatusBadge } from '../components/ui/Badge';
import { ProviderBadge } from '../components/ui/ProviderBadge';
import { Button } from '../components/ui/Button';
import { SlidePanel } from '../components/ui/SlidePanel';
import { Card } from '../components/ui/Card';
import { DriveView } from '../components/ui/DriveView';
import { mockVideos, mockDriveFolders } from '../lib/api';
import type { Video, ProviderType, SyncStatus } from '../lib/types';

function formatDuration(s: number) {
  const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), sec = s % 60;
  if (h > 0) return `${h}:${String(m).padStart(2,'0')}:${String(sec).padStart(2,'0')}`;
  return `${m}:${String(sec).padStart(2,'0')}`;
}

function formatBytes(b?: number) {
  if (!b) return '—';
  if (b >= 1e9) return `${(b / 1e9).toFixed(1)} GB`;
  return `${(b / 1e6).toFixed(0)} MB`;
}

function VideoDetailPanel({ video, onClose }: { video: Video; onClose: () => void }) {
  return (
    <SlidePanel open={true} onClose={onClose} title="Video Details">
      <img src={video.thumbnail} alt={video.title} style={{ width: '100%', aspectRatio: '16/9', objectFit: 'cover', borderRadius: 8, marginBottom: 16 }} />
      <h4 style={{ fontSize: 16, fontWeight: 600, color: '#1C1D1F', marginBottom: 8 }}>{video.title}</h4>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 20 }}>
        <ProviderBadge provider={video.providerType} size="md" />
        <StatusBadge status={video.status} />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 20 }}>
        {[
          { label: 'Duration', value: formatDuration(video.duration) },
          { label: 'Size', value: formatBytes(video.size) },
          { label: 'Folder', value: video.folderName || '—' },
          { label: 'Added', value: new Date(video.createdAt).toLocaleDateString() },
        ].map(({ label, value }) => (
          <div key={label} style={{ background: '#F5F9FF', borderRadius: 8, padding: '10px 14px' }}>
            <p style={{ fontSize: 11, color: '#9DA3A7', margin: '0 0 4px', letterSpacing: '0.04em', textTransform: 'uppercase' }}>{label}</p>
            <p style={{ fontSize: 14, fontWeight: 600, color: '#1C1D1F', margin: 0 }}>{value}</p>
          </div>
        ))}
      </div>

      <h4 style={{ fontSize: 13, fontWeight: 600, color: '#1C1D1F', marginBottom: 10, letterSpacing: '0.04em', textTransform: 'uppercase' }}>Provider Copies</h4>
      <Card style={{ padding: '12px 14px', marginBottom: 16 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <ProviderBadge provider={video.providerType} size="md" />
          <StatusBadge status={video.status} />
        </div>
      </Card>

      <div style={{ display: 'flex', gap: 10 }}>
        <Button variant="secondary" size="sm">Add to Folder</Button>
        <Button variant="secondary" size="sm">Create Group</Button>
      </div>
    </SlidePanel>
  );
}

export default function Videos() {
  const [search, setSearch] = useState('');
  const [providerFilter, setProviderFilter] = useState<ProviderType | 'all'>('all');
  const [statusFilter, setStatusFilter] = useState<SyncStatus | 'all'>('all');
  const [viewMode, setViewMode] = useState<'grid' | 'list' | 'drive'>('grid');
  const [selectedVideo, setSelectedVideo] = useState<Video | null>(null);

  const filtered = mockVideos.filter((v) => {
    const matchSearch = v.title.toLowerCase().includes(search.toLowerCase());
    const matchProvider = providerFilter === 'all' || v.providerType === providerFilter;
    const matchStatus = statusFilter === 'all' || v.status === statusFilter;
    return matchSearch && matchProvider && matchStatus;
  });

  const selectStyle: React.CSSProperties = {
    height: 38,
    border: '1px solid #E4E8EB',
    borderRadius: 8,
    padding: '0 10px',
    fontSize: 13,
    fontFamily: 'Manrope, sans-serif',
    color: '#1C1D1F',
    background: '#FFFFFF',
    cursor: 'pointer',
    outline: 'none',
  };

  return (
    <div style={{ fontFamily: 'Manrope, sans-serif' }}>
      {/* Toolbar */}
      <div style={{ display: 'flex', gap: 12, marginBottom: 24, alignItems: 'center', flexWrap: 'wrap' }}>
        {/* Search */}
        <div style={{ position: 'relative', flex: 1, minWidth: 220 }}>
          <Search size={15} style={{ position: 'absolute', left: 11, top: '50%', transform: 'translateY(-50%)', color: '#9DA3A7' }} />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search videos..."
            style={{ width: '100%', height: 38, border: '1px solid #E4E8EB', borderRadius: 8, paddingLeft: 34, paddingRight: 12, fontSize: 13, fontFamily: 'Manrope, sans-serif', outline: 'none', boxSizing: 'border-box' }}
          />
        </div>
        {/* Provider filter */}
        <select value={providerFilter} onChange={(e) => setProviderFilter(e.target.value as any)} style={selectStyle}>
          <option value="all">All Providers</option>
          <option value="vimeo">Vimeo</option>
          <option value="cloudflare">Cloudflare</option>
          <option value="s3">S3</option>
          <option value="gumlet">Gumlet</option>
        </select>
        {/* Status filter */}
        <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value as any)} style={selectStyle}>
          <option value="all">All Statuses</option>
          <option value="ready">Ready</option>
          <option value="processing">Processing</option>
          <option value="uploading">Uploading</option>
          <option value="pending">Pending</option>
          <option value="failed">Failed</option>
        </select>
        {/* View toggle */}
        <div style={{ display: 'flex', border: '1px solid #E4E8EB', borderRadius: 8, overflow: 'hidden' }}>
          {([
            { mode: 'grid', icon: <Grid size={15} />, title: 'Grid' },
            { mode: 'list', icon: <List size={15} />, title: 'List' },
            { mode: 'drive', icon: <FolderOpen size={15} />, title: 'Drive' },
          ] as const).map(({ mode, icon, title }) => (
            <button
              key={mode}
              onClick={() => setViewMode(mode)}
              title={title}
              style={{
                width: 38,
                height: 38,
                border: 'none',
                background: viewMode === mode ? '#EBF2FE' : 'transparent',
                color: viewMode === mode ? '#3B82F6' : '#9DA3A7',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transition: 'background 150ms ease-out',
              }}
            >
              {icon}
            </button>
          ))}
        </div>
        <Button variant="primary" size="sm"><Plus size={14} /> Add Video</Button>
        <Button variant="secondary" size="sm"><Users size={14} /> Create Group</Button>
      </div>

      {/* Count — hidden in drive mode */}
      {viewMode !== 'drive' && (
        <p style={{ fontSize: 13, color: '#9DA3A7', marginBottom: 16 }}>
          {filtered.length} video{filtered.length !== 1 ? 's' : ''} found
        </p>
      )}

      {/* Grid / List views */}
      {viewMode !== 'drive' && viewMode === 'grid' ? (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: 16 }}>
          {filtered.map((v) => (
            <VideoCard key={v.id} video={v} onClick={() => setSelectedVideo(v)} />
          ))}
        </div>
      ) : (
        /* List view */
        <Card>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontFamily: 'Manrope, sans-serif' }}>
            <thead>
              <tr style={{ background: '#F5F9FF', borderBottom: '1px solid #E4E8EB' }}>
                {['Video', 'Provider', 'Duration', 'Folder', 'Status', 'Added'].map((h) => (
                  <th key={h} style={{ padding: '10px 16px', textAlign: 'left', fontSize: 11, fontWeight: 500, color: '#9DA3A7', letterSpacing: '0.04em', textTransform: 'uppercase', whiteSpace: 'nowrap' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((v) => (
                <tr key={v.id} style={{ borderBottom: '1px solid #E4E8EB', cursor: 'pointer', transition: 'background 150ms ease-out' }}
                  onClick={() => setSelectedVideo(v)}
                  onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = '#F7F9FA'; }}
                  onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = 'transparent'; }}>
                  <td style={{ padding: '11px 16px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <img src={v.thumbnail} alt="" style={{ width: 56, height: 32, objectFit: 'cover', borderRadius: 4 }} />
                      <span style={{ fontSize: 13, fontWeight: 500, color: '#1C1D1F', maxWidth: 200, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', display: 'block' }}>{v.title}</span>
                    </div>
                  </td>
                  <td style={{ padding: '11px 16px' }}><ProviderBadge provider={v.providerType} /></td>
                  <td style={{ padding: '11px 16px', fontSize: 13, color: '#54585B' }}>{formatDuration(v.duration)}</td>
                  <td style={{ padding: '11px 16px', fontSize: 13, color: '#54585B' }}>{v.folderName || '—'}</td>
                  <td style={{ padding: '11px 16px' }}><StatusBadge status={v.status} /></td>
                  <td style={{ padding: '11px 16px', fontSize: 13, color: '#9DA3A7', whiteSpace: 'nowrap' }}>{new Date(v.createdAt).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      )}

      {/* Drive view */}
      {viewMode === 'drive' && (
        <DriveView
          folders={mockDriveFolders}
          videos={mockVideos}
          onVideoClick={(v) => setSelectedVideo(v)}
        />
      )}

      {selectedVideo && (
        <VideoDetailPanel video={selectedVideo} onClose={() => setSelectedVideo(null)} />
      )}
    </div>
  );
}
