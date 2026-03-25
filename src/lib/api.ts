import type {
  Provider,
  Video,
  Folder,
  VideoGroup,
  SyncJob,
  User,
  DashboardStats,
} from './types';

// ── Mock Data ─────────────────────────────────────────────────────────────────

export const mockProviders: Provider[] = [
  {
    id: 'p1',
    type: 'vimeo',
    name: 'Vimeo',
    accountName: 'codebasics_main',
    videoCount: 48,
    lastSynced: '2024-03-20T10:30:00Z',
    status: 'connected',
  },
  {
    id: 'p2',
    type: 'cloudflare',
    name: 'Cloudflare Stream',
    accountName: 'cb-stream-prod',
    videoCount: 35,
    lastSynced: '2024-03-20T09:15:00Z',
    status: 'connected',
  },
  {
    id: 'p3',
    type: 's3',
    name: 'AWS S3',
    accountName: 'codebasics-videos-bucket',
    videoCount: 120,
    lastSynced: '2024-03-19T18:00:00Z',
    status: 'connected',
  },
  {
    id: 'p4',
    type: 'gumlet',
    name: 'Gumlet',
    accountName: 'cb-gumlet',
    videoCount: 0,
    lastSynced: null,
    status: 'disconnected',
  },
];

export const mockVideos: Video[] = [
  {
    id: 'v1',
    title: 'Python for Beginners - Complete Course',
    duration: 14400,
    thumbnail: 'https://images.unsplash.com/photo-1526379095098-d400fd0bf935?w=400&q=80',
    providerId: 'p1',
    providerType: 'vimeo',
    folderId: 'f2',
    folderName: 'Python',
    status: 'ready',
    createdAt: '2024-01-15T09:00:00Z',
    size: 2_400_000_000,
  },
  {
    id: 'v2',
    title: 'SQL Masterclass: Advanced Queries',
    duration: 7200,
    thumbnail: 'https://images.unsplash.com/photo-1544383835-bda2bc66a55d?w=400&q=80',
    providerId: 'p2',
    providerType: 'cloudflare',
    folderId: 'f3',
    folderName: 'SQL',
    status: 'ready',
    createdAt: '2024-01-20T10:00:00Z',
    size: 1_200_000_000,
  },
  {
    id: 'v3',
    title: 'Machine Learning Fundamentals',
    duration: 18000,
    thumbnail: 'https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=400&q=80',
    providerId: 'p1',
    providerType: 'vimeo',
    folderId: 'f4',
    folderName: 'ML & AI',
    status: 'ready',
    createdAt: '2024-02-01T08:00:00Z',
    size: 3_600_000_000,
  },
  {
    id: 'v4',
    title: 'Power BI Dashboard Design',
    duration: 5400,
    thumbnail: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&q=80',
    providerId: 'p3',
    providerType: 's3',
    folderId: 'f5',
    folderName: 'Power BI',
    status: 'ready',
    createdAt: '2024-02-10T11:00:00Z',
    size: 900_000_000,
  },
  {
    id: 'v5',
    title: 'Data Analysis with Pandas',
    duration: 9000,
    thumbnail: 'https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?w=400&q=80',
    providerId: 'p2',
    providerType: 'cloudflare',
    folderId: 'f2',
    folderName: 'Python',
    status: 'processing',
    createdAt: '2024-03-01T09:00:00Z',
    size: 1_800_000_000,
  },
  {
    id: 'v6',
    title: 'Excel for Data Analysts',
    duration: 6300,
    thumbnail: 'https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=400&q=80',
    providerId: 'p3',
    providerType: 's3',
    folderId: 'f1',
    folderName: 'Marketing',
    status: 'ready',
    createdAt: '2024-03-05T10:00:00Z',
    size: 1_050_000_000,
  },
  {
    id: 'v7',
    title: 'Deep Learning with TensorFlow',
    duration: 21600,
    thumbnail: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=400&q=80',
    providerId: 'p1',
    providerType: 'vimeo',
    folderId: 'f4',
    folderName: 'ML & AI',
    status: 'uploading',
    createdAt: '2024-03-18T07:00:00Z',
    size: 4_320_000_000,
  },
  {
    id: 'v8',
    title: 'Tableau Complete Guide 2024',
    duration: 8100,
    thumbnail: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&q=80',
    providerId: 'p2',
    providerType: 'cloudflare',
    folderId: 'f5',
    folderName: 'Power BI',
    status: 'ready',
    createdAt: '2024-03-10T09:30:00Z',
    size: 1_350_000_000,
  },
  {
    id: 'v9',
    title: 'Django REST Framework Tutorial',
    duration: 10800,
    thumbnail: 'https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=400&q=80',
    providerId: 'p3',
    providerType: 's3',
    folderId: 'f2',
    folderName: 'Python',
    status: 'ready',
    createdAt: '2024-03-12T11:00:00Z',
    size: 1_800_000_000,
  },
  {
    id: 'v10',
    title: 'Statistics for Data Science',
    duration: 12600,
    thumbnail: 'https://images.unsplash.com/photo-1509228468518-180dd4864904?w=400&q=80',
    providerId: 'p1',
    providerType: 'vimeo',
    folderId: 'f4',
    folderName: 'ML & AI',
    status: 'failed',
    createdAt: '2024-03-14T08:00:00Z',
    size: 2_100_000_000,
  },
  {
    id: 'v11',
    title: 'Git & GitHub for Professionals',
    duration: 4500,
    thumbnail: 'https://images.unsplash.com/photo-1618401471353-b98afee0b2eb?w=400&q=80',
    providerId: 'p2',
    providerType: 'cloudflare',
    status: 'pending',
    createdAt: '2024-03-19T14:00:00Z',
    size: 750_000_000,
  },
  {
    id: 'v12',
    title: 'React Crash Course for Beginners',
    duration: 7800,
    thumbnail: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=400&q=80',
    providerId: 'p3',
    providerType: 's3',
    folderId: 'f1',
    folderName: 'Marketing',
    status: 'ready',
    createdAt: '2024-03-20T09:00:00Z',
    size: 1_300_000_000,
  },
];

export const mockFolders: Folder[] = [
  { id: 'f1', name: 'Marketing', parentId: null, videoCount: 2, children: [{ id: 'f5', name: 'Power BI', parentId: 'f1', videoCount: 2, children: [] }] },
  { id: 'f2', name: 'Python', parentId: null, videoCount: 3, children: [] },
  { id: 'f3', name: 'SQL', parentId: null, videoCount: 1, children: [] },
  { id: 'f4', name: 'ML & AI', parentId: null, videoCount: 3, children: [] },
];

// Drive-view compatible flat folder list (with modifiedAt for display)
export const mockDriveFolders = [
  { id: 'f1', name: 'Marketing',    parentId: null, videoCount: 2, modifiedAt: '2024-03-20T10:00:00Z' },
  { id: 'f2', name: 'Python',       parentId: null, videoCount: 3, modifiedAt: '2024-03-19T09:00:00Z' },
  { id: 'f3', name: 'SQL',          parentId: null, videoCount: 1, modifiedAt: '2024-03-15T14:00:00Z' },
  { id: 'f4', name: 'ML & AI',      parentId: null, videoCount: 3, modifiedAt: '2024-03-18T08:00:00Z' },
  { id: 'f5', name: 'Power BI',     parentId: 'f1', videoCount: 2, modifiedAt: '2024-03-10T11:00:00Z' },
  { id: 'f6', name: 'Training',     parentId: null, videoCount: 0, modifiedAt: '2024-03-05T09:00:00Z' },
  { id: 'f7', name: 'Onboarding',   parentId: 'f6', videoCount: 0, modifiedAt: '2024-03-05T09:00:00Z' },
  { id: 'f8', name: 'Archive',      parentId: null, videoCount: 0, modifiedAt: '2024-02-01T08:00:00Z' },
];

export const mockVideoGroups: VideoGroup[] = [
  {
    id: 'g1',
    title: 'Python for Beginners',
    primaryVideoId: 'v1',
    primaryThumbnail: 'https://images.unsplash.com/photo-1526379095098-d400fd0bf935?w=400&q=80',
    memberCount: 3,
    providerCount: 2,
    syncStatus: 'ready',
    members: [mockVideos[0], mockVideos[4], mockVideos[8]],
  },
  {
    id: 'g2',
    title: 'Machine Learning Series',
    primaryVideoId: 'v3',
    primaryThumbnail: 'https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=400&q=80',
    memberCount: 3,
    providerCount: 2,
    syncStatus: 'uploading',
    members: [mockVideos[2], mockVideos[6], mockVideos[9]],
  },
  {
    id: 'g3',
    title: 'Data Visualization Bundle',
    primaryVideoId: 'v4',
    primaryThumbnail: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&q=80',
    memberCount: 2,
    providerCount: 3,
    syncStatus: 'ready',
    members: [mockVideos[3], mockVideos[7]],
  },
];

export const mockSyncJobs: SyncJob[] = [
  {
    id: 'job-001',
    sourceProvider: 'vimeo',
    sourceVideoTitle: 'Python for Beginners - Complete Course',
    destinations: ['cloudflare', 's3'],
    status: 'ready',
    startedAt: '2024-03-20T08:00:00Z',
    duration: 842,
    logs: ['Job started', 'Uploading to Cloudflare...', 'Upload complete', 'Uploading to S3...', 'All uploads complete'],
  },
  {
    id: 'job-002',
    sourceProvider: 'cloudflare',
    sourceVideoTitle: 'SQL Masterclass: Advanced Queries',
    destinations: ['s3'],
    status: 'ready',
    startedAt: '2024-03-20T09:30:00Z',
    duration: 420,
    logs: ['Job started', 'Uploading to S3...', 'Upload complete'],
  },
  {
    id: 'job-003',
    sourceProvider: 's3',
    sourceVideoTitle: 'Power BI Dashboard Design',
    destinations: ['vimeo', 'cloudflare'],
    status: 'uploading',
    startedAt: '2024-03-20T10:00:00Z',
    logs: ['Job started', 'Uploading to Vimeo...', '45% complete'],
  },
  {
    id: 'job-004',
    sourceProvider: 'vimeo',
    sourceVideoTitle: 'Deep Learning with TensorFlow',
    destinations: ['cloudflare'],
    status: 'processing',
    startedAt: '2024-03-20T10:15:00Z',
    logs: ['Job started', 'Processing video metadata...'],
  },
  {
    id: 'job-005',
    sourceProvider: 'cloudflare',
    sourceVideoTitle: 'Data Analysis with Pandas',
    destinations: ['vimeo', 's3'],
    status: 'pending',
    startedAt: '2024-03-20T10:30:00Z',
    logs: ['Job queued'],
  },
  {
    id: 'job-006',
    sourceProvider: 's3',
    sourceVideoTitle: 'Statistics for Data Science',
    destinations: ['vimeo'],
    status: 'failed',
    startedAt: '2024-03-19T16:00:00Z',
    duration: 120,
    logs: ['Job started', 'Uploading to Vimeo...', 'Error: Rate limit exceeded', 'Job failed'],
  },
  {
    id: 'job-007',
    sourceProvider: 'vimeo',
    sourceVideoTitle: 'Tableau Complete Guide 2024',
    destinations: ['s3'],
    status: 'ready',
    startedAt: '2024-03-19T14:00:00Z',
    duration: 310,
    logs: ['Job started', 'Uploading to S3...', 'Upload complete'],
  },
  {
    id: 'job-008',
    sourceProvider: 's3',
    sourceVideoTitle: 'Django REST Framework Tutorial',
    destinations: ['cloudflare', 'vimeo'],
    status: 'ready',
    startedAt: '2024-03-19T12:00:00Z',
    duration: 680,
    logs: ['Job started', 'Uploading to Cloudflare...', 'Uploading to Vimeo...', 'All uploads complete'],
  },
];

export const mockUsers: User[] = [
  {
    id: 'u1',
    name: 'Dhaval Patel',
    email: 'dhaval@codebasics.io',
    role: 'SUPER_ADMIN',
    lastLogin: '2024-03-20T09:00:00Z',
  },
  {
    id: 'u2',
    name: 'Hemanand Vadivel',
    email: 'hemanand@codebasics.io',
    role: 'ADMIN',
    lastLogin: '2024-03-20T08:30:00Z',
  },
  {
    id: 'u3',
    name: 'Priya Sharma',
    email: 'priya@codebasics.io',
    role: 'OPERATOR',
    lastLogin: '2024-03-19T17:45:00Z',
  },
];

export const mockDashboardStats: DashboardStats = {
  totalVideos: 12,
  providersConnected: 3,
  activeSyncs: 2,
  totalFolders: 5,
};

// ── API Functions (mock) ───────────────────────────────────────────────────────

const delay = (ms = 300) => new Promise((r) => setTimeout(r, ms));

export async function fetchDashboardStats(): Promise<DashboardStats> {
  await delay();
  return mockDashboardStats;
}

export async function fetchProviders(): Promise<Provider[]> {
  await delay();
  return mockProviders;
}

export async function fetchVideos(): Promise<Video[]> {
  await delay();
  return mockVideos;
}

export async function fetchFolders(): Promise<Folder[]> {
  await delay();
  return mockFolders;
}

export async function fetchVideoGroups(): Promise<VideoGroup[]> {
  await delay();
  return mockVideoGroups;
}

export async function fetchSyncJobs(): Promise<SyncJob[]> {
  await delay();
  return mockSyncJobs;
}

export async function fetchUsers(): Promise<User[]> {
  await delay();
  return mockUsers;
}
