'use client';

import { useEffect, useState } from 'react';

type Dashboard = {
  storage: 'memory' | 'supabase';
  aiConfigured: boolean;
  metrics: Record<string, number>;
  sources: Array<{ source: string; visitors: number; joined: number; conversion: number }>;
  variants: Array<{ variant: string; sent: number; claimed: number; conversion: number }>;
  ai: { ai: number; rules: number };
  listings: Array<{ id: string; title: string; organization: string; source: string }>;
};

export default function AdminPage() {
  const [key, setKey] = useState('');
  const [data, setData] = useState<Dashboard | null>(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function load(adminKey = key) {
    if (!adminKey) {
      setError('Enter your admin key.');
      return;
    }
    setLoading(true);
    setError('');
    try {
      const response = await fetch('/api/admin', { headers: { 'x-admin-key': adminKey }, cache: 'no-store' });
      if (!response.ok) throw new Error(response.status === 401 ? 'That admin key is not valid.' : 'Could not load the dashboard.');
      setData(await response.json());
      sessionStorage.setItem('pio-admin-key', adminKey);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not load the dashboard.');
      setData(null);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    const saved = sessionStorage.getItem('pio-admin-key');
    if (saved) {
      setKey(saved);
      load(saved);
    }
  }, []);

  async function removeListing(id: string) {
    if (!confirm('Remove this listing?')) return;
    const response = await fetch('/api/admin', {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'x-admin-key': key },
      body: JSON.stringify({ col: 'opps', id }),
    });
    if (!response.ok) {
      setError('Could not remove the listing.');
      return;
    }
    await load(key);
  }

  const metricItems = data ? [
    ['Unique visitors', data.metrics.uniqueVisitors],
    ['Contributors', data.metrics.contributors],
    ['Verified opportunities', data.metrics.verifiedOpportunities],
    ['Friend nominations', data.metrics.friendNominations],
    ['Second-generation users', data.metrics.secondGenerationUsers],
    ['Application link clicks', data.metrics.applicationClicks],
  ] : [];

  return (
    <main style={{ maxWidth: 1040, margin: '0 auto', padding: '32px 18px 64px', fontFamily: 'Public Sans, system-ui, sans-serif' }}>
      <h1 style={{ fontFamily: 'Bricolage Grotesque, system-ui, sans-serif' }}>Private dashboard</h1>
      {!data && (
        <form onSubmit={event => { event.preventDefault(); load(); }} style={{ display: 'flex', gap: 8, maxWidth: 480, marginTop: 20 }}>
          <input type="password" value={key} onChange={event => setKey(event.target.value)} placeholder="Admin key" aria-label="Admin key" style={{ flex: 1, minHeight: 44, padding: '8px 12px' }} />
          <button type="submit" disabled={loading} style={{ minHeight: 44, padding: '8px 16px' }}>{loading ? 'Loading…' : 'Open dashboard'}</button>
        </form>
      )}
      {error && <p role="alert" style={{ color: '#8C1515' }}>{error}</p>}
      {data && (
        <>
          <p style={{ color: '#55565F' }}>Storage: {data.storage}. AI: {data.aiConfigured ? 'configured' : 'using built-in rules'}.</p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 12, margin: '24px 0' }}>
            {metricItems.map(([label, value]) => (
              <div key={String(label)} style={{ border: '1px solid #ddd', borderRadius: 3, padding: 16, background: 'white' }}>
                <strong style={{ display: 'block', fontSize: 30 }}>{String(value)}</strong>
                <span>{String(label)}</span>
              </div>
            ))}
          </div>
          <h2>Nomination conversion</h2>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead><tr>{['Message','Sent','Claimed','Rate'].map(label => <th key={label} style={{ textAlign: 'left', borderBottom: '1px solid #ddd', padding: 8 }}>{label}</th>)}</tr></thead>
            <tbody>{data.variants.map(row => <tr key={row.variant}><td style={{ padding: 8 }}>{row.variant === 'generic' ? 'A: generic' : 'B: personal'}</td><td>{row.sent}</td><td>{row.claimed}</td><td>{row.conversion}%</td></tr>)}</tbody>
          </table>
          <h2 style={{ marginTop: 32 }}>Where people came from</h2>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead><tr>{['Source','Visitors','Joined','Rate'].map(label => <th key={label} style={{ textAlign: 'left', borderBottom: '1px solid #ddd', padding: 8 }}>{label}</th>)}</tr></thead>
            <tbody>{data.sources.map(row => <tr key={row.source}><td style={{ padding: 8 }}>{row.source}</td><td>{row.visitors}</td><td>{row.joined}</td><td>{row.conversion}%</td></tr>)}</tbody>
          </table>
          <h2 style={{ marginTop: 32 }}>Listing moderation</h2>
          {data.listings.length === 0 ? <p>There are no listings.</p> : (
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead><tr>{['Listing','Organization','Source','Action'].map(label => <th key={label} style={{ textAlign: 'left', borderBottom: '1px solid #ddd', padding: 8 }}>{label}</th>)}</tr></thead>
                <tbody>{data.listings.map(row => <tr key={row.id}><td style={{ padding: 8 }}>{row.title}</td><td>{row.organization}</td><td>{row.source}</td><td><button type="button" onClick={() => removeListing(row.id)}>Remove</button></td></tr>)}</tbody>
              </table>
            </div>
          )}
        </>
      )}
    </main>
  );
}
