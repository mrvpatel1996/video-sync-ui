import { useState } from 'react';
import { Plus, Filter, ChevronDown, ChevronUp, Terminal } from 'lucide-react';
import { Card } from '../components/ui/Card';
import { StatusBadge } from '../components/ui/Badge';
import { ProviderBadge } from '../components/ui/ProviderBadge';
import { Button } from '../components/ui/Button';
import { SlidePanel } from '../components/ui/SlidePanel';
import { mockSyncJobs, mockVideos, mockProviders } from '../lib/api';
import type { SyncStatus, ProviderType } from '../lib/types';

function formatDuration(s?: number) {
  if (!s) return '—';
  if (s < 60) return `${s}s`;
  return `${Math.floor(s / 60)}m ${s % 60}s`;
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleString('en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
}

function NewSyncPanel({ onClose }: { onClose: () => void }) {
  const [step, setStep] = useState(1);
  const [sourceProvider, setSourceProvider] = useState<ProviderType | ''>('');
  const [selectedVideo, setSelectedVideo] = useState('');
  const [dests, setDests] = useState<ProviderType[]>([]);

  const sourceVideos = mockVideos.filter((v) => sourceProvider && v.providerType === sourceProvider);
  const destOptions = (['vimeo', 'cloudflare', 's3', 'gumlet'] as ProviderType[]).filter((p) => p !== sourceProvider);

  const selectStyle: React.CSSProperties = {
    width: '100%',
    height: 42,
    border: '1px solid #E4E8EB',
    borderRadius: 8,
    padding: '0 12px',
    fontSize: 14,
    fontFamily: 'Manrope, sans-serif',
    color: '#1C1D1F',
    background: '#FFFFFF',
    outline: 'none',
    marginBottom: 16,
    boxSizing: 'border-box',
  };

  return (
    <SlidePanel open={true} onClose={onClose} title="New Sync Job">
      <div style={{ marginBottom: 24 }}>
        <div style={{ display: 'flex', gap: 0, marginBottom: 24 }}>
          {[1, 2, 3].map((s) => (
            <div key={s} style={{ flex: 1, height: 4, background: s <= step ? '#3B82F6' : '#E4E8EB', borderRadius: s === 1 ? '4px 0 0 4px' : s === 3 ? '0 4px 4px 0' : 0, transition: 'background 150ms ease-out' }} />
          ))}
        </div>

        {step === 1 && (
          <div>
            <h4 style={{ fontSize: 14, fontWeight: 600, color: '#1C1D1F', marginBottom: 16 }}>1. Select Source Provider</h4>
            <select value={sourceProvider} onChange={(e) => { setSourceProvider(e.target.value as ProviderType); setSelectedVideo(''); }} style={selectStyle}>
              <option value="">Choose provider...</option>
              {mockProviders.filter(p => p.status === 'connected').map(p => (
                <option key={p.id} value={p.type}>{p.name}</option>
              ))}
            </select>
            <Button variant="primary" size="sm" disabled={!sourceProvider} onClick={() => setStep(2)}>Next →</Button>
          </div>
        )}

        {step === 2 && (
          <div>
            <h4 style={{ fontSize: 14, fontWeight: 600, color: '#1C1D1F', marginBottom: 16 }}>2. Select Video</h4>
            <select value={selectedVideo} onChange={(e) => setSelectedVideo(e.target.value)} style={selectStyle}>
              <option value="">Choose video...</option>
              {sourceVideos.map(v => (
                <option key={v.id} value={v.id}>{v.title}</option>
              ))}
            </select>
            <div style={{ display: 'flex', gap: 8 }}>
              <Button variant="secondary" size="sm" onClick={() => setStep(1)}>← Back</Button>
              <Button variant="primary" size="sm" disabled={!selectedVideo} onClick={() => setStep(3)}>Next →</Button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div>
            <h4 style={{ fontSize: 14, fontWeight: 600, color: '#1C1D1F', marginBottom: 16 }}>3. Select Destinations</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 20 }}>
              {destOptions.map((p) => (
                <label key={p} style={{ display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer', padding: '10px 12px', border: '1px solid #E4E8EB', borderRadius: 8, transition: 'border-color 150ms ease-out' }}>
                  <input
                    type="checkbox"
                    checked={dests.includes(p)}
                    onChange={(e) => {
                      if (e.target.checked) setDests([...dests, p]);
                      else setDests(dests.filter((d) => d !== p));
                    }}
                    style={{ accentColor: '#3B82F6', width: 16, height: 16 }}
                  />
                  <ProviderBadge provider={p} size="md" />
                </label>
              ))}
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              <Button variant="secondary" size="sm" onClick={() => setStep(2)}>← Back</Button>
              <Button variant="primary" size="sm" disabled={dests.length === 0} onClick={onClose}>Start Sync</Button>
            </div>
          </div>
        )}
      </div>
    </SlidePanel>
  );
}

export default function SyncJobs() {
  const [statusFilter, setStatusFilter] = useState<SyncStatus | 'all'>('all');
  const [providerFilter, setProviderFilter] = useState<ProviderType | 'all'>('all');
  const [expandedJob, setExpandedJob] = useState<string | null>(null);
  const [showNewSync, setShowNewSync] = useState(false);

  const filtered = mockSyncJobs.filter((j) => {
    const matchStatus = statusFilter === 'all' || j.status === statusFilter;
    const matchProvider = providerFilter === 'all' || j.sourceProvider === providerFilter || j.destinations.includes(providerFilter as ProviderType);
    return matchStatus && matchProvider;
  });

  const selectStyle: React.CSSProperties = {
    height: 36,
    border: '1px solid #E4E8EB',
    borderRadius: 8,
    padding: '0 10px',
    fontSize: 13,
    fontFamily: 'Manrope, sans-serif',
    color: '#1C1D1F',
    background: '#FFFFFF',
    outline: 'none',
    cursor: 'pointer',
  };

  return (
    <div style={{ fontFamily: 'Manrope, sans-serif' }}>
      {/* Toolbar */}
      <div style={{ display: 'flex', gap: 12, marginBottom: 20, alignItems: 'center', flexWrap: 'wrap' }}>
        <Filter size={15} color="#9DA3A7" />
        <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value as any)} style={selectStyle}>
          <option value="all">All Statuses</option>
          <option value="pending">Pending</option>
          <option value="uploading">Uploading</option>
          <option value="processing">Processing</option>
          <option value="ready">Ready</option>
          <option value="failed">Failed</option>
        </select>
        <select value={providerFilter} onChange={(e) => setProviderFilter(e.target.value as any)} style={selectStyle}>
          <option value="all">All Providers</option>
          <option value="vimeo">Vimeo</option>
          <option value="cloudflare">Cloudflare</option>
          <option value="s3">S3</option>
          <option value="gumlet">Gumlet</option>
        </select>
        <span style={{ fontSize: 13, color: '#9DA3A7', marginLeft: 'auto' }}>{filtered.length} jobs</span>
        <Button variant="primary" size="sm" onClick={() => setShowNewSync(true)}>
          <Plus size={14} /> New Sync
        </Button>
      </div>

      {/* Table */}
      <Card>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontFamily: 'Manrope, sans-serif' }}>
          <thead>
            <tr style={{ background: '#F5F9FF', borderBottom: '1px solid #E4E8EB' }}>
              {['Job ID', 'Video', 'Source', 'Destinations', 'Status', 'Started', 'Duration'].map((h) => (
                <th key={h} style={{ padding: '10px 16px', textAlign: 'left', fontSize: 11, fontWeight: 500, color: '#9DA3A7', letterSpacing: '0.04em', textTransform: 'uppercase', whiteSpace: 'nowrap' }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map((job) => {
              const isExpanded = expandedJob === job.id;
              return (
                <>
                  <tr
                    key={job.id}
                    onClick={() => setExpandedJob(isExpanded ? null : job.id)}
                    style={{ borderBottom: '1px solid #E4E8EB', cursor: 'pointer', background: isExpanded ? '#F5F9FF' : 'transparent', transition: 'background 150ms ease-out' }}
                    onMouseEnter={(e) => { if (!isExpanded) (e.currentTarget as HTMLElement).style.background = '#F7F9FA'; }}
                    onMouseLeave={(e) => { if (!isExpanded) (e.currentTarget as HTMLElement).style.background = 'transparent'; }}
                  >
                    <td style={{ padding: '12px 16px', fontSize: 12, color: '#54585B', fontFamily: 'monospace', whiteSpace: 'nowrap' }}>
                      <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                        {isExpanded ? <ChevronUp size={13} color="#9DA3A7" /> : <ChevronDown size={13} color="#9DA3A7" />}
                        {job.id}
                      </span>
                    </td>
                    <td style={{ padding: '12px 16px', fontSize: 13, color: '#1C1D1F', maxWidth: 200 }}>
                      <span style={{ display: 'block', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{job.sourceVideoTitle}</span>
                    </td>
                    <td style={{ padding: '12px 16px' }}><ProviderBadge provider={job.sourceProvider} /></td>
                    <td style={{ padding: '12px 16px' }}>
                      <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
                        {job.destinations.map((d) => <ProviderBadge key={d} provider={d} />)}
                      </div>
                    </td>
                    <td style={{ padding: '12px 16px' }}><StatusBadge status={job.status} /></td>
                    <td style={{ padding: '12px 16px', fontSize: 12, color: '#54585B', whiteSpace: 'nowrap' }}>{formatDate(job.startedAt)}</td>
                    <td style={{ padding: '12px 16px', fontSize: 12, color: '#54585B' }}>{formatDuration(job.duration)}</td>
                  </tr>
                  {isExpanded && (
                    <tr key={`${job.id}-log`} style={{ background: '#F5F9FF' }}>
                      <td colSpan={7} style={{ padding: '0 16px 16px' }}>
                        <div style={{ background: '#181830', borderRadius: 8, padding: '14px 16px', marginTop: 8 }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
                            <Terminal size={13} color="#9DA3A7" />
                            <span style={{ fontSize: 11, color: '#9DA3A7', letterSpacing: '0.04em', textTransform: 'uppercase' }}>Job Log</span>
                          </div>
                          {(job.logs || []).map((log, i) => (
                            <p key={i} style={{ fontSize: 12, color: '#B1CDFB', margin: '0 0 4px', fontFamily: 'monospace' }}>
                              <span style={{ color: '#54585B', marginRight: 8 }}>{'>'}</span>{log}
                            </p>
                          ))}
                        </div>
                      </td>
                    </tr>
                  )}
                </>
              );
            })}
          </tbody>
        </table>
      </Card>

      {showNewSync && <NewSyncPanel onClose={() => setShowNewSync(false)} />}
    </div>
  );
}
