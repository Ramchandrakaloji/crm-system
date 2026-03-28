import { useEffect, useState } from 'react';
import { getDashboard } from '../api';

const Card = ({ label, value, color }) => (
  <div style={{ background: '#fff', borderRadius: 12, padding: '20px 28px', minWidth: 150,
    borderLeft: `5px solid ${color}`, boxShadow: '0 2px 8px rgba(0,0,0,0.07)' }}>
    <div style={{ fontSize: 28, fontWeight: 700, color }}>{value}</div>
    <div style={{ color: '#666', fontSize: 14, marginTop: 4 }}>{label}</div>
  </div>
);

export default function Dashboard() {
  const [data, setData] = useState(null);

  useEffect(() => { getDashboard().then(r => setData(r.data)); }, []);

  if (!data) return <p>Loading...</p>;

  return (
    <div>
      <h2 style={{ marginBottom: 24 }}>Dashboard</h2>
      <div style={{ display: 'flex', gap: 20, flexWrap: 'wrap' }}>
        <Card label="Total Customers" value={data.total_customers} color="#4fc3f7" />
        <Card label="Total Orders" value={data.total_orders} color="#81c784" />
        <Card label="Pending Orders" value={data.pending_orders} color="#ffb74d" />
        <Card label="Delivered Orders" value={data.delivered_orders} color="#4db6ac" />
        <Card label="Total Revenue" value={`₹${data.total_revenue.toLocaleString()}`} color="#ce93d8" />
        <Card label="VIP Customers" value={data.vip_customers} color="#f48fb1" />
      </div>
    </div>
  );
}