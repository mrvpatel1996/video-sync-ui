export type ProviderType = 'vimeo' | 'cloudflare' | 'gumlet' | 's3';
export type SyncStatus = 'pending' | 'uploading' | 'processing' | 'ready' | 'failed';
export type ProviderStatus = 'connected' | 'disconnected' | 'error';
export type UserRole = 'SUPER_ADMIN' | 'ADMIN' | 'OPERATOR' | 'VIEWER';

export interface Provider {
  id: string;
  type: ProviderType;
  name: string;
  accountName: string;
  videoCount: number;
  lastSynced: string | null;
  status: ProviderStatus;
  credentials?: Record<string, string>;
}

export interface Video {
  id: string;
  title: string;
  duration: number; // seconds
  thumbnail: string;
  providerId: string;
  providerType: ProviderType;
  folderId?: string;
  folderName?: string;
  status: SyncStatus;
  createdAt: string;
  size?: number; // bytes
}

export interface Folder {
  id: string;
  name: string;
  parentId: string | null;
  videoCount: number;
  children?: Folder[];
}

export interface VideoGroup {
  id: string;
  title: string;
  primaryVideoId: string;
  primaryThumbnail: string;
  memberCount: number;
  providerCount: number;
  syncStatus: SyncStatus;
  members: Video[];
}

export interface SyncJob {
  id: string;
  sourceProvider: ProviderType;
  sourceVideoTitle: string;
  destinations: ProviderType[];
  status: SyncStatus;
  startedAt: string;
  duration?: number; // seconds
  logs?: string[];
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  lastLogin: string;
  avatarUrl?: string;
}

export interface DashboardStats {
  totalVideos: number;
  providersConnected: number;
  activeSyncs: number;
  totalFolders: number;
}
