import { Folder } from 'lucide-react';
import type { Video } from '../../lib/types';
import { ProviderBadge } from './ProviderBadge';
import { Card } from './Card';

interface VideoCardProps {
  video: Video;
  onClick?: () => void;
}

function formatDuration(seconds: number): string {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = seconds % 60;
  if (h > 0) return `${h}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  return `${m}:${String(s).padStart(2, '0')}`;
}

export function VideoCard({ video, onClick }: VideoCardProps) {
  return (
    <Card onClick={onClick} style={{ overflow: 'hidden' }}>
      {/* Thumbnail */}
      <div style={{ position: 'relative', aspectRatio: '16/9', overflow: 'hidden' }}>
        <img
          src={video.thumbnail}
          alt={video.title}
          style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
        />
        {/* Duration badge */}
        <span
          style={{
            position: 'absolute',
            bottom: 8,
            right: 8,
            background: 'rgba(24,24,48,0.85)',
            color: '#FFFFFF',
            fontSize: 11,
            fontWeight: 600,
            padding: '2px 7px',
            borderRadius: 4,
            fontFamily: 'Manrope, sans-serif',
          }}
        >
          {formatDuration(video.duration)}
        </span>
      </div>
      {/* Body */}
      <div style={{ padding: '12px 14px 14px' }}>
        <p
          style={{
            fontSize: 14,
            fontWeight: 600,
            color: '#1C1D1F',
            lineHeight: '20px',
            margin: '0 0 8px',
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
            fontFamily: 'Manrope, sans-serif',
          }}
        >
          {video.title}
        </p>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
          <ProviderBadge provider={video.providerType} />
          {video.folderName && (
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 4,
                fontSize: 11,
                fontWeight: 500,
                color: '#54585B',
                background: '#F7F9FA',
                padding: '2px 8px',
                borderRadius: 20,
                fontFamily: 'Manrope, sans-serif',
              }}
            >
              <Folder size={10} />
              {video.folderName}
            </span>
          )}
        </div>
      </div>
    </Card>
  );
}
