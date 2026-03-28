import { useState, useEffect } from 'react';
import { getCustomers, runAgent, runAgentAll, getAgentLog } from '../api';

const actionColor = {
  send_discount: '#ffb74d',
  send_vip_upgrade: '#f48fb1',
  send_followup: '#4fc3f7',
  send_thankyou: '#81c784',
  no_action: '#bbb'
};

const priorityColor = { high: '#e53935', medium: '#fb8c00', low: '#43a047' };

export default function Agent() {
  const [customers, setCustomers] = useState([]);
  const [log, setLog] = useState([]);
  const [loading, setLoading] = useState(false);
  const [runningId, setRunningId] = useState(null);

  useEffect(() => {
    getCustomers().then(r => setCustomers(r.data));
    getAgentLog().then(r => setLog(r.data));
  }, []);

  const runSingle = async (id) => {
    setRunningId(id);
    await runAgent(id);
    const r = await getAgentLog();
    setLog(r.data);
    setRunningId(null);
  };

  const runAll = async () => {
    setLoading(true);
    await runAgentAll();
    const r = await getAgentLog();
    setLog(r.data);
    setLoading(false);
  };

  return (
    <div>
      <h2 style={{ marginBottom: 6 }}>Agentic AI</h2>
      <p style={{ color: '#666', marginBottom: 20, fontSize: 14 }}>
        The AI agent autonomously analyses each customer, decides the best action, and generates a personalised message — no manual input needed.
      </p>

      <div style={{ background: '#fff', borderRadius: 12, padding: 20, marginBottom: 28, boxShadow: '0 2px 8px rgba(0,0,0,0.07)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
          <h3 style={{ margin: 0 }}>Run Agent</h3>
          <button onClick={runAll} disabled={loading}
            style={{ background: '#1a1a2e', color: '#fff', border: 'none', borderRadius: 8, padding: '10px 22px', fontSize: 14, cursor: 'pointer' }}>
            {loading ? 'Running on all...' : 'Run on ALL Customers'}
          </button>
        </div>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ background: '#f5f5f5' }}>
              {['Customer','Email','Status','Run Agent'].map(h => (
                <th key={h} style={{ padding: '10px 14px', textAlign: 'left', fontSize: 13, color: '#555' }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {customers.map(c => (
              <tr key={c.id} style={{ borderTop: '1px solid #eee' }}>
                <td style={{ padding: '10px 14px', fontWeight: 600, fontSize: 14 }}>{c.name}</td>
                <td style={{ padding: '10px 14px', fontSize: 13, color: '#666' }}>{c.email}</td>
                <td style={{ padding: '10px 14px' }}>
                  <span style={{ background: actionColor[`send_${c.status}`] || '#e8f5e9', color: '#333', borderRadius: 20, padding: '2px 10px', fontSize: 12, fontWeight: 600 }}>
                    {c.status.toUpperCase()}
                  </span>
                </td>
                <td style={{ padding: '10px 14px' }}>
                  <button onClick={() => runSingle(c.id)} disabled={runningId === c.id}
                    style={{ background: '#4fc3f7', color: '#fff', border: 'none', borderRadius: 6, padding: '6px 14px', fontSize: 13, cursor: 'pointer' }}>
                    {runningId === c.id ? 'Running...' : 'Run'}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h3>Agent Decision Log</h3>
      {log.length === 0 ? <p style={{ color: '#999' }}>No agent runs yet. Click Run above.</p> : [...log].reverse().map((entry, i) => (
        <div key={i} style={{ background: '#fff', borderRadius: 10, padding: 18, marginBottom: 14, boxShadow: '0 2px 6px rgba(0,0,0,0.06)', borderLeft: `4px solid ${actionColor[entry.action] || '#ccc'}` }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
            <span style={{ fontWeight: 700, fontSize: 15 }}>{entry.customer_name}</span>
            <span style={{ fontSize: 12, color: '#999' }}>{entry.timestamp}</span>
          </div>
          <div style={{ display: 'flex', gap: 8, marginBottom: 10 }}>
            <span style={{ fontSize: 12, background: actionColor[entry.action] || '#eee', color: '#333', padding: '2px 10px', borderRadius: 20, fontWeight: 600 }}>
              {entry.action.replace(/_/g,' ').toUpperCase()}
            </span>
            <span style={{ fontSize: 12, background: priorityColor[entry.priority] || '#eee', color: '#fff', padding: '2px 10px', borderRadius: 20, fontWeight: 600 }}>
              {entry.priority?.toUpperCase()} PRIORITY
            </span>
          </div>
          <p style={{ margin: '0 0 8px', fontSize: 13, color: '#777' }}><strong>Reason:</strong> {entry.reason}</p>
          <div style={{ background: '#f9f9f9', borderRadius: 8, padding: 14 }}>
            <div style={{ fontSize: 12, color: '#888', marginBottom: 6, fontWeight: 600 }}>AGENT GENERATED MESSAGE</div>
            <p style={{ margin: 0, fontSize: 14, lineHeight: 1.7, color: '#333' }}>{entry.message}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
