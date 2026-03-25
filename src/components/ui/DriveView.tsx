import { useState } from 'react';
import { Folder, Play, ChevronRight, Home } from 'lucide-react';
import { ProviderBadge } from './ProviderBadge';
import type { Video } from '../../lib/types';

export interface DriveFolder {
  id: string;
  name: string;
  parentId: string | null;
  videoCount: number;
  modifiedAt: string;
  children?: DriveFolder[];
}

type DriveItem =
  | { kind: 'folder'; folder: DriveFolder }
  | { kind: 'video'; video: Video };

interface BreadcrumbItem {
  id: string | null;
  name: string;
}

interface DriveViewProps {
  folders: DriveFolder[];
  videos: Video[];
  onVideoClick?: (v: Video) => void;
}

function formatDuration(s: number) {
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const sec = s % 60;
  if (h > 0) return `${h}:${String(m).padStart(2, '0')}:${String(sec).padStart(2, '0')}`;
  return `${m}:${String(sec).padStart(2, '0')}`;
}

function relativeTime(iso: string) {
  const diff = Date.now() - new Date(iso).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  const days = Math.floor(hrs / 24);
  if (days === 1) return 'Yesterday';
  return `${days}d ago`;
}

function getChildFolders(folders: DriveFolder[], parentId: string | null): DriveFolder[] {
  return folders.filter((f) => f.parentId === parentId);
}

function getVideosInFolder(videos: Video[], folderId: string | null): Video[] {
  if (folderId === null) return videos.filter((v) => !v.folderId);
  return videos.filter((v) => v.folderId === folderId);
}

function buildBreadcrumb(folders: DriveFolder[], currentId: string | null): BreadcrumbItem[] {
  const crumbs: BreadcrumbItem[] = [{ id: null, name: 'My Videos' }];
  if (!currentId) return crumbs;

  const chain: DriveFolder[] = [];
  let id: string | null = currentId;
  while (id) {
    const f = folders.find((x) => x.id === id);
    if (!f) break;
    chain.unshift(f);
    id = f.parentId;
  }
  chain.forEach((f) => crumbs.push({ id: f.id, name: f.name }));
  return crumbs;
}

const CHECKBOX_STYLE: React.CSSProperties = {
  width: 16,
  height: 16,
  border: '1px solid #D1D7DC',
  borderRadius: 3,
  cursor: 'pointer',
  flexShrink: 0,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  transition: 'border 150ms ease-out, background 150ms ease-out',
};

function Checkbox({ checked, onChange }: { checked: boolean; onChange: () => void }) {
  return (
    <div
      onClick={(e) => { e.stopPropagation(); onChange(); }}
      style={{
        ...CHECKBOX_STYLE,
        background: checked ? '#3B82F6' : '#fff',
        border: checked ? '1px solid #3B82F6' : '1px solid #D1D7DC',
      }}
    >
      {checked && (
        <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
          <path d="M2 5l2.5 2.5L8 3" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )}
    </div>
  );
}

const COL: React.CSSProperties = {
  fontSize: 11,
  fontWeight: 500,
  color: '#9DA3A7',
  letterSpacing: '0.04em',
  textTransform: 'uppercase',
  padding: '10px 12px',
  userSelect: 'none',
};

export function DriveView({ folders, videos, onVideoClick }: DriveViewProps) {
  const [currentFolderId, setCurrentFolderId] = useState<string | null>(null);
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const breadcrumb = buildBreadcrumb(folders, currentFolderId);

  const childFolders = getChildFolders(folders, currentFolderId);
  const folderVideos = getVideosInFolder(videos, currentFolderId);

  const items: DriveItem[] = [
    ...childFolders.map((f): DriveItem => ({ kind: 'folder', folder: f })),
    ...folderVideos.map((v): DriveItem => ({ kind: 'video', video: v })),
  ];

  const allIds = items.map((i) => (i.kind === 'folder' ? i.folder.id : i.video.id));
  const allSelected = allIds.length > 0 && allIds.every((id) => selectedIds.has(id));

  const toggleAll = () => {
    if (allSelected) {
      setSelectedIds(new Set());
    } else {
      setSelectedIds(new Set(allIds));
    }
  };

  const toggleItem = (id: string) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  const handleRowClick = (item: DriveItem) => {
    if (item.kind === 'folder') {
      setCurrentFolderId(item.folder.id);
      setSelectedIds(new Set());
    } else if (onVideoClick) {
      onVideoClick(item.video);
    }
  };

  return (
    <div style={{ fontFamily: 'Manrope, sans-serif' }}>
      {/* Breadcrumb */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 16, flexWrap: 'wrap' }}>
        {breadcrumb.map((crumb, idx) => (
          <div key={crumb.id ?? 'root'} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            {idx === 0 && <Home size={14} style={{ color: '#9DA3A7' }} />}
            <button
              onClick={() => { setCurrentFolderId(crumb.id); setSelectedIds(new Set()); }}
              style={{
                background: 'none',
                border: 'none',
                padding: '2px 4px',
                cursor: 'pointer',
                fontSize: 13,
                fontFamily: 'Manrope, sans-serif',
                fontWeight: idx === breadcrumb.length - 1 ? 600 : 400,
                color: idx === breadcrumb.length - 1 ? '#1C1D1F' : '#3B82F6',
                borderRadius: 4,
                transition: 'background 150ms ease-out',
              }}
              onMouseEnter={(e) => { if (idx < breadcrumb.length - 1) (e.currentTarget as HTMLElement).style.background = '#EBF2FE'; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = 'none'; }}
            >
              {crumb.name}
            </button>
            {idx < breadcrumb.length - 1 && (
              <ChevronRight size={13} style={{ color: '#D1D7DC' }} />
            )}
          </div>
        ))}
      </div>

      {/* Selection info bar */}
      {selectedIds.size > 0 && (
        <div style={{
          background: '#EBF2FE',
          border: '1px solid #B1CDFB',
          borderRadius: 8,
          padding: '8px 16px',
          marginBottom: 12,
          fontSize: 13,
          color: '#3B82F6',
          fontWeight: 500,
          display: 'flex',
          alignItems: 'center',
          gap: 12,
        }}>
          <span>{selectedIds.size} item{selectedIds.size !== 1 ? 's' : ''} selected</span>
          <button
            onClick={() => setSelectedIds(new Set())}
            style={{ background: 'none', border: 'none', fontSize: 13, color: '#9DA3A7', cursor: 'pointer', fontFamily: 'Manrope, sans-serif' }}
          >
            Clear
          </button>
        </div>
      )}

      {/* Drive Table */}
      <div style={{ border: '1px solid #E4E8EB', borderRadius: 8, overflow: 'hidden' }}>
        {/* Header */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '36px 32px 1fr 120px 140px 180px',
          alignItems: 'center',
          background: '#F7F9FA',
          borderBottom: '1px solid #E4E8EB',
        }}>
          <div style={{ ...COL, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Checkbox checked={allSelected} onChange={toggleAll} />
          </div>
          <div />
          <div style={COL}>Name</div>
          <div style={COL}>Duration</div>
          <div style={COL}>Modified</div>
          <div style={COL}>Providers</div>
        </div>

        {/* Empty state */}
        {items.length === 0 && (
          <div style={{ padding: '48px 24px', textAlign: 'center', color: '#9DA3A7', fontSize: 14 }}>
            <Folder size={40} style={{ color: '#D1D7DC', marginBottom: 12, display: 'block', margin: '0 auto 12px' }} />
            This folder is empty
          </div>
        )}

        {/* Rows */}
        {items.map((item) => {
          const id = item.kind === 'folder' ? item.folder.id : item.video.id;
          const isSelected = selectedIds.has(id);
          const isHovered = hoveredId === id;

          const rowBg = isSelected ? '#F5F9FF' : isHovered ? '#F7F9FA' : '#FFFFFF';
          const borderLeft = isSelected ? '3px solid #3B82F6' : '3px solid transparent';

          return (
            <div
              key={id}
              onClick={() => handleRowClick(item)}
              onMouseEnter={() => setHoveredId(id)}
              onMouseLeave={() => setHoveredId(null)}
              style={{
                display: 'grid',
                gridTemplateColumns: '36px 32px 1fr 120px 140px 180px',
                alignItems: 'center',
                borderBottom: '1px solid #E4E8EB',
                background: rowBg,
                borderLeft,
                cursor: 'pointer',
                transition: 'background 150ms ease-out',
              }}
            >
              {/* Checkbox */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '10px 0' }}>
                <Checkbox checked={isSelected} onChange={() => toggleItem(id)} />
              </div>

              {/* Icon */}
              <div style={{ display: 'flex', alignItems: 'center', paddingLeft: 4 }}>
                {item.kind === 'folder'
                  ? <Folder size={18} style={{ color: '#3B82F6' }} />
                  : <Play size={18} style={{ color: '#54585B' }} />
                }
              </div>

              {/* Name */}
              <div style={{ padding: '10px 12px', minWidth: 0 }}>
                <span style={{
                  fontSize: 13,
                  fontWeight: item.kind === 'folder' ? 600 : 500,
                  color: '#1C1D1F',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  whiteSpace: 'nowrap',
                  display: 'block',
                }}>
                  {item.kind === 'folder' ? item.folder.name : item.video.title}
                </span>
                {item.kind === 'folder' && (
                  <span style={{ fontSize: 11, color: '#9DA3A7' }}>
                    {item.folder.videoCount} video{item.folder.videoCount !== 1 ? 's' : ''}
                  </span>
                )}
              </div>

              {/* Duration / Size */}
              <div style={{ padding: '10px 12px', fontSize: 13, color: '#54585B' }}>
                {item.kind === 'folder'
                  ? '—'
                  : formatDuration(item.video.duration)
                }
              </div>

              {/* Modified */}
              <div style={{ padding: '10px 12px', fontSize: 13, color: '#9DA3A7' }}>
                {item.kind === 'folder'
                  ? relativeTime(item.folder.modifiedAt)
                  : relativeTime(item.video.createdAt)
                }
              </div>

              {/* Provider badges */}
              <div style={{ padding: '10px 12px', display: 'flex', gap: 4, flexWrap: 'wrap' }}>
                {item.kind === 'video'
                  ? <ProviderBadge provider={item.video.providerType} size="sm" />
                  : <span style={{ fontSize: 11, color: '#D1D7DC' }}>—</span>
                }
              </div>
            </div>
          );
        })}
      </div>

      {/* Footer count */}
      <p style={{ fontSize: 12, color: '#9DA3A7', marginTop: 10 }}>
        {childFolders.length} folder{childFolders.length !== 1 ? 's' : ''}, {folderVideos.length} video{folderVideos.length !== 1 ? 's' : ''}
      </p>
    </div>
  );
}
