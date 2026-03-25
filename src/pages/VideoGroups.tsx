import { useState } from 'react';
import { Sparkles, RefreshCw, ChevronRight, X } from 'lucide-react';
import { Card } from '../components/ui/Card';
import { StatusBadge } from '../components/ui/Badge';
import { ProviderBadge } from '../components/ui/ProviderBadge';
import { Button } from '../components/ui/Button';
import { SlidePanel } from '../components/ui/SlidePanel';
import { mockVideoGroups } from '../lib/api';
import type { VideoGroup } from '../lib/types';

function SyncProgress({ onDone: _onDone }: { onDone: () => void }) {
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);

  const start = () => {
    setProgress(0);
    setDone(false);
    const iv = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) { clearInterval(iv); setDone(true); return 100; }
        return p + 10;
      });
    }, 200);
  };

  return (
    <div style={{ marginTop: 16 }}>
      {!done && progress === 0 && (
        <Button variant="primary" size="sm" onClick={start}>
          <RefreshCw size={14} /> Sync Metadata
        </Button>
      )}
      {progress > 0 && !done && (
        <div>
          <p style={{ fontSize: 13, color: '#54585B', marginBottom: 8 }}>Syncing metadata... {progress}%</p>
          <div style={{ height: 6, background: '#E4E8EB', borderRadius: 3 }}>
            <div style={{ height: '100%', width: `${progress}%`, background: '#3B82F6', borderRadius: 3, transition: 'width 200ms ease-out' }} />
          </div>
        </div>
      )}
      {done && (
        <p style={{ fontSize: 13, color: '#059669', fontWeight: 600 }}>✓ Metadata synced successfully</p>
      )}
    </div>
  );
}

function GroupDetailPanel({ group, onClose }: { group: VideoGroup; onClose: () => void }) {
  return (
    <SlidePanel open={true} onClose={onClose} title={group.title} width={520}>
      <div style={{ marginBottom: 20 }}>
        <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
          <StatusBadge status={group.syncStatus} />
          <span style={{ fontSize: 13, color: '#9DA3A7' }}>{group.memberCount} videos · {group.providerCount} providers</span>
        </div>
        <h4 style={{ fontSize: 13, fontWeight: 600, color: '#1C1D1F', marginBottom: 12, textTransform: 'uppercase', letterSpacing: '0.04em' }}>Provider Copies</h4>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {group.members.map((v) => (
            <Card key={v.id} style={{ padding: '12px 14px' }}>
              <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                <img src={v.thumbnail} alt="" style={{ width: 72, height: 40, objectFit: 'cover', borderRadius: 4, flexShrink: 0 }} />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <p style={{ fontSize: 13, fontWeight: 600, color: '#1C1D1F', margin: '0 0 6px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{v.title}</p>
                  <div style={{ display: 'flex', gap: 6 }}>
                    <ProviderBadge provider={v.providerType} />
                    <StatusBadge status={v.status} />
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
      <SyncProgress onDone={() => {}} />
    </SlidePanel>
  );
}

export default function VideoGroups() {
  const [selectedGroup, setSelectedGroup] = useState<VideoGroup | null>(null);
  const [suggestionsDismissed, setSuggestionsDismissed] = useState(false);

  return (
    <div style={{ fontFamily: 'Manrope, sans-serif' }}>
      {/* Suggestions Banner */}
      {!suggestionsDismissed && (
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: '#EBF2FE', border: '1px solid #B1CDFB', borderRadius: 8, padding: '12px 18px', marginBottom: 24 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <Sparkles size={16} color="#3B82F6" />
            <span style={{ fontSize: 14, color: '#3B82F6', fontWeight: 600 }}>3 potential group matches found</span>
            <span style={{ fontSize: 13, color: '#54585B' }}>— Videos that may belong to the same group</span>
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <Button variant="primary" size="sm">Review Suggestions</Button>
            <button onClick={() => setSuggestionsDismissed(true)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#9DA3A7', display: 'flex', padding: 4 }}>
              <X size={16} />
            </button>
          </div>
        </div>
      )}

      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
        <p style={{ fontSize: 14, color: '#54585B', margin: 0 }}>{mockVideoGroups.length} groups</p>
        <Button variant="primary" size="sm">+ New Group</Button>
      </div>

      {/* Groups list */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {mockVideoGroups.map((group) => (
          <Card
            key={group.id}
            onClick={() => setSelectedGroup(group)}
            style={{ padding: '18px 20px' }}
          >
            <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
              <img
                src={group.primaryThumbnail}
                alt={group.title}
                style={{ width: 96, height: 54, objectFit: 'cover', borderRadius: 6, flexShrink: 0 }}
              />
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 6 }}>
                  <h4 style={{ fontSize: 15, fontWeight: 600, color: '#1C1D1F', margin: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {group.title}
                  </h4>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <StatusBadge status={group.syncStatus} />
                    <ChevronRight size={16} color="#9DA3A7" />
                  </div>
                </div>
                <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                  <span style={{ fontSize: 12, color: '#9DA3A7' }}>
                    <strong style={{ color: '#54585B' }}>{group.memberCount}</strong> videos
                  </span>
                  <span style={{ fontSize: 12, color: '#9DA3A7' }}>
                    <strong style={{ color: '#54585B' }}>{group.providerCount}</strong> providers
                  </span>
                </div>
                <div style={{ display: 'flex', gap: 6, marginTop: 8 }}>
                  {group.members.slice(0, 3).map((m) => (
                    <ProviderBadge key={m.id} provider={m.providerType} />
                  ))}
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {selectedGroup && (
        <GroupDetailPanel group={selectedGroup} onClose={() => setSelectedGroup(null)} />
      )}
    </div>
  );
}
