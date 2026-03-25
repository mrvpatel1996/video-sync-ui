import { useState } from 'react';
import { ChevronRight, Folder, FolderOpen } from 'lucide-react';
import type { Folder as FolderType } from '../../lib/types';

interface FolderTreeProps {
  folders: FolderType[];
  selectedId: string | null;
  onSelect: (id: string) => void;
  depth?: number;
}

function FolderNode({
  folder,
  selectedId,
  onSelect,
  depth,
}: {
  folder: FolderType;
  selectedId: string | null;
  onSelect: (id: string) => void;
  depth: number;
}) {
  const [expanded, setExpanded] = useState(true);
  const hasChildren = folder.children && folder.children.length > 0;
  const isSelected = selectedId === folder.id;

  return (
    <div>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 6,
          padding: '6px 12px',
          paddingLeft: 12 + depth * 20,
          borderRadius: 6,
          cursor: 'pointer',
          background: isSelected ? '#EBF2FE' : 'transparent',
          color: isSelected ? '#3B82F6' : '#1C1D1F',
          fontFamily: 'Manrope, sans-serif',
          fontSize: 14,
          fontWeight: isSelected ? 600 : 500,
          transition: 'background 150ms ease-out',
          userSelect: 'none',
        }}
        onClick={() => onSelect(folder.id)}
        onMouseEnter={(e) => { if (!isSelected) (e.currentTarget as HTMLElement).style.background = '#F7F9FA'; }}
        onMouseLeave={(e) => { if (!isSelected) (e.currentTarget as HTMLElement).style.background = 'transparent'; }}
      >
        {hasChildren ? (
          <span
            onClick={(e) => { e.stopPropagation(); setExpanded(!expanded); }}
            style={{ display: 'flex', color: '#9DA3A7', transition: 'transform 150ms ease-out', transform: expanded ? 'rotate(90deg)' : 'rotate(0deg)' }}
          >
            <ChevronRight size={14} />
          </span>
        ) : (
          <span style={{ width: 14, flexShrink: 0 }} />
        )}
        {expanded && hasChildren ? (
          <FolderOpen size={15} style={{ flexShrink: 0 }} />
        ) : (
          <Folder size={15} style={{ flexShrink: 0 }} />
        )}
        <span style={{ flex: 1, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
          {folder.name}
        </span>
        <span style={{ fontSize: 11, color: '#9DA3A7', fontWeight: 400 }}>{folder.videoCount}</span>
      </div>
      {expanded && hasChildren && (
        <FolderTree
          folders={folder.children!}
          selectedId={selectedId}
          onSelect={onSelect}
          depth={depth + 1}
        />
      )}
    </div>
  );
}

export function FolderTree({ folders, selectedId, onSelect, depth = 0 }: FolderTreeProps) {
  return (
    <div>
      {folders.map((folder) => (
        <FolderNode
          key={folder.id}
          folder={folder}
          selectedId={selectedId}
          onSelect={onSelect}
          depth={depth}
        />
      ))}
    </div>
  );
}
