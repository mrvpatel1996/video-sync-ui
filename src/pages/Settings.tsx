import { useState } from 'react';
import { Plus, Trash2, Copy, Eye, EyeOff } from 'lucide-react';
import { Card } from '../components/ui/Card';
import { RoleBadge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { SlidePanel } from '../components/ui/SlidePanel';
import { mockUsers } from '../lib/api';
import type { UserRole } from '../lib/types';

type Tab = 'general' | 'users' | 'apikeys';

const MOCK_API_KEYS = [
  { id: 'k1', name: 'Production Key', key: 'vsk_prod_••••••••••••••••••••••••••••', created: '2024-01-01', lastUsed: '2024-03-20' },
  { id: 'k2', name: 'Dev Key', key: 'vsk_dev_••••••••••••••••••••••••••••', created: '2024-02-15', lastUsed: '2024-03-19' },
];

function TabButton({ label, active, onClick }: { label: string; active: boolean; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      style={{
        padding: '10px 20px',
        border: 'none',
        background: 'transparent',
        fontSize: 14,
        fontWeight: active ? 600 : 500,
        color: active ? '#3B82F6' : '#54585B',
        cursor: 'pointer',
        borderBottom: active ? '2px solid #3B82F6' : '2px solid transparent',
        fontFamily: 'Manrope, sans-serif',
        transition: 'color 150ms ease-out',
        whiteSpace: 'nowrap',
      }}
    >
      {label}
    </button>
  );
}

function FieldRow({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '200px 1fr', alignItems: 'center', padding: '16px 0', borderBottom: '1px solid #E4E8EB', gap: 16 }}>
      <label style={{ fontSize: 14, fontWeight: 500, color: '#1C1D1F', fontFamily: 'Manrope, sans-serif' }}>{label}</label>
      {children}
    </div>
  );
}

function Input({ value, placeholder }: { value?: string; placeholder?: string }) {
  return (
    <input
      defaultValue={value}
      placeholder={placeholder}
      style={{ height: 40, border: '1px solid #E4E8EB', borderRadius: 8, padding: '0 12px', fontSize: 14, fontFamily: 'Manrope, sans-serif', color: '#1C1D1F', outline: 'none', width: '100%', maxWidth: 400, boxSizing: 'border-box', transition: 'border-color 150ms ease-out' }}
      onFocus={(e) => { e.currentTarget.style.borderColor = '#3B82F6'; }}
      onBlur={(e) => { e.currentTarget.style.borderColor = '#E4E8EB'; }}
    />
  );
}

function GeneralTab() {
  return (
    <Card style={{ padding: '0 24px' }}>
      <FieldRow label="Organization Name"><Input value="Codebasics" /></FieldRow>
      <FieldRow label="Default Sync Provider">
        <select style={{ height: 40, border: '1px solid #E4E8EB', borderRadius: 8, padding: '0 12px', fontSize: 14, fontFamily: 'Manrope, sans-serif', color: '#1C1D1F', outline: 'none', background: '#FFFFFF', cursor: 'pointer' }}>
          <option>Vimeo</option>
          <option>Cloudflare Stream</option>
          <option>AWS S3</option>
        </select>
      </FieldRow>
      <FieldRow label="Webhook URL"><Input placeholder="https://your-server.com/webhook" /></FieldRow>
      <FieldRow label="Max Concurrent Syncs"><Input value="5" /></FieldRow>
      <div style={{ paddingTop: 20, paddingBottom: 4 }}>
        <Button variant="primary" size="sm">Save Changes</Button>
      </div>
    </Card>
  );
}

function UsersTab() {
  const [inviteOpen, setInviteOpen] = useState(false);

  return (
    <>
      <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 16 }}>
        <Button variant="primary" size="sm" onClick={() => setInviteOpen(true)}>
          <Plus size={14} /> Invite User
        </Button>
      </div>
      <Card>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontFamily: 'Manrope, sans-serif' }}>
          <thead>
            <tr style={{ background: '#F5F9FF', borderBottom: '1px solid #E4E8EB' }}>
              {['Name', 'Email', 'Role', 'Last Login', 'Actions'].map((h) => (
                <th key={h} style={{ padding: '10px 16px', textAlign: 'left', fontSize: 11, fontWeight: 500, color: '#9DA3A7', letterSpacing: '0.04em', textTransform: 'uppercase' }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {mockUsers.map((user) => (
              <tr key={user.id} style={{ borderBottom: '1px solid #E4E8EB', transition: 'background 150ms ease-out' }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = '#F7F9FA'; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = 'transparent'; }}>
                <td style={{ padding: '13px 16px', fontSize: 14, fontWeight: 600, color: '#1C1D1F' }}>{user.name}</td>
                <td style={{ padding: '13px 16px', fontSize: 13, color: '#54585B' }}>{user.email}</td>
                <td style={{ padding: '13px 16px' }}><RoleBadge role={user.role} /></td>
                <td style={{ padding: '13px 16px', fontSize: 12, color: '#9DA3A7' }}>{new Date(user.lastLogin).toLocaleDateString()}</td>
                <td style={{ padding: '13px 16px' }}>
                  <div style={{ display: 'flex', gap: 8 }}>
                    <Button variant="tertiary" size="sm">Edit</Button>
                    <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#DC2626', display: 'flex', padding: 4 }}>
                      <Trash2 size={14} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>

      <SlidePanel open={inviteOpen} onClose={() => setInviteOpen(false)} title="Invite User">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {[
            { label: 'Full Name', placeholder: 'Enter full name' },
            { label: 'Email Address', placeholder: 'user@example.com' },
          ].map(({ label, placeholder }) => (
            <div key={label}>
              <label style={{ display: 'block', fontSize: 12, fontWeight: 500, color: '#54585B', marginBottom: 6, letterSpacing: '0.04em', textTransform: 'uppercase', fontFamily: 'Manrope, sans-serif' }}>{label}</label>
              <input placeholder={placeholder} style={{ width: '100%', height: 42, border: '1px solid #E4E8EB', borderRadius: 8, padding: '0 12px', fontSize: 14, fontFamily: 'Manrope, sans-serif', outline: 'none', boxSizing: 'border-box' }} />
            </div>
          ))}
          <div>
            <label style={{ display: 'block', fontSize: 12, fontWeight: 500, color: '#54585B', marginBottom: 6, letterSpacing: '0.04em', textTransform: 'uppercase', fontFamily: 'Manrope, sans-serif' }}>Role</label>
            <select style={{ width: '100%', height: 42, border: '1px solid #E4E8EB', borderRadius: 8, padding: '0 12px', fontSize: 14, fontFamily: 'Manrope, sans-serif', outline: 'none', background: '#FFFFFF', boxSizing: 'border-box' }}>
              {(['VIEWER', 'OPERATOR', 'ADMIN', 'SUPER_ADMIN'] as UserRole[]).map((r) => (
                <option key={r} value={r}>{r.replace('_', ' ')}</option>
              ))}
            </select>
          </div>
          <Button variant="primary">Send Invite</Button>
        </div>
      </SlidePanel>
    </>
  );
}

function ApiKeysTab() {
  const [revealed, setRevealed] = useState<string | null>(null);

  return (
    <>
      <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 16 }}>
        <Button variant="primary" size="sm"><Plus size={14} /> Generate Key</Button>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {MOCK_API_KEYS.map((k) => (
          <Card key={k.id} style={{ padding: '16px 20px' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
              <div style={{ flex: 1, minWidth: 0 }}>
                <p style={{ fontSize: 14, fontWeight: 600, color: '#1C1D1F', margin: '0 0 4px' }}>{k.name}</p>
                <p style={{ fontSize: 12, color: '#9DA3A7', margin: '0 0 6px', fontFamily: 'monospace' }}>
                  {revealed === k.id ? k.key.replace('••••••••••••••••••••••••••••', 'vsk_real_key_example_12345678') : k.key}
                </p>
                <p style={{ fontSize: 11, color: '#9DA3A7', margin: 0 }}>
                  Created {new Date(k.created).toLocaleDateString()} · Last used {new Date(k.lastUsed).toLocaleDateString()}
                </p>
              </div>
              <div style={{ display: 'flex', gap: 8, flexShrink: 0 }}>
                <button
                  onClick={() => setRevealed(revealed === k.id ? null : k.id)}
                  style={{ background: 'none', border: '1px solid #E4E8EB', borderRadius: 8, padding: '6px 10px', cursor: 'pointer', color: '#54585B', display: 'flex', alignItems: 'center', gap: 4, fontSize: 12, fontFamily: 'Manrope, sans-serif' }}
                >
                  {revealed === k.id ? <EyeOff size={13} /> : <Eye size={13} />}
                  {revealed === k.id ? 'Hide' : 'Show'}
                </button>
                <button style={{ background: 'none', border: '1px solid #E4E8EB', borderRadius: 8, padding: '6px 10px', cursor: 'pointer', color: '#54585B', display: 'flex', alignItems: 'center', gap: 4, fontSize: 12, fontFamily: 'Manrope, sans-serif' }}>
                  <Copy size={13} /> Copy
                </button>
                <button style={{ background: 'none', border: '1px solid #E4E8EB', borderRadius: 8, padding: '6px 10px', cursor: 'pointer', color: '#DC2626', display: 'flex', alignItems: 'center', fontSize: 12, fontFamily: 'Manrope, sans-serif' }}>
                  <Trash2 size={13} />
                </button>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </>
  );
}

export default function Settings() {
  const [tab, setTab] = useState<Tab>('general');

  return (
    <div style={{ fontFamily: 'Manrope, sans-serif' }}>
      {/* Tabs */}
      <div style={{ display: 'flex', borderBottom: '1px solid #E4E8EB', marginBottom: 24 }}>
        <TabButton label="General" active={tab === 'general'} onClick={() => setTab('general')} />
        <TabButton label="Users & Roles" active={tab === 'users'} onClick={() => setTab('users')} />
        <TabButton label="API Keys" active={tab === 'apikeys'} onClick={() => setTab('apikeys')} />
      </div>

      {tab === 'general' && <GeneralTab />}
      {tab === 'users' && <UsersTab />}
      {tab === 'apikeys' && <ApiKeysTab />}
    </div>
  );
}
