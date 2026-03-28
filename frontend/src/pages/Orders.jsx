import { useEffect, useState } from 'react';
import { getOrders } from '../api';

const statusColor = { delivered: '#81c784', shipped: '#4fc3f7', pending: '#ffb74d', processing: '#ce93d8' };

export default function Orders() {
  const [orders, setOrders] = useState([]);

  useEffect(() => { getOrders().then(r => setOrders(r.data)); }, []);

  return (
    <div>
      <h2 style={{ marginBottom: 20 }}>Orders</h2>
      <table style={{ width: '100%', borderCollapse: 'collapse', background: '#fff', borderRadius: 12, overflow: 'hidden', boxShadow: '0 2px 8px rgba(0,0,0,0.07)' }}>
        <thead style={{ background: '#1a1a2e', color: '#fff' }}>
          <tr>{['Order ID','Customer','Items','Total','Date','Status'].map(h => (
            <th key={h} style={{ padding: '12px 16px', textAlign: 'left', fontSize: 13 }}>{h}</th>
          ))}</tr>
        </thead>
        <tbody>
          {orders.map((o, i) => (
            <tr key={o.id} style={{ background: i % 2 === 0 ? '#fafafa' : '#fff' }}>
              <td style={{ padding: '12px 16px', fontSize: 14, fontWeight: 600 }}>#{o.id}</td>
              <td style={{ padding: '12px 16px', fontSize: 14 }}>{o.customer_name}</td>
              <td style={{ padding: '12px 16px', fontSize: 13, color: '#555' }}>{o.items.join(', ')}</td>
              <td style={{ padding: '12px 16px', fontSize: 14 }}>₹{o.total.toLocaleString()}</td>
              <td style={{ padding: '12px 16px', fontSize: 13, color: '#777' }}>{o.date}</td>
              <td style={{ padding: '12px 16px' }}>
                <span style={{ background: statusColor[o.status] || '#eee', color: '#333', borderRadius: 20, padding: '3px 12px', fontSize: 12, fontWeight: 600 }}>
                  {o.status.toUpperCase()}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}