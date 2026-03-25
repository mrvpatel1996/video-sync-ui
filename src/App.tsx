import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { AppLayout } from './components/layout/AppLayout';
import Dashboard from './pages/Dashboard';
import Providers from './pages/Providers';
import Videos from './pages/Videos';
import Folders from './pages/Folders';
import VideoGroups from './pages/VideoGroups';
import SyncJobs from './pages/SyncJobs';
import Settings from './pages/Settings';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5,
      retry: 1,
    },
  },
});

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <AppLayout>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/providers" element={<Providers />} />
            <Route path="/videos" element={<Videos />} />
            <Route path="/folders" element={<Folders />} />
            <Route path="/groups" element={<VideoGroups />} />
            <Route path="/sync" element={<SyncJobs />} />
            <Route path="/settings" element={<Settings />} />
          </Routes>
        </AppLayout>
      </BrowserRouter>
    </QueryClientProvider>
  );
}
