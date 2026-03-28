import { useState, useEffect } from 'react';
import { triggerWorkflow, getWorkflowLog } from '../api';

const events = ['order_placed', 'order_shipped', 'order_delivered'];

export default function Workflows() {
  const [form, setForm] = useState({ event_type: 'order_placed', customer_name: '', order_id: '', items: '' });
  const [log, setLog] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => { getWorkflowLog().then(r => setLog(r.data)); }, []);

  const trigger = async () => {
    setLoading(true);
    try {
      await triggerWorkflow({ ...form, order_id: parseInt(form.order_id), items: form.items.split(',').map(s => s.trim()) });
      const r = await getWorkflowLog();
      setLog(r.data);
    } catch {}
    setLoading(false);
  };

  return (
    <div>
      <h2 style={{ marginBottom: 20 }}>Communication Workflows</h2>
      <div style={{ background: '#fff', borderRadius: 12, padding: 24, boxShadow: '0 2px 8px rgba(0,0,0,0.07)', maxWidth: 600, marginBottom: 30 }}>
        <h3 style={{ marginTop: 0 }}>Trigger a Workflow</h3>
        <select value={form.event_type} onChange={e => setForm({ ...form, event_type: e.target.value })}
          style={{ width: '100%', padding: '10px 14px', borderRadius: 8, border: '1px solid #ddd', marginBottom: 12, fontSize: 14 }}>
          {events.map(e => <option key={e} value={e}>{e.replace(/_/g, ' ').toUpperCase()}</option>)}
        </select>
        {[['customer_name','Customer name'],['order_id','Order ID'],['items','Items (comma separated)']].map(([k,p]) => (
          <input key={k} value={form[k]} onChange={e => setForm({ ...form, [k]: e.target.value })}
            placeholder={p}
            style={{ width: '100%', padding: '10px 14px', borderRadius: 8, border: '1px solid #ddd', marginBottom: 12, fontSize: 14, boxSizing: 'border-box' }} />
        ))}
        <button onClick={trigger} disabled={loading}
          style={{ background: '#1a1a2e', color: '#fff', border: 'none', borderRadius: 8, padding: '11px 28px', fontSize: 14, cursor: 'pointer' }}>
          {loading ? 'Generating...' : 'Trigger Workflow'}
        </button>
      </div>

      <h3>Workflow Log</h3>
      {log.length === 0 ? <p style={{ color: '#999' }}>No workflows triggered yet.</p> : log.map(entry => (
        <div key={entry.id} style={{ background: '#fff', borderRadius: 10, padding: 18, marginBottom: 14, boxShadow: '0 2px 6px rgba(0,0,0,0.06)', borderLeft: '4px solid #81c784' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
            <span style={{ fontWeight: 600, fontSize: 14 }}>{entry.customer} — Order #{entry.order_id}</span>
            <span style={{ fontSize: 12, color: '#999' }}>{entry.timestamp}</span>
          </div>
          <span style={{ fontSize: 12, background: '#e8f5e9', color: '#388e3c', padding: '2px 10px', borderRadius: 20, fontWeight: 600 }}>{entry.event.replace(/_/g,' ').toUpperCase()}</span>
          <p style={{ marginTop: 12, fontSize: 14, color: '#444', lineHeight: 1.7 }}>{entry.message}</p>
        </div>
      ))}
    </div>
  );
}