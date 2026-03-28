import { useEffect, useState } from 'react';
import { getCustomers } from '../api';

const badge = { vip: '#f48fb1', active: '#81c784', inactive: '#bbb' };

export default function Customers() {
  const [customers, setCustomers] = useState([]);

  useEffect(() => { getCustomers().then(r => setCustomers(r.data)); }, []);

  return (
    <div>
      <h2 style={{ marginBottom: 20 }}>Customers</h2>
      <table style={{ width: '100%', borderCollapse: 'collapse', background: '#fff', borderRadius: 12, overflow: 'hidden', boxShadow: '0 2px 8px rgba(0,0,0,0.07)' }}>
        <thead style={{ background: '#1a1a2e', color: '#fff' }}>
          <tr>{['ID','Name','Email','Orders','Spent','Status'].map(h => (
            <th key={h} style={{ padding: '12px 16px', textAlign: 'left', fontSize: 13 }}>{h}</th>
          ))}</tr>
        </thead>
        <tbody>
          {customers.map((c, i) => (
            <tr key={c.id} style={{ background: i % 2 === 0 ? '#fafafa' : '#fff' }}>
              <td style={{ padding: '12px 16px', fontSize: 14 }}>{c.id}</td>
              <td style={{ padding: '12px 16px', fontSize: 14, fontWeight: 600 }}>{c.name}</td>
              <td style={{ padding: '12px 16px', fontSize: 14, color: '#555' }}>{c.email}</td>
              <td style={{ padding: '12px 16px', fontSize: 14 }}>{c.total_orders}</td>
              <td style={{ padding: '12px 16px', fontSize: 14 }}>₹{c.total_spent.toLocaleString()}</td>
              <td style={{ padding: '12px 16px' }}>
                <span style={{ background: badge[c.status], color: '#333', borderRadius: 20, padding: '3px 12px', fontSize: 12, fontWeight: 600 }}>
                  {c.status.toUpperCase()}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}