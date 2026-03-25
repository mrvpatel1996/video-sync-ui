import { useState } from 'react';
import { Plus, ChevronRight, MoreHorizontal, FolderPlus } from 'lucide-react';
import { FolderTree } from '../components/ui/FolderTree';
import { VideoCard } from '../components/ui/VideoCard';
import { Button } from '../components/ui/Button';
import { mockFolders, mockVideos } from '../lib/api';
import type { Folder } from '../lib/types';

function ContextMenu({
  x, y, onClose, onAction,
}: {
  x: number; y: number; onClose: () => void; onAction: (a: string) => void;
}) {
  const items = ['Rename', 'Move', 'Clone', 'Delete'];
  return (
    <>
      <div style={{ position: 'fixed', inset: 0, zIndex: 99 }} onClick={onClose} />
      <div style={{ position: 'fixed', left: x, top: y, background: '#FFFFFF', border: '1px solid #E4E8EB', borderRadius: 8, zIndex: 100, minWidth: 140, padding: '4px 0', fontFamily: 'Manrope, sans-serif' }}>
        {items.map((item) => (
          <button
            key={item}
            onClick={() => { onAction(item); onClose(); }}
            style={{
              display: 'block', width: '100%', textAlign: 'left', padding: '8px 14px', fontSize: 13, color: item === 'Delete' ? '#DC2626' : '#1C1D1F', background: 'none', border: 'none', cursor: 'pointer', fontFamily: 'Manrope, sans-serif', transition: 'background 150ms ease-out',
            }}
            onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = '#F5F9FF'; }}
            onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = 'none'; }}
          >
            {item}
          </button>
        ))}
      </div>
    </>
  );
}

function flattenFolders(folders: Folder[]): Folder[] {
  return folders.reduce<Folder[]>((acc, f) => {
    acc.push(f);
    if (f.children?.length) acc.push(...flattenFolders(f.children));
    return acc;
  }, []);
}

function buildBreadcrumb(folders: Folder[], selectedId: string): Folder[] {
  const flat = flattenFolders(folders);
  const map = Object.fromEntries(flat.map((f) => [f.id, f]));
  const result: Folder[] = [];
  let curr = map[selectedId];
  while (curr) {
    result.unshift(curr);
    curr = curr.parentId ? map[curr.parentId] : null!;
  }
  return result;
}

export default function Folders() {
  const [selectedId, setSelectedId] = useState<string | null>('f2');
  const [contextMenu, setContextMenu] = useState<{ x: number; y: number } | null>(null);
  const [dragOver, setDragOver] = useState(false);

  const allFolders = flattenFolders(mockFolders);
  const selectedFolder = allFolders.find((f) => f.id === selectedId);
  const folderVideos = selectedId ? mockVideos.filter((v) => v.folderId === selectedId) : [];
  const breadcrumb = selectedId ? buildBreadcrumb(mockFolders, selectedId) : [];

  return (
    <div style={{ display: 'flex', gap: 0, height: 'calc(100vh - 120px)', fontFamily: 'Manrope, sans-serif' }}>
      {/* Sidebar */}
      <div style={{ width: 240, flexShrink: 0, borderRight: '1px solid #E4E8EB', padding: '16px 0', display: 'flex', flexDirection: 'column' }}>
        <div style={{ padding: '0 12px 12px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <span style={{ fontSize: 12, fontWeight: 500, color: '#9DA3A7', letterSpacing: '0.04em', textTransform: 'uppercase' }}>Folders</span>
          <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#3B82F6', display: 'flex', padding: 2 }}>
            <FolderPlus size={15} />
          </button>
        </div>
        <div style={{ flex: 1, overflowY: 'auto' }}>
          <FolderTree
            folders={mockFolders}
            selectedId={selectedId}
            onSelect={setSelectedId}
          />
        </div>
      </div>

      {/* Main content */}
      <div style={{ flex: 1, padding: '20px 24px', overflowY: 'auto' }}>
        {/* Breadcrumb */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 20, flexWrap: 'wrap' }}>
          <span style={{ fontSize: 13, color: '#9DA3A7', cursor: 'pointer' }} onClick={() => setSelectedId(null)}>Home</span>
          {breadcrumb.map((f, i) => (
            <span key={f.id} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <ChevronRight size={12} color="#9DA3A7" />
              <span
                style={{ fontSize: 13, color: i === breadcrumb.length - 1 ? '#1C1D1F' : '#9DA3A7', fontWeight: i === breadcrumb.length - 1 ? 600 : 400, cursor: 'pointer' }}
                onClick={() => setSelectedId(f.id)}
              >
                {f.name}
              </span>
            </span>
          ))}
        </div>

        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
          <div>
            <h3 style={{ fontSize: 18, fontWeight: 600, color: '#1C1D1F', margin: '0 0 2px' }}>
              {selectedFolder?.name ?? 'All Folders'}
            </h3>
            <p style={{ fontSize: 13, color: '#9DA3A7', margin: 0 }}>
              {folderVideos.length} video{folderVideos.length !== 1 ? 's' : ''}
            </p>
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <Button variant="secondary" size="sm" onContextMenu={(e) => { e.preventDefault(); setContextMenu({ x: e.clientX, y: e.clientY }); }}>
              <MoreHorizontal size={14} /> More
            </Button>
            <Button variant="primary" size="sm"><Plus size={14} /> New Folder</Button>
          </div>
        </div>

        {/* Drop zone */}
        <div
          onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
          onDragLeave={() => setDragOver(false)}
          onDrop={(e) => { e.preventDefault(); setDragOver(false); }}
          style={{ marginBottom: 20, padding: '10px', borderRadius: 8, border: dragOver ? '2px dashed #3B82F6' : '2px dashed transparent', background: dragOver ? '#EBF2FE' : 'transparent', transition: 'all 150ms ease-out', textAlign: 'center', display: dragOver ? 'block' : 'none' }}
        >
          <p style={{ fontSize: 13, color: '#3B82F6', margin: 0 }}>Drop videos here</p>
        </div>

        {/* Video grid */}
        {folderVideos.length > 0 ? (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: 14 }}>
            {folderVideos.map((v) => (
              <VideoCard key={v.id} video={v} />
            ))}
          </div>
        ) : (
          <div style={{ textAlign: 'center', padding: '60px 0' }}>
            <p style={{ fontSize: 14, color: '#9DA3A7' }}>No videos in this folder</p>
            <Button variant="secondary" size="sm" style={{ marginTop: 12 }}>Add Videos</Button>
          </div>
        )}
      </div>

      {contextMenu && (
        <ContextMenu
          x={contextMenu.x}
          y={contextMenu.y}
          onClose={() => setContextMenu(null)}
          onAction={(a) => console.log('Folder action:', a)}
        />
      )}
    </div>
  );
}
