import { useState } from 'react';
import { askAI } from '../api';

export default function AIAssistant() {
  const [query, setQuery] = useState('');
  const [context, setContext] = useState('');
  const [response, setResponse] = useState('');
  const [loading, setLoading] = useState(false);

  const ask = async () => {
    if (!query.trim()) return;
    setLoading(true);
    try {
      const r = await askAI(query, context);
      setResponse(r.data.response);
    } catch { setResponse('Error connecting to AI.'); }
    setLoading(false);
  };

  return (
    <div style={{ maxWidth: 700 }}>
      <h2 style={{ marginBottom: 20 }}>AI Assistant</h2>
      <div style={{ background: '#fff', borderRadius: 12, padding: 24, boxShadow: '0 2px 8px rgba(0,0,0,0.07)' }}>
        <label style={{ fontSize: 13, color: '#555', display: 'block', marginBottom: 6 }}>Customer context (optional)</label>
        <input value={context} onChange={e => setContext(e.target.value)}
          placeholder="e.g. Customer Priya, VIP, last order shipped"
          style={{ width: '100%', padding: '10px 14px', borderRadius: 8, border: '1px solid #ddd', marginBottom: 16, fontSize: 14, boxSizing: 'border-box' }} />

        <label style={{ fontSize: 13, color: '#555', display: 'block', marginBottom: 6 }}>Your query</label>
        <textarea value={query} onChange={e => setQuery(e.target.value)}
          placeholder="e.g. Where is my order? / Can I get a refund?"
          rows={4}
          style={{ width: '100%', padding: '10px 14px', borderRadius: 8, border: '1px solid #ddd', fontSize: 14, boxSizing: 'border-box', resize: 'vertical' }} />

        <button onClick={ask} disabled={loading}
          style={{ marginTop: 14, background: '#1a1a2e', color: '#fff', border: 'none', borderRadius: 8, padding: '11px 28px', fontSize: 14, cursor: 'pointer' }}>
          {loading ? 'Thinking...' : 'Ask AI'}
        </button>

        {response && (
          <div style={{ marginTop: 20, background: '#f0f7ff', borderRadius: 10, padding: 18, borderLeft: '4px solid #4fc3f7' }}>
            <div style={{ fontSize: 12, color: '#4fc3f7', fontWeight: 600, marginBottom: 8 }}>AI RESPONSE</div>
            <p style={{ margin: 0, fontSize: 15, lineHeight: 1.7, color: '#333' }}>{response}</p>
          </div>
        )}
      </div>
    </div>
  );
}