import { useState } from 'react';
import { Plus, RefreshCw, ChevronDown, ChevronUp, CheckCircle2, AlertCircle } from 'lucide-react';
import { Card } from '../components/ui/Card';
import { StatusBadge } from '../components/ui/Badge';
import { ProviderBadge } from '../components/ui/ProviderBadge';
import { Button } from '../components/ui/Button';
import { SlidePanel } from '../components/ui/SlidePanel';
import { mockProviders } from '../lib/api';
import type { Provider } from '../lib/types';

function ProviderIcon({ type }: { type: string }) {
  const colors: Record<string, string> = { vimeo: '#3B82F6', cloudflare: '#EA580C', gumlet: '#059669', s3: '#B45309' };
  const initials: Record<string, string> = { vimeo: 'Vi', cloudflare: 'CF', gumlet: 'Gu', s3: 'S3' };
  return (
    <div style={{ width: 48, height: 48, borderRadius: 12, background: '#F5F9FF', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 15, fontWeight: 700, color: colors[type] || '#3B82F6', fontFamily: 'Manrope, sans-serif', border: '1px solid #E4E8EB' }}>
      {initials[type] || type.slice(0, 2).toUpperCase()}
    </div>
  );
}

function CredentialField({ label, placeholder, type = 'text' }: { label: string; placeholder: string; type?: string }) {
  return (
    <div style={{ marginBottom: 16 }}>
      <label style={{ display: 'block', fontSize: 12, fontWeight: 500, color: '#54585B', marginBottom: 6, letterSpacing: '0.04em', textTransform: 'uppercase', fontFamily: 'Manrope, sans-serif' }}>{label}</label>
      <input
        type={type}
        placeholder={placeholder}
        style={{ width: '100%', height: 42, border: '1px solid #E4E8EB', borderRadius: 8, padding: '0 12px', fontSize: 14, fontFamily: 'Manrope, sans-serif', color: '#1C1D1F', outline: 'none', transition: 'border-color 150ms ease-out', boxSizing: 'border-box' }}
        onFocus={(e) => { e.currentTarget.style.borderColor = '#3B82F6'; }}
        onBlur={(e) => { e.currentTarget.style.borderColor = '#E4E8EB'; }}
      />
    </div>
  );
}

const credentialFields: Record<string, { label: string; placeholder: string; type?: string }[]> = {
  vimeo: [
    { label: 'Client ID', placeholder: 'Enter Vimeo client ID' },
    { label: 'Client Secret', placeholder: 'Enter client secret', type: 'password' },
    { label: 'Access Token', placeholder: 'Enter access token', type: 'password' },
  ],
  cloudflare: [
    { label: 'Account ID', placeholder: 'Enter Cloudflare account ID' },
    { label: 'API Token', placeholder: 'Enter API token', type: 'password' },
  ],
  s3: [
    { label: 'Access Key ID', placeholder: 'Enter AWS access key ID' },
    { label: 'Secret Access Key', placeholder: 'Enter secret access key', type: 'password' },
    { label: 'Bucket Name', placeholder: 'Enter S3 bucket name' },
    { label: 'Region', placeholder: 'e.g. us-east-1' },
  ],
  gumlet: [
    { label: 'API Key', placeholder: 'Enter Gumlet API key', type: 'password' },
    { label: 'Source ID', placeholder: 'Enter source ID' },
  ],
};

function ProviderCard({ provider }: { provider: Provider }) {
  const [expanded, setExpanded] = useState(false);
  const [testing, setTesting] = useState(false);
  const [testResult, setTestResult] = useState<'success' | 'fail' | null>(null);

  const handleTest = async () => {
    setTesting(true);
    setTestResult(null);
    await new Promise((r) => setTimeout(r, 1200));
    setTestResult(provider.status === 'connected' ? 'success' : 'fail');
    setTesting(false);
  };

  const fields = credentialFields[provider.type] ?? [];

  return (
    <Card error={provider.status === 'error'}>
      <div
        style={{ padding: '20px', cursor: 'pointer', display: 'flex', alignItems: 'flex-start', gap: 16 }}
        onClick={() => setExpanded(!expanded)}
      >
        <ProviderIcon type={provider.type} />
        <div style={{ flex: 1 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 4 }}>
            <h4 style={{ fontSize: 15, fontWeight: 600, color: '#1C1D1F', margin: 0 }}>{provider.name}</h4>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <StatusBadge status={provider.status} />
              {expanded ? <ChevronUp size={16} color="#9DA3A7" /> : <ChevronDown size={16} color="#9DA3A7" />}
            </div>
          </div>
          <p style={{ fontSize: 13, color: '#54585B', margin: '0 0 6px' }}>{provider.accountName}</p>
          <div style={{ display: 'flex', gap: 16 }}>
            <span style={{ fontSize: 12, color: '#9DA3A7' }}>
              <strong style={{ color: '#1C1D1F' }}>{provider.videoCount}</strong> videos
            </span>
            {provider.lastSynced && (
              <span style={{ fontSize: 12, color: '#9DA3A7' }}>
                Last synced {new Date(provider.lastSynced).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
              </span>
            )}
          </div>
        </div>
      </div>

      {expanded && (
        <div style={{ padding: '0 20px 20px', borderTop: '1px solid #E4E8EB', paddingTop: 20 }}>
          {fields.map((f) => (
            <CredentialField key={f.label} {...f} />
          ))}
          <div style={{ display: 'flex', gap: 10, alignItems: 'center', marginTop: 4 }}>
            <Button variant="primary" size="sm" onClick={handleTest} disabled={testing}>
              {testing ? (
                <><RefreshCw size={14} style={{ animation: 'spin 1s linear infinite' }} /> Testing...</>
              ) : (
                'Test Connection'
              )}
            </Button>
            <Button variant="secondary" size="sm">Save Credentials</Button>
            {testResult === 'success' && (
              <span style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 13, color: '#059669' }}>
                <CheckCircle2 size={14} /> Connected
              </span>
            )}
            {testResult === 'fail' && (
              <span style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 13, color: '#DC2626' }}>
                <AlertCircle size={14} /> Failed
              </span>
            )}
          </div>
        </div>
      )}
    </Card>
  );
}

export default function Providers() {
  const [addOpen, setAddOpen] = useState(false);

  return (
    <div style={{ fontFamily: 'Manrope, sans-serif' }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 24 }}>
        <div>
          <p style={{ fontSize: 14, color: '#54585B', margin: 0 }}>
            {mockProviders.filter(p => p.status === 'connected').length} of {mockProviders.length} providers connected
          </p>
        </div>
        <Button variant="primary" size="sm" onClick={() => setAddOpen(true)}>
          <Plus size={15} /> Add Provider
        </Button>
      </div>

      {/* Provider Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 16 }}>
        {mockProviders.map((p) => <ProviderCard key={p.id} provider={p} />)}
      </div>

      {/* Add Provider Panel */}
      <SlidePanel open={addOpen} onClose={() => setAddOpen(false)} title="Add Provider">
        <p style={{ fontSize: 14, color: '#54585B', marginBottom: 20 }}>
          Connect a new video hosting provider to VideoSync.
        </p>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 24 }}>
          {(['vimeo', 'cloudflare', 's3', 'gumlet'] as const).map((type) => (
            <div key={type} style={{ border: '1px solid #E4E8EB', borderRadius: 8, padding: 16, cursor: 'pointer', textAlign: 'center', transition: 'border-color 150ms ease-out' }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.borderColor = '#3B82F6'; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.borderColor = '#E4E8EB'; }}>
              <ProviderBadge provider={type} size="md" />
            </div>
          ))}
        </div>
        <CredentialField label="Account Name" placeholder="e.g. my-vimeo-account" />
        <CredentialField label="API Key / Token" placeholder="Enter API credentials" type="password" />
        <Button variant="primary">Connect Provider</Button>
      </SlidePanel>
    </div>
  );
}
